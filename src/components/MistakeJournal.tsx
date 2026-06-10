import React, { useEffect, useState } from 'react';
import { getAllMistakes } from '../services/localStore';
import { Mistake, Question } from '../types';
import { AlertCircle, ChevronRight, Clock, Tag, BookOpen, Inbox } from 'lucide-react';
import curatedQuestions from '../data/curated_questions.json';
import { Link } from 'react-router-dom';

export default function MistakeJournal() {
  const [mistakes, setMistakes] = useState<(Mistake & { question?: Question })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mistakesList = getAllMistakes();
    
    // Use local curated questions as lookup
    const questionsMap = new Map(
      (curatedQuestions as Question[]).map(q => [q.id, q])
    );
    
    setMistakes(mistakesList.map(m => ({ ...m, question: questionsMap.get(m.questionId) })));
    setLoading(false);
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-gray-800 rounded-full animate-spin"></div>
        <span className="text-[10px] tracking-widest uppercase font-bold text-gray-400">Analyzing Error Patterns...</span>
      </div>
    </div>
  );

  const errorClusters = mistakes.reduce((acc, m) => {
    const type = m.errorType || 'Unknown';
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // FIX D4: Empty state
  if (mistakes.length === 0) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] p-4 md:p-8 font-sans pb-28">
        <header className="max-w-4xl mx-auto mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight mb-2">Mistake Journal</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Auto-generated error clusters</p>
        </header>
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center py-20 text-center">
          <Inbox className="w-16 h-16 text-gray-200 mb-6" />
          <h2 className="text-xl font-medium text-gray-400 mb-2">No mistakes recorded yet</h2>
          <p className="text-sm text-gray-400 mb-8 max-w-md">
            Start a learning session and any incorrect answers will appear here with error analysis and curriculum explanations.
          </p>
          <Link 
            to="/session" 
            className="px-8 py-4 bg-black text-white font-bold text-[11px] uppercase tracking-widest rounded-xl hover:bg-gray-800 transition-colors"
          >
            Start Learning Session
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] p-4 md:p-8 font-sans pb-28">
      <header className="max-w-4xl mx-auto mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-light tracking-tight mb-2">Mistake Journal</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Auto-generated error clusters • {mistakes.length} total mistakes</p>
      </header>

      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
        {Object.entries(errorClusters).map(([type, count]) => (
          <div key={type} className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100">
            <div className="text-2xl md:text-3xl font-light mb-1">{count}</div>
            <div className="text-[8px] md:text-[10px] text-gray-400 uppercase tracking-widest font-bold leading-tight">{type}</div>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto space-y-4 pb-4">
        {mistakes.map((mistake, i) => (
          <div key={i} className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-red-50 rounded-full flex-shrink-0 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-red-400" />
                </div>
                <div>
                  {/* FIX D3: Guard against undefined question */}
                  <h3 className="font-medium text-gray-900 text-sm md:text-base leading-snug">
                    {mistake.question?.text 
                      ? (mistake.question.text.length > 80 ? mistake.question.text.slice(0, 80) + '...' : mistake.question.text)
                      : `Question ID: ${mistake.questionId} (question data unavailable)`
                    }
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 md:gap-4 mt-2">
                    <span className="flex items-center gap-1 text-[8px] md:text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                      <Tag className="w-3 h-3" /> {mistake.errorType || 'Unknown'}
                    </span>
                    <span className="flex items-center gap-1 text-[8px] md:text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                      <Clock className="w-3 h-3" /> {new Date(mistake.timestamp).toLocaleDateString()}
                    </span>
                    {mistake.userAnswer !== null && mistake.userAnswer !== undefined && (
                      <span className="flex items-center gap-1 text-[8px] md:text-[10px] text-red-400 uppercase font-bold tracking-wider">
                        Selected: {String.fromCharCode(65 + mistake.userAnswer)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <Link 
                to={`/session?subtopic=${mistake.conceptId}`}
                className="p-2 text-gray-300 hover:text-gray-900 transition-colors flex-shrink-0"
                title="Practice this concept"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </Link>
            </div>
            
            {mistake.question?.explanation && (
              <div className="pl-11 md:pl-13">
                <div className="text-xs md:text-sm text-gray-600 leading-relaxed border-l-2 border-gray-100 pl-4 py-1">
                  <strong>Correct Logic:</strong> {mistake.question.explanation}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
