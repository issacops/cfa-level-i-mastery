import React, { useState, useEffect, useCallback } from 'react';
import { getAllMastery, getMasteryById, saveMastery, addMistake } from '../services/localStore';
import { Question, Mastery } from '../types';
import { calculateNextReview, categorizeError, determineQuality } from '../services/learningEngine';
import { getNextQuestionForUser, getRandomCuratedQuestion } from '../services/questionService';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, ArrowRight, BookOpen, Brain, Activity, Gauge } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import clsx from 'clsx';

export default function LearningSession() {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number>(0);
  const [confidence, setConfidence] = useState<number>(50);
  const [showConfidence, setShowConfidence] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
  const location = useLocation();

  const loadNextQuestion = useCallback(() => {
    setLoading(true);
    setIsRevealed(false);
    setUserAnswer(null);
    setConfidence(50);
    setShowConfidence(false);
    
    const searchParams = new URLSearchParams(location.search);
    const targetSubtopicId = searchParams.get('subtopic') || undefined;
    
    try {
      const userMastery = getAllMastery();
      const nextQ = getNextQuestionForUser(userMastery, targetSubtopicId, answeredIds);
      setCurrentQuestion(nextQ);
    } catch (e) {
      console.error("Failed to load question, falling back to random:", e);
      setCurrentQuestion(getRandomCuratedQuestion(targetSubtopicId));
    }
    
    setStartTime(Date.now());
    setLoading(false);
  }, [location.search, answeredIds]);

  useEffect(() => {
    loadNextQuestion();
  }, []);

  const handleAnswer = async (index: number) => {
    if (isRevealed || isSaving) return;
    
    setUserAnswer(index);
    setShowConfidence(true);
  };

  const confirmAnswer = async () => {
    if (userAnswer === null || !currentQuestion || isSaving) return;
    
    setIsSaving(true);
    setIsRevealed(true);
    setShowConfidence(false);
    
    const timeTaken = (Date.now() - startTime) / 1000;
    const isCorrect = userAnswer === currentQuestion.correctAnswerIndex;
    
    setSessionStats(s => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
    setAnsweredIds(prev => new Set(prev).add(currentQuestion.id));
    
    updateMastery(isCorrect, timeTaken, userAnswer);
    setIsSaving(false);
  };

  const updateMastery = (isCorrect: boolean, timeTaken: number, selectedAnswer: number) => {
    if (!currentQuestion) return;
    
    // FIX A1: Fetch EXISTING mastery state before updating
    const existingMastery: Partial<Mastery> = getMasteryById(currentQuestion.conceptId) || {};
    
    // Determine quality score from behavioral signals
    const quality = determineQuality(isCorrect, timeTaken, confidence);
    
    // Calculate new mastery state using EXISTING state
    const nextReview = calculateNextReview(quality, existingMastery);
    
    saveMastery({
      conceptId: currentQuestion.conceptId,
      confidencePercent: confidence,
      ...nextReview
    });

    // Record mistake if wrong — FIX A2: use selectedAnswer parameter, not stale state
    if (!isCorrect) {
      const errorType = categorizeError(timeTaken, confidence, isCorrect);
      addMistake({
        uid: 'local',
        questionId: currentQuestion.id,
        conceptId: currentQuestion.conceptId,
        userAnswer: selectedAnswer,
        errorType,
        timestamp: new Date().toISOString()
      });
    }
  };

  if (loading && !currentQuestion) return (
    <div className="min-h-screen bg-[#FDFCF9] flex items-center justify-center font-sans">
      <div className="flex flex-col items-center gap-4">
        <Activity className="w-8 h-8 text-black animate-pulse" />
        <span className="text-[10px] tracking-widest uppercase font-bold text-gray-400">Loading CFA Bank...</span>
      </div>
    </div>
  );

  const isCorrect = userAnswer === currentQuestion?.correctAnswerIndex;

  const confidenceLabel = confidence < 25 ? 'Guessing' : confidence < 50 ? 'Uncertain' : confidence < 75 ? 'Fairly Sure' : 'Very Confident';
  const confidenceColor = confidence < 25 ? 'text-red-500' : confidence < 50 ? 'text-amber-500' : confidence < 75 ? 'text-blue-500' : 'text-emerald-500';

  return (
    <div className="min-h-screen bg-[#FDFCF9] font-sans selection:bg-black selection:text-white pb-28">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full bg-[#FDFCF9]/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-black text-white rounded flex items-center justify-center">
              <Brain className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-gray-900">Session Active</h1>
              <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-gray-400">
                <span>{currentQuestion?.topicId}</span>
                <span>•</span>
                <span>{currentQuestion?.subtopicId}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium text-gray-900">{sessionStats.correct} / {sessionStats.total}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Score</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="scroll-mt-20">
          <AnimatePresence mode="wait">
            {currentQuestion && (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="space-y-10 scroll-mt-20"
              >
              {/* Question Text */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-500 rounded">
                    Level 1 Mock
                  </span>
                  <span className="px-2 py-1 bg-blue-50 text-[10px] font-bold uppercase tracking-widest text-blue-600 rounded">
                    Difficulty {currentQuestion.difficulty}/5
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-medium text-gray-900 leading-snug">
                  {currentQuestion.text}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = userAnswer === idx;
                  const isActuallyCorrect = idx === currentQuestion.correctAnswerIndex;
                  
                  let stateClass = "bg-white border-gray-200 hover:border-gray-900 text-gray-700 cursor-pointer hover:shadow-sm";
                  
                  if (showConfidence && isSelected) {
                    stateClass = "bg-blue-50 border-blue-400 text-blue-900 shadow-sm ring-2 ring-blue-200";
                  } else if (showConfidence && !isSelected) {
                    stateClass = "bg-white border-gray-200 text-gray-700 cursor-pointer hover:border-gray-900 hover:shadow-sm";
                  }
                  
                  if (isRevealed) {
                    if (isActuallyCorrect) {
                      stateClass = "bg-green-50 border-green-500 text-green-900 shadow-sm";
                    } else if (isSelected) {
                      stateClass = "bg-red-50 border-red-500 text-red-900 shadow-sm";
                    } else {
                      stateClass = "bg-gray-50 border-gray-200 text-gray-400 opacity-60 cursor-default";
                    }
                  }

                  return (
                    <motion.div
                      key={idx}
                      whileTap={!isRevealed && !showConfidence ? { scale: 0.99 } : {}}
                      onClick={() => !isRevealed && handleAnswer(idx)}
                      className={clsx(
                        "w-full p-5 rounded-xl border text-left transition-all duration-200 relative overflow-hidden group",
                        stateClass
                      )}
                    >
                      <div className="flex items-start gap-4 relative z-10">
                        <div className={clsx(
                          "w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold border shrink-0 transition-colors",
                          isRevealed && isActuallyCorrect ? "bg-green-500 border-green-600 text-white" :
                          isRevealed && isSelected ? "bg-red-500 border-red-600 text-white" :
                          showConfidence && isSelected ? "bg-blue-500 border-blue-600 text-white" :
                          "bg-gray-100 border-gray-200 text-gray-500 group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900"
                        )}>
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span className="text-[15px] leading-relaxed pt-[2px]">
                          {option}
                        </span>
                      </div>
                      
                      {isRevealed && isActuallyCorrect && (
                         <Check className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600" />
                      )}
                      {isRevealed && isSelected && !isActuallyCorrect && (
                         <X className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* FIX A7: Confidence Slider — shown after selecting an answer, before confirming */}
              {showConfidence && !isRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-gray-400" />
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">How confident are you?</span>
                    </div>
                    <span className={clsx("text-sm font-bold", confidenceColor)}>
                      {confidenceLabel} ({confidence}%)
                    </span>
                  </div>
                  
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={confidence}
                    onChange={(e) => setConfidence(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  
                  <div className="flex justify-between text-[9px] uppercase tracking-widest text-gray-300 font-bold">
                    <span>Guessing</span>
                    <span>Certain</span>
                  </div>
                  
                  <button
                    onClick={confirmAnswer}
                    disabled={isSaving}
                    className="w-full py-4 bg-black text-white rounded-xl font-bold text-[13px] uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? 'Saving...' : 'Lock In Answer'}
                  </button>
                </motion.div>
              )}

              {/* Reveal Section */}
              {isRevealed && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="overflow-hidden"
                >
                  <div className="pt-8 space-y-8">
                    {/* Result Banner */}
                    <div className={clsx(
                      "p-4 rounded-xl border text-center",
                      isCorrect 
                        ? "bg-green-50 border-green-200 text-green-800" 
                        : "bg-red-50 border-red-200 text-red-800"
                    )}>
                      <span className="font-bold text-sm uppercase tracking-widest">
                        {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                      </span>
                      <span className="text-[10px] ml-2 opacity-60">
                        Confidence: {confidence}% ({confidenceLabel})
                      </span>
                    </div>

                    {/* Explanation */}
                    <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 md:p-8 space-y-4">
                      <div className="flex items-center gap-2 text-blue-800">
                        <BookOpen className="w-5 h-5" />
                        <h3 className="font-bold text-sm uppercase tracking-widest">Curriculum Rationale</h3>
                      </div>
                      <p className="text-gray-800 leading-relaxed text-[15px]">
                        {currentQuestion.explanation}
                      </p>
                    </div>

                    <button
                      onClick={loadNextQuestion}
                      className="w-full flex items-center justify-center gap-3 py-5 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors group shadow-lg shadow-black/10"
                    >
                      <span className="font-bold text-[13px] uppercase tracking-widest">Next Question</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
