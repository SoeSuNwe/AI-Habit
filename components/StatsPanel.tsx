
import React, { useMemo } from 'react';
import { Habit } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface StatsPanelProps {
  habits: Habit[];
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ habits }) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const chartData = useMemo(() => {
    return habits.map(h => ({
      name: h.name,
      completions: h.completedDays.length,
      color: h.difficulty === 'Hard' ? '#fb7185' : h.difficulty === 'Medium' ? '#fbbf24' : '#34d399'
    })).sort((a, b) => b.completions - a.completions);
  }, [habits]);

  const timeData = useMemo(() => {
    return habits.map(h => {
      // FIX: Explicitly cast Object.values to number[] to resolve 'unknown' type errors during reduce
      const totalSeconds = (Object.values(h.durations) as number[]).reduce((acc, val) => acc + val, 0);
      return {
        name: h.name,
        // FIX: totalSeconds is now correctly typed as a number for the arithmetic operation
        hours: parseFloat((totalSeconds / 3600).toFixed(2)),
        color: h.difficulty === 'Hard' ? '#fb7185' : h.difficulty === 'Medium' ? '#fbbf24' : '#34d399'
      };
    }).filter(d => d.hours > 0).sort((a, b) => b.hours - a.hours);
  }, [habits]);

  const categoryData = useMemo(() => {
    const cats: Record<string, number> = {};
    habits.forEach(h => {
      cats[h.category] = (cats[h.category] || 0) + h.completedDays.length;
    });
    return Object.entries(cats).map(([name, value]) => ({ name, value }));
  }, [habits]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Completion Chart */}
      <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-3xl">
        <h3 className="text-xl font-bold mb-6 font-heading flex items-center">
          <span className="mr-2">📊</span> Consistency Score
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px' }}
              />
              <Bar dataKey="completions" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Time Tracking Chart */}
      <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-3xl">
        <h3 className="text-xl font-bold mb-6 font-heading flex items-center">
          <span className="mr-2">⏳</span> Lifetime Focus (Hours)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={timeData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px' }}
              />
              <Bar dataKey="hours" radius={[0, 4, 4, 0]}>
                {timeData.map((entry, index) => (
                  <Cell key={`cell-time-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-3xl lg:col-span-2">
        <h3 className="text-xl font-bold mb-6 font-heading flex items-center">
          <span className="mr-2">🎯</span> Habit Distribution
        </h3>
        <div className="h-64 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-pie-${index}`} fill={['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e'][index % 4]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
