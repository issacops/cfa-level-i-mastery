import React, { useEffect, useState } from 'react';
import { getAllMastery, getAllMistakes } from '../services/localStore';
import { Mastery, Concept, Mistake } from '../types';
import { CFA_CURRICULUM } from '../data/curriculum';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Target, Zap, AlertCircle, BarChart3, BookOpen, Clock, TrendingUp, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [masteryData, setMasteryData] = useState<Mastery[]>([]);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const masteryList = getAllMastery();
    const mistakesList = getAllMistakes();
    
    const conceptsList = CFA_CURRICULUM.flatMap(t => t.subtopics.map(s => ({
      id: s.id,
      title: s.name,
      topicId: t.id,
      subtopicId: s.id,
      explanation: s.description,
      difficulty: 3
    } as Concept)));
    
    setMasteryData(masteryList);
    setConcepts(conceptsList);
    setMistakes(mistakesList);
    setLoading(false);
  }, []);

  // Radar chart data — uses original curriculum order
  const topicMastery = CFA_CURRICULUM.map(topic => {
    const subtopicIds = topic.subtopics.map(s => s.id);
    const relevantMastery = masteryData.filter(m => subtopicIds.includes(m.conceptId));
    const avgMastery = relevantMastery.length > 0 
      ? relevantMastery.reduce((acc, curr) => acc + curr.masteryPercent, 0) / relevantMastery.length 
      : 0;
    
    return {
      subject: topic.name.length > 15 ? topic.name.slice(0, 15) + '…' : topic.name,
      fullName: topic.name,
      A: Math.round(avgMastery),
      fullMark: 100,
    };
  });

  // FIX A5: Sort a COPY for weakness radar, not the original
  const weakestTopics = [...topicMastery].sort((a, b) => a.A - b.A).slice(0, 3);

  // Overall stats
  const totalConcepts = concepts.length;
  const attemptedConcepts = masteryData.length;
  const avgMastery = masteryData.length > 0
    ? Math.round(masteryData.reduce((sum, m) => sum + m.masteryPercent, 0) / masteryData.length)
    : 0;
  const totalAttempts = masteryData.reduce((sum, m) => sum + (m.totalAttempts || 0), 0);
  const totalCorrect = masteryData.reduce((sum, m) => sum + (m.correctAttempts || 0), 0);
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  // Identify weakest subtopic for Daily Mission
  let weakestSubtopic = CFA_CURRICULUM[0].subtopics[0];
  let minMastery = 101;
  
  CFA_CURRICULUM.forEach(topic => {
    topic.subtopics.forEach(sub => {
      const rec = masteryData.find(m => m.conceptId === sub.id);
      const masteryValue = rec ? rec.masteryPercent : 0;
      if (masteryValue < minMastery) {
        minMastery = masteryValue;
        weakestSubtopic = sub;
      }
    });
  });

  if (loading) return (
    <div className="min-h-screen bg-[#E4E3E0] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#141414]/10 border-t-[#141414] rounded-full animate-spin"></div>
        <span className="font-mono text-[10px] opacity-50 uppercase tracking-widest">Loading Knowledge Graph...</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] p-4 md:p-8 font-sans pb-28">
      <header className="border-b border-[#141414] pb-4 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="font-serif italic text-3xl md:text-4xl">Knowledge Radar</h1>
          <p className="font-mono text-[10px] opacity-50 uppercase tracking-widest mt-2">Continuous Cognitive Assessment</p>
        </div>
        <div className="text-left md:text-right">
          <p className="font-mono text-[10px] opacity-50 uppercase">CFA Level I Mastery</p>
          <p className="font-mono text-[10px] opacity-50 uppercase">Status: Active Learning</p>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Concepts Studied', value: `${attemptedConcepts}/${totalConcepts}`, icon: BookOpen },
          { label: 'Avg Mastery', value: `${avgMastery}%`, icon: TrendingUp },
          { label: 'Overall Accuracy', value: `${overallAccuracy}%`, icon: Award },
          { label: 'Total Mistakes', value: mistakes.length.toString(), icon: AlertCircle },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-white border border-[#141414] p-4 shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]">
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-4 h-4 opacity-40" />
              <span className="font-mono text-[9px] uppercase tracking-widest opacity-50">{label}</span>
            </div>
            <div className="text-2xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Radar Chart */}
          <div className="bg-white border border-[#141414] p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(20,20,20,1)]">
            <h2 className="font-serif italic text-xl md:text-2xl mb-6">Topic Mastery Distribution</h2>
            {attemptedConcepts > 0 ? (
              <div className="h-[300px] md:h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={topicMastery}>
                    <PolarGrid stroke="#141414" strokeOpacity={0.2} />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#141414', fontSize: 9, fontFamily: 'Courier New' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#141414', fontSize: 8 }} />
                    <Radar
                      name="Mastery"
                      dataKey="A"
                      stroke="#141414"
                      fill="#141414"
                      fillOpacity={0.6}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-center">
                <div className="space-y-4">
                  <BarChart3 className="w-12 h-12 mx-auto opacity-20" />
                  <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">No study data yet</p>
                  <Link to="/session" className="inline-block px-6 py-3 bg-[#141414] text-white font-mono text-[10px] uppercase tracking-widest hover:bg-[#333] transition-colors">
                    Start Your First Session
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Knowledge Heatmap */}
          <div className="bg-white border border-[#141414] p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(20,20,20,1)]">
            <h2 className="font-serif italic text-xl md:text-2xl mb-6">Knowledge Heatmap</h2>
            <p className="font-mono text-[10px] opacity-70 uppercase mb-4 tracking-widest flex items-center justify-between">
              <span>Granular Subtopic Breakdown</span>
              <span className="hidden sm:flex items-center gap-2">
                Legend: 
                <span className="w-2 h-2 bg-gray-100 border border-gray-300 inline-block ml-2"></span> 0%
                <span className="w-2 h-2 bg-red-500 inline-block"></span> &lt;40%
                <span className="w-2 h-2 bg-amber-400 inline-block"></span> 40-70%
                <span className="w-2 h-2 bg-blue-500 inline-block"></span> 70-90%
                <span className="w-2 h-2 bg-emerald-500 inline-block"></span> &gt;90%
              </span>
            </p>
            
            <div className="flex flex-col gap-4 overflow-x-auto pb-4">
              {CFA_CURRICULUM.map(topic => (
                <div key={topic.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 last:border-0 last:pb-0 min-w-max">
                  <div className="w-48 font-mono text-[10px] uppercase font-bold tracking-tight text-gray-700 truncate">
                    {topic.name}
                  </div>
                  <div className="flex gap-[3px]">
                    {topic.subtopics.map(subtopic => {
                      const masteryRecord = masteryData.find(m => m.conceptId === subtopic.id);
                      const mastery = masteryRecord ? masteryRecord.masteryPercent : 0;
                      const isAttempted = !!masteryRecord;
                      
                      let bgColor = "bg-gray-100 border border-gray-200";
                      if (isAttempted) {
                        if (mastery < 40) bgColor = "bg-red-500 border border-red-600";
                        else if (mastery < 70) bgColor = "bg-amber-400 border border-amber-500";
                        else if (mastery < 90) bgColor = "bg-blue-500 border border-blue-600";
                        else bgColor = "bg-emerald-500 border border-emerald-600";
                      }

                      return (
                        <div
                          key={subtopic.id}
                          onClick={() => navigate(`/session?subtopic=${subtopic.id}`)}
                          className={`w-5 h-5 sm:w-6 sm:h-6 ${bgColor} relative group cursor-pointer transition-transform hover:scale-110`}
                        >
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20 w-48 bg-[#141414] text-white p-2 text-[10px] font-mono shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] pointer-events-none">
                            <p className="font-bold border-b border-white/20 pb-1 mb-1 truncate">{subtopic.name}</p>
                            <p className="text-gray-300">Mastery: <span className="text-white">{isAttempted ? `${Math.round(mastery)}%` : 'Not tested (Click to train)'}</span></p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Weakness Radar */}
          <div className="bg-white border border-[#141414] p-6 shadow-[8px_8px_0px_0px_rgba(20,20,20,1)]">
            <h3 className="font-serif italic text-xl mb-4">Weakness Radar</h3>
            {attemptedConcepts > 0 ? (
              <div className="space-y-4">
                {weakestTopics.map((item, i) => (
                  <div key={i} className="border-b border-[#141414] pb-2">
                    <div className="flex justify-between items-end mb-1">
                      <span className="font-mono text-[10px] uppercase truncate max-w-[150px]">{item.subject}</span>
                      {/* FIX A6: Already rounded via Math.round in topicMastery computation */}
                      <span className="font-mono text-[10px] text-red-600">{item.A}%</span>
                    </div>
                    <div className="w-full h-1 bg-gray-200">
                      <div className="h-full bg-red-600 transition-all" style={{ width: `${item.A}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-mono text-[10px] opacity-40 text-center py-4 uppercase">Complete sessions to reveal weaknesses</p>
            )}
          </div>

          {/* Daily Mission */}
          <div className="bg-[#141414] text-[#E4E3E0] p-6 shadow-[8px_8px_0px_0px_rgba(228,227,224,1)]">
            <h3 className="font-serif italic text-xl mb-4">Daily Mission</h3>
            <p className="font-mono text-[10px] opacity-70 mb-4 leading-relaxed">
              System recommends focusing on <strong>{weakestSubtopic.name}</strong> to stabilize your weakest memory links ({Math.round(minMastery > 100 ? 0 : minMastery)}% mastery).
            </p>
            <Link to={`/session?subtopic=${weakestSubtopic.id}`} className="block w-full border border-[#E4E3E0] py-3 font-mono text-[10px] uppercase text-center hover:bg-[#E4E3E0] hover:text-[#141414] transition-colors">
              Train Weakest Node
            </Link>
          </div>
        </div>
      </div>

      {/* Concept Grid */}
      <section className="mt-12 overflow-x-auto">
        <h2 className="font-serif italic text-2xl mb-6">Concept Grid</h2>
        <div className="border border-[#141414] min-w-[600px]">
          <div className="grid grid-cols-5 bg-[#141414] text-[#E4E3E0] p-3 font-mono text-[10px] uppercase tracking-widest">
            <span>Concept</span>
            <span>Topic</span>
            <span>Mastery</span>
            <span>Accuracy</span>
            <span>Next Review</span>
          </div>
          {concepts.map((concept, i) => {
            const mastery = masteryData.find(m => m.conceptId === concept.id);
            const accuracy = mastery && mastery.totalAttempts > 0
              ? Math.round((mastery.correctAttempts / mastery.totalAttempts) * 100)
              : 0;
            return (
              <div 
                key={i} 
                onClick={() => navigate(`/session?subtopic=${concept.id}`)}
                className="grid grid-cols-5 p-4 border-b border-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors cursor-pointer group"
                title="Train this Concept"
              >
                <span className="font-medium text-sm flex items-center gap-2">
                  <span className="truncate">{concept.title}</span>
                  <Target className="w-3 h-3 opacity-0 group-hover:opacity-100 shrink-0" />
                </span>
                <span className="font-mono text-[10px] opacity-60 group-hover:opacity-100">{concept.topicId}</span>
                <span className="font-mono text-[10px]">{mastery ? `${Math.round(mastery.masteryPercent)}%` : '0%'}</span>
                <span className="font-mono text-[10px]">{mastery ? `${accuracy}%` : '—'}</span>
                <span className="font-mono text-[10px]">{mastery ? new Date(mastery.nextReviewDate).toLocaleDateString() : 'Pending'}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
