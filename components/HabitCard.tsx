
import React from 'react';
import { Habit } from '../types';
import { DIFFICULTY_COLORS, CATEGORY_ICONS } from '../constants';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  isCompletedToday: boolean;
  isActive: boolean;
  elapsedSeconds: number;
  onStartTimer: (id: string) => void;
  onStopTimer: () => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ 
  habit, 
  onToggle, 
  isCompletedToday, 
  isActive, 
  elapsedSeconds,
  onStartTimer,
  onStopTimer
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const totalSecondsToday = (habit.durations[todayStr] || 0) + (isActive ? elapsedSeconds : 0);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs > 0 ? hrs + 'h ' : ''}${mins}m ${secs}s`;
  };

  const categoryIcon = CATEGORY_ICONS[habit.category] || CATEGORY_ICONS.Other;

  return (
    <div 
      className={`relative group p-4 rounded-2xl border transition-all duration-300 ${
        isCompletedToday 
          ? 'bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-500/10' 
          : isActive
          ? 'bg-slate-800/80 border-indigo-400 ring-2 ring-indigo-500/20'
          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-2xl" role="img" aria-label={habit.category}>
          {categoryIcon}
        </span>
        <div className="flex gap-2">
          {isActive && (
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
          )}
          <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full border ${DIFFICULTY_COLORS[habit.difficulty]}`}>
            {habit.difficulty}
          </span>
        </div>
      </div>

      <div onClick={() => onToggle(habit.id)} className="cursor-pointer">
        <h3 className={`font-semibold text-lg leading-tight transition-colors ${
          isCompletedToday ? 'text-indigo-200' : 'text-slate-100'
        }`}>
          {habit.name}
        </h3>
        <p className="text-slate-400 text-xs mt-1 line-clamp-2">
          {habit.description}
        </p>
      </div>

      <div className="mt-4 p-3 bg-slate-900/40 rounded-xl border border-slate-700/30 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase font-bold">Focus Time</span>
          <span className={`text-xs font-mono font-bold ${isActive ? 'text-indigo-400 animate-pulse' : 'text-slate-300'}`}>
            {formatTime(totalSecondsToday)}
          </span>
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            isActive ? onStopTimer() : onStartTimer(habit.id);
          }}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
            isActive 
              ? 'bg-rose-500/20 border border-rose-500/50 text-rose-500 hover:bg-rose-500/30' 
              : 'bg-indigo-500/20 border border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/30'
          }`}
        >
          {isActive ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase font-medium">Streak</span>
          <span className={`font-bold ${isCompletedToday ? 'text-indigo-400' : 'text-slate-300'}`}>
            🔥 {habit.streak}
          </span>
        </div>
        
        <div 
          onClick={() => onToggle(habit.id)}
          className={`w-8 h-8 rounded-full flex items-center justify-center border-2 cursor-pointer transition-all ${
            isCompletedToday 
              ? 'bg-indigo-500 border-indigo-500 text-white' 
              : 'border-slate-600 hover:border-slate-400'
          }`}
        >
          {isCompletedToday ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <span className="text-[8px] font-black text-slate-500">DONE</span>
          )}
        </div>
      </div>
    </div>
  );
};
