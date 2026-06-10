export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  cognitiveTraits: {
    speed: number;
    accuracy: number;
    trait: 'Fast but careless' | 'Slow but accurate' | 'Memorizer' | 'Conceptual learner';
  };
  studyPatterns: {
    preferredTime: string;
    sessionFrequency: number;
  };
}

export interface Concept {
  id: string; // subtopicId
  topicId: string; // e.g., "ethics"
  subtopicId: string; // e.g., "ethics-1"
  title: string;
  explanation: string;
  difficulty: number;
  weightage: number;
}

export interface Mastery {
  id: string; // uid_conceptId
  uid: string;
  conceptId: string;
  masteryPercent: number;
  confidencePercent: number;
  lastReviewed: string;
  nextReviewDate: string;
  errorPatterns: string[];
  memoryStrength: number; // 0 to 1
  // SM-2 proper fields
  repetitions: number;     // consecutive correct answers
  easeFactor: number;      // starts at 2.5, min 1.3
  interval: number;        // days until next review
  totalAttempts: number;   // lifetime question count on this concept
  correctAttempts: number; // lifetime correct count
}

export interface Question {
  id: string;
  conceptId: string; // subtopicId
  topicId: string;
  subtopicId: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  difficulty: number;
  errorTags: string[];
}

export interface Mistake {
  id: string;
  uid: string;
  questionId: string;
  conceptId: string;
  userAnswer: number;
  errorType: 'Conceptual gap' | 'Calculation mistake' | 'Misreading' | 'Guessing';
  timestamp: string;
}

export interface SessionRecord {
  id: string;
  uid: string;
  startTime: string;
  endTime: string;
  questionsAnswered: number;
  correctCount: number;
  avgTimePerQuestion: number;
  topicsCovered: string[];
  subtopicsCovered: string[];
}

export interface DailyMission {
  id: string;
  title: string;
  tasks: {
    conceptId: string;
    type: 'reinforce' | 'fix_errors' | 'new_concept';
  }[];
}
