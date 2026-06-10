import { Question, Mastery } from '../types';
import curatedQuestions from '../data/curated_questions.json';

const allQuestions = curatedQuestions as Question[];

export const getCuratedQuestions = (): Question[] => {
  return allQuestions;
};

export const getQuestionsBySubtopic = (subtopicId: string): Question[] => {
  return allQuestions.filter(q => q.subtopicId === subtopicId);
};

export const getRandomCuratedQuestion = (subtopicId?: string): Question => {
  let questions = allQuestions;
  if (subtopicId) {
    questions = questions.filter(q => q.subtopicId === subtopicId);
  }
  if (questions.length === 0) questions = allQuestions;
  return questions[Math.floor(Math.random() * questions.length)];
};

/**
 * Intelligent question selection with SM-2 spaced repetition priority.
 * 
 * Selection priority:
 * 1. Questions from concepts that are DUE for review (spaced repetition)
 * 2. Questions from concepts never seen (introduce new material)
 * 3. Questions from weakest concepts (lowest mastery)
 * 4. Random fallback (everything mastered and not due)
 * 
 * Also avoids repeating questions already answered in the current session.
 */
export const getNextQuestionForUser = (
  userMastery: Mastery[], 
  targetSubtopicId?: string,
  answeredIds?: Set<string>
): Question => {
  const now = Date.now();
  let questions = allQuestions;
  
  // Filter to target subtopic if specified
  if (targetSubtopicId) {
    const filtered = questions.filter(q => q.subtopicId === targetSubtopicId);
    if (filtered.length > 0) questions = filtered;
  }

  // Remove already-answered questions from this session
  if (answeredIds && answeredIds.size > 0) {
    const unanswered = questions.filter(q => !answeredIds.has(q.id));
    if (unanswered.length > 0) questions = unanswered;
    // If all questions answered, allow repeats but reset is implied
  }

  // Priority 1: Questions from concepts DUE for review
  const dueConceptIds = userMastery
    .filter(m => new Date(m.nextReviewDate).getTime() <= now)
    .sort((a, b) => new Date(a.nextReviewDate).getTime() - new Date(b.nextReviewDate).getTime())
    .map(m => m.conceptId);

  const dueQuestions = questions.filter(q => dueConceptIds.includes(q.conceptId));
  if (dueQuestions.length > 0) {
    return dueQuestions[Math.floor(Math.random() * dueQuestions.length)];
  }

  // Priority 2: Questions from concepts NEVER attempted
  const masteredConceptIds = new Set(userMastery.map(m => m.conceptId));
  const newQuestions = questions.filter(q => !masteredConceptIds.has(q.conceptId));
  if (newQuestions.length > 0) {
    return newQuestions[Math.floor(Math.random() * newQuestions.length)];
  }

  // Priority 3: Questions from WEAKEST concepts (lowest mastery)
  const weakConcepts = [...userMastery]
    .sort((a, b) => a.masteryPercent - b.masteryPercent)
    .slice(0, 5)
    .map(m => m.conceptId);
  
  const weakQuestions = questions.filter(q => weakConcepts.includes(q.conceptId));
  if (weakQuestions.length > 0) {
    return weakQuestions[Math.floor(Math.random() * weakQuestions.length)];
  }

  // Priority 4: Random fallback
  return questions[Math.floor(Math.random() * questions.length)];
};
