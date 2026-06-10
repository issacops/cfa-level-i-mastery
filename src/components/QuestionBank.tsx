import React, { useState } from 'react';
import { CFA_CURRICULUM } from '../data/curriculum';
import curatedQuestions from '../data/curated_questions.json';
import { Question } from '../types';
import { ChevronDown, ChevronUp, BookOpen, Tag, AlertCircle } from 'lucide-react';

export default function QuestionBank() {
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [expandedSubtopic, setExpandedSubtopic] = useState<string | null>(null);

  const questions = curatedQuestions as Question[];

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-8 font-sans">
      <header className="max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl font-light tracking-tight mb-2">Curated Question Bank</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Review the dataset before deployment</p>
      </header>

      <div className="max-w-4xl mx-auto space-y-4">
        {CFA_CURRICULUM.map((topic) => (
          <div key={topic.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <button 
              onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
              className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-xs">
                  {topic.weight}
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-medium text-gray-900">{topic.name}</h2>
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">
                    {questions.filter(q => q.topicId === topic.id).length} Questions
                  </p>
                </div>
              </div>
              {expandedTopic === topic.id ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>

            {expandedTopic === topic.id && (
              <div className="border-t border-gray-50 bg-gray-50/30 p-4 space-y-4">
                {topic.subtopics.map((subtopic) => {
                  const subtopicQuestions = questions.filter(q => q.subtopicId === subtopic.id);
                  if (subtopicQuestions.length === 0) return null;

                  return (
                    <div key={subtopic.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                      <button 
                        onClick={() => setExpandedSubtopic(expandedSubtopic === subtopic.id ? null : subtopic.id)}
                        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-sm font-medium text-gray-800">{subtopic.name}</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-gray-100 px-2 py-1 rounded-full font-bold text-gray-500">
                            {subtopicQuestions.length}
                          </span>
                          {expandedSubtopic === subtopic.id ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                        </div>
                      </button>

                      {expandedSubtopic === subtopic.id && (
                        <div className="p-4 space-y-6 border-t border-gray-50">
                          {subtopicQuestions.map((q) => (
                            <div key={q.id} className="space-y-3">
                              <div className="flex items-start gap-3">
                                <div className="w-6 h-6 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                                  Q
                                </div>
                                <p className="text-sm text-gray-800 leading-relaxed">{q.text}</p>
                              </div>
                              
                              <div className="grid grid-cols-1 gap-2 pl-9">
                                {q.options.map((opt, i) => (
                                  <div 
                                    key={i} 
                                    className={`p-3 rounded-lg text-xs border ${i === q.correctAnswerIndex ? 'bg-green-50 border-green-100 text-green-700 font-medium' : 'bg-gray-50 border-gray-100 text-gray-500'}`}
                                  >
                                    {String.fromCharCode(65 + i)}. {opt}
                                  </div>
                                ))}
                              </div>

                              <div className="pl-9 pt-2">
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                  <div className="flex items-center gap-2 mb-2">
                                    <BookOpen className="w-3 h-3 text-gray-400" />
                                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Curriculum Explanation</span>
                                  </div>
                                  <p className="text-xs text-gray-600 leading-relaxed italic">
                                    {q.explanation}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
