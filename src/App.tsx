import React, { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate,
  Link,
  useLocation
} from 'react-router-dom';
import Dashboard from './components/Dashboard';
import LearningSession from './components/LearningSession';
import MistakeJournal from './components/MistakeJournal';
import Curriculum from './components/Curriculum';
import QuestionBank from './components/QuestionBank';
import { Brain, LayoutDashboard, BookOpen, List, Database } from 'lucide-react';

function Navigation() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#141414] border border-white/10 px-6 py-3 rounded-full flex items-center gap-8 shadow-2xl z-50">
      <Link to="/" className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${isActive('/') ? 'text-white' : 'text-white/40 hover:text-white/70'}`}>
        <LayoutDashboard className="w-4 h-4" />
        <span className="hidden md:inline">Radar</span>
      </Link>
      <Link to="/session" className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${isActive('/session') ? 'text-white' : 'text-white/40 hover:text-white/70'}`}>
        <Brain className="w-4 h-4" />
        <span className="hidden md:inline">Session</span>
      </Link>
      <Link to="/curriculum" className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${isActive('/curriculum') ? 'text-white' : 'text-white/40 hover:text-white/70'}`}>
        <List className="w-4 h-4" />
        <span className="hidden md:inline">Curriculum</span>
      </Link>
      <Link to="/questions" className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${isActive('/questions') ? 'text-white' : 'text-white/40 hover:text-white/70'}`}>
        <Database className="w-4 h-4" />
        <span className="hidden md:inline">Bank</span>
      </Link>
      <Link to="/mistakes" className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${isActive('/mistakes') ? 'text-white' : 'text-white/40 hover:text-white/70'}`}>
        <BookOpen className="w-4 h-4" />
        <span className="hidden md:inline">Journal</span>
      </Link>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f5f5f5]">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/session" element={<LearningSession />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/questions" element={<QuestionBank />} />
          <Route path="/mistakes" element={<MistakeJournal />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <Navigation />
      </div>
    </Router>
  );
}
