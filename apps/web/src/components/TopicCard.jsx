import React from 'react';
import { Link } from 'react-router-dom';
import { Play, BookOpen } from 'lucide-react';

const TopicCard = ({ title, description, visualizerPath, theoryPath, icon: Icon }) => {
  return (
    <div className="group relative flex flex-col h-full bg-background backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_0_rgba(45,212,191,0.15)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="flex items-center gap-4 mb-4 relative z-10">
        {Icon && (
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-inner group-hover:bg-teal-500/20 group-hover:border-teal-500/30 transition-colors">
            <Icon className="w-6 h-6 text-teal-400" />
          </div>
        )}
        <h4 className="text-xl font-bold text-foreground tracking-wide">{title}</h4>
      </div>
      
      <p className="text-zinc-400 text-sm mb-8 flex-1 leading-relaxed relative z-10">
        {description}
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3 mt-auto relative z-10">
        <Link to={visualizerPath} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-teal-950 font-semibold transition-colors shadow-[0_0_15px_rgba(20,184,166,0.4)]">
          <Play className="w-4 h-4" /> Visualizer
        </Link>
        <Link to={theoryPath} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors">
          <BookOpen className="w-4 h-4" /> Theory
        </Link>
      </div>
    </div>
  );
};

export default TopicCard;