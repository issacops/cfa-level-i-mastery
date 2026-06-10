import React, { useEffect, useState } from 'react';
import { getAllMastery } from '../services/localStore';
import { CFA_CURRICULUM } from '../data/curriculum';
import { Mastery } from '../types';
import { Link } from 'react-router-dom';
import { ChevronRight, BookOpen, CheckCircle2, Circle, Target } from 'lucide-react';
import { motion } from 'motion/react';

export default function Curriculum() {
  const [masteryData, setMasteryData] = useState<Mastery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMasteryData(getAllMastery());
    setLoading(false);
  }, []);

  if (loading) return <div className="p-8 text-center font-mono">LOADING CURRICULUM...</div>;

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-8 font-sans">
      <header className="max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl font-light tracking-tight mb-2">CFA Level I Curriculum</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Topic Areas & Mastery</p>
      </header>

      <div className="max-w-4xl mx-auto space-y-8">
        {CFA_CURRICULUM.map((topic) => (
          <div key={topic.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 md:p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <div>
                <h2 className="text-xl font-medium text-gray-900">{topic.name}</h2>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mt-1">Weight: {topic.weight}</p>
              </div>
              <BookOpen className="w-6 h-6 text-gray-300" />
            </div>
            <div className="divide-y divide-gray-50">
              {topic.subtopics.map((subtopic) => {
                const mastery = masteryData.find(m => m.conceptId === subtopic.id);
                const isMastered = mastery && mastery.masteryPercent >= 80;
                
                return (
                  <div key={subtopic.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      {isMastered ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-200 shrink-0" />
                      )}
                      <div>
                        <h3 className="text-sm font-medium text-gray-800">{subtopic.name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">{subtopic.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-right shrink-0">
                      <div>
                        <div className="text-sm font-bold text-gray-900">{mastery ? `${Math.round(mastery.masteryPercent)}%` : '0%'}</div>
                        <div className="text-[8px] text-gray-400 uppercase tracking-tighter">Mastery</div>
                      </div>
                      <Link 
                        to={`/session?subtopic=${subtopic.id}`}
                        className="opacity-0 group-hover:opacity-100 p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-black hover:text-white transition-all shadow-sm"
                        title="Train this Concept"
                      >
                        <Target className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
