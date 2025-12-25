
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Habit, GeminiInsight } from './types';
import { INITIAL_HABITS } from './constants';
import { HabitCard } from './components/HabitCard';
import { StatsPanel } from './components/StatsPanel';
import { AIAdvisor } from './components/AIAdvisor';
import { CreateHabitModal } from './components/CreateHabitModal';
import { getAIInsights } from './services/geminiService';

const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('zen_habits');
    return saved ? JSON.parse(saved) : INITIAL_HABITS;
  });

  const [insight, setInsight] = useState<GeminiInsight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [view, setView] = useState<'today' | 'stats'>('today');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Timer State
  const [activeHabitId, setActiveHabitId] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const timerRef = useRef<number | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    localStorage.setItem('zen_habits', JSON.stringify(habits));
  }, [habits]);

  const handleFetchInsights = useCallback(async () => {
    setLoadingInsight(true);
    try {
      const newInsight = await getAIInsights(habits);
      setInsight(newInsight);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingInsight(false);
    }
  }, [habits]);

  useEffect(() => {
    const savedInsight = localStorage.getItem('zen_insight');
    if (savedInsight) {
      setInsight(JSON.parse(savedInsight));
    } else {
      handleFetchInsights();
    }
  }, [handleFetchInsights]);

  useEffect(() => {
    if (insight) {
      localStorage.setItem('zen_insight', JSON.stringify(insight));
    }
  }, [insight]);

  // Timer Tick Logic
  useEffect(() => {
    if (activeHabitId) {
      timerRef.current = window.setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeHabitId]);

  const stopTimer = useCallback(() => {
    if (activeHabitId) {
      setHabits(prev => prev.map(h => {
        if (h.id === activeHabitId) {
          const currentDurations = { ...h.durations };
          currentDurations[todayStr] = (currentDurations[todayStr] || 0) + elapsedSeconds;
          return { ...h, durations: currentDurations };
        }
        return h;
      }));
      setActiveHabitId(null);
      setElapsedSeconds(0);
    }
  }, [activeHabitId, elapsedSeconds, todayStr]);

  const startTimer = useCallback((id: string) => {
    if (activeHabitId) {
      stopTimer();
    }
    setActiveHabitId(id);
    setElapsedSeconds(0);
  }, [activeHabitId, stopTimer]);

  const toggleHabit = (id: string) => {
    if (activeHabitId === id) {
      stopTimer();
    }

    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const isCompleted = h.completedDays.includes(todayStr);
        let newCompletedDays = [...h.completedDays];
        let newStreak = h.streak;

        if (isCompleted) {
          newCompletedDays = newCompletedDays.filter(d => d !== todayStr);
          newStreak = Math.max(0, newStreak - 1);
        } else {
          newCompletedDays.push(todayStr);
          newStreak += 1;
        }

        return { ...h, completedDays: newCompletedDays, streak: newStreak };
      }
      return h;
    }));
  };

  const handleCreateHabit = (habitData: Omit<Habit, 'id' | 'streak' | 'completedDays' | 'durations'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: Date.now().toString(),
      streak: 0,
      completedDays: [],
      durations: {}
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const completedTodayCount = habits.filter(h => h.completedDays.includes(todayStr)).length;
  const progressPercent = habits.length > 0 ? Math.round((completedTodayCount / habits.length) * 100) : 0;

  const existingCategories = Array.from(new Set(habits.map(h => h.category)));

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 pb-20">
      <header className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20">
              Z
            </div>
            <span className="text-xl font-bold font-heading tracking-tight">ZEN ROUTINE</span>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800">
            <button 
              onClick={() => setView('today')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                view === 'today' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Today
            </button>
            <button 
              onClick={() => setView('stats')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                view === 'stats' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Analytics
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Daily Progress</p>
              <p className="text-sm font-bold text-indigo-400">{progressPercent}% Complete</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8 space-y-12">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-none mb-4">
              Focus on the <span className="text-indigo-500">Process</span>.
            </h1>
            <p className="text-slate-400 text-lg max-w-xl">
              Consistency is the bridge between goals and accomplishment. Mastery of English and Editing starts with one focus session.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700 min-w-[120px]">
              <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Tasks</p>
              <p className="text-2xl font-black text-white">{completedTodayCount}/{habits.length}</p>
            </div>
            <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700 min-w-[120px]">
              <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Avg Streak</p>
              <p className="text-2xl font-black text-indigo-400">
                {habits.length > 0 ? Math.round(habits.reduce((acc, h) => acc + h.streak, 0) / habits.length) : 0}
              </p>
            </div>
          </div>
        </section>

        {view === 'today' ? (
          <>
            <section>
              <AIAdvisor 
                insight={insight} 
                loading={loadingInsight} 
                onRefresh={handleFetchInsights} 
              />
            </section>

            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold font-heading flex items-center gap-3">
                  Today's Rituals
                  <span className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20">
                    {habits.length} Tasks
                  </span>
                </h2>
                <button 
                  onClick={() => setShowCreateModal(true)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Task
                </button>
              </div>
              
              {habits.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {habits.map(habit => (
                    <HabitCard 
                      key={habit.id} 
                      habit={habit} 
                      isCompletedToday={habit.completedDays.includes(todayStr)}
                      onToggle={toggleHabit}
                      isActive={activeHabitId === habit.id}
                      elapsedSeconds={activeHabitId === habit.id ? elapsedSeconds : 0}
                      onStartTimer={startTimer}
                      onStopTimer={stopTimer}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-slate-800/20 rounded-3xl border border-slate-800 border-dashed">
                  <p className="text-slate-500 mb-4">No rituals found. Start by adding one!</p>
                  <button 
                    onClick={() => setShowCreateModal(true)}
                    className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
                  >
                    + Create your first task
                  </button>
                </div>
              )}
            </section>
          </>
        ) : (
          <section className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <StatsPanel habits={habits} />
            
            <div className="bg-slate-800/20 border border-slate-800 p-8 rounded-3xl text-center">
              <h3 className="text-2xl font-bold font-heading mb-4">Deep Focus Wins</h3>
              <p className="text-slate-400 mb-6 max-w-lg mx-auto">
                The timer helps you realize exactly where your time goes. Your dedication is paying off in every recorded second.
              </p>
              <button 
                onClick={() => setView('today')}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-lg shadow-indigo-600/20 transition-all"
              >
                Back to Dashboard
              </button>
            </div>
          </section>
        )}
      </main>

      {showCreateModal && (
        <CreateHabitModal 
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreateHabit}
          existingCategories={existingCategories}
        />
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 px-6 py-4">
        <div className="flex justify-around items-center">
          <button 
            onClick={() => setView('today')}
            className={`flex flex-col items-center gap-1 ${view === 'today' ? 'text-indigo-400' : 'text-slate-500'}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-[10px] font-bold">TODAY</span>
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-400"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center -mt-8 shadow-lg shadow-indigo-600/40 text-white border-4 border-[#0f172a]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <span className="text-[10px] font-bold">ADD</span>
          </button>
          <button 
            onClick={() => setView('stats')}
            className={`flex flex-col items-center gap-1 ${view === 'stats' ? 'text-indigo-400' : 'text-slate-500'}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="text-[10px] font-bold">STATS</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;
