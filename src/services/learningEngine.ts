import { Mastery, Mistake } from '../types';

/**
 * SM-2 Spaced Repetition Algorithm — Proper Implementation
 * Based on the SuperMemo SM-2 algorithm by Piotr Wozniak.
 * 
 * @param quality 0-5 rating of response quality:
 *   5: Perfect response, instant recall
 *   4: Correct response after hesitation  
 *   3: Correct response with serious difficulty
 *   2: Incorrect, but correct answer seemed easy to recall
 *   1: Incorrect, correct answer barely remembered
 *   0: Complete blackout
 * @param existingMastery Current mastery state (or defaults for new concepts)
 * @returns Updated mastery fields
 */
export function calculateNextReview(
  quality: number,
  existingMastery: Partial<Mastery>
): Partial<Mastery> {
  // Extract existing state with proper defaults for new concepts
  let repetitions = existingMastery.repetitions ?? 0;
  let easeFactor = existingMastery.easeFactor ?? 2.5;
  let interval = existingMastery.interval ?? 0;
  let totalAttempts = existingMastery.totalAttempts ?? 0;
  let correctAttempts = existingMastery.correctAttempts ?? 0;

  // Track attempts
  totalAttempts++;
  if (quality >= 3) correctAttempts++;

  // SM-2 Core Algorithm
  if (quality >= 3) {
    // Correct answer — advance the schedule
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions++;
  } else {
    // Incorrect — reset repetitions, review tomorrow
    repetitions = 0;
    interval = 1;
  }

  // Update Ease Factor (EF) — never below 1.3
  // EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  const efDelta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  easeFactor = Math.max(1.3, easeFactor + efDelta);

  // Calculate mastery percentage from multiple signals
  // 1. Repetition depth (0-60 points): how many times in a row correct
  const repScore = Math.min(60, (repetitions / 8) * 60);
  // 2. Accuracy score (0-25 points): lifetime accuracy on this concept
  const accuracy = totalAttempts > 0 ? correctAttempts / totalAttempts : 0;
  const accScore = accuracy * 25;
  // 3. Ease score (0-15 points): how easy the concept feels
  const easeScore = ((easeFactor - 1.3) / (2.5 - 1.3)) * 15;

  const masteryPercent = Math.min(100, Math.max(0, Math.round(repScore + accScore + easeScore)));

  // Memory strength derived from ease factor and repetitions
  const memoryStrength = Math.min(1, Math.max(0.05,
    (easeFactor / 2.5) * 0.5 + (Math.min(repetitions, 10) / 10) * 0.5
  ));

  // Calculate next review date
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  return {
    repetitions,
    easeFactor,
    interval,
    memoryStrength,
    masteryPercent,
    totalAttempts,
    correctAttempts,
    nextReviewDate: nextReviewDate.toISOString(),
    lastReviewed: new Date().toISOString()
  };
}

/**
 * Categorize the type of error a student made based on behavioral signals.
 * 
 * @param timeTaken Seconds spent on the question
 * @param confidence User's self-reported confidence (0-100)
 * @param isCorrect Whether the answer was correct
 * @returns Error type classification
 */
export function categorizeError(
  timeTaken: number, 
  confidence: number, 
  isCorrect: boolean
): Mistake['errorType'] {
  // Should never be called for correct answers, but guard anyway
  if (isCorrect) return 'Conceptual gap';
  
  // Classification logic:
  // 1. Very fast + wrong = Misreading (didn't read carefully, <12 seconds)
  // 2. High confidence + wrong = Conceptual gap (thinks they know but don't)
  // 3. Low confidence + wrong = Guessing (admitted uncertainty)
  // 4. Slow + wrong = Calculation mistake (tried hard but made an error)
  
  if (timeTaken < 12) return 'Misreading';
  if (confidence >= 65) return 'Conceptual gap';
  if (confidence <= 30) return 'Guessing';
  if (timeTaken > 45) return 'Calculation mistake';
  
  return 'Conceptual gap'; // Default for medium confidence/time
}

/**
 * Determine quality score (0-5) from answer correctness, time, and confidence.
 */
export function determineQuality(
  isCorrect: boolean,
  timeTaken: number,
  confidence: number
): number {
  if (!isCorrect) {
    // Wrong answers: 0-2
    if (timeTaken > 60) return 0; // Complete struggle + wrong
    if (confidence < 30) return 0; // Was guessing and wrong
    if (timeTaken > 30) return 1; // Tried but failed
    return 2; // Quick wrong answer, maybe misread
  }
  
  // Correct answers: 3-5
  if (timeTaken < 15 && confidence >= 70) return 5; // Perfect, fast, confident
  if (timeTaken < 30) return 4; // Good response
  return 3; // Correct but struggled
}
