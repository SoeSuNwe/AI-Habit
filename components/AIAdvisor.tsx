
import React from 'react';
import { GeminiInsight } from '../types';

interface AIAdvisorProps {
  insight: GeminiInsight | null;
  loading: boolean;
  onRefresh: () => void;
}

export const AIAdvisor: React.FC<AIAdvisorProps> = ({ insight, loading, onRefresh }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-900/30 to-slate-900 border border-indigo-500/30 p-8 rounded-3xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <svg className="w-32 h-32 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
        </svg>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading">AI Zen Coach</h2>
              <p className="text-slate-400 text-sm">Personalized routine optimization</p>
            </div>
          </div>
          <button 
            onClick={onRefresh}
            disabled={loading}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-indigo-300 text-sm font-bold rounded-xl border border-slate-700 transition-colors"
          >
            {loading ? 'Thinking...' : 'Refresh Insights'}
          </button>
        </div>

        {insight ? (
          <div className="space-y-6">
            <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
              <p className="text-slate-200 italic leading-relaxed">
                "{insight.analysis}"
              </p>
            </div>

            <div>
              <h4 className="text-indigo-400 font-bold text-sm uppercase mb-4 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mr-2"></span>
                Action Plan for Success
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {insight.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10">
                    <span className="text-indigo-400 font-bold">{i + 1}.</span>
                    <span className="text-slate-300 text-sm">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <p className="text-indigo-300 font-medium">
                ✨ {insight.encouragement}
              </p>
            </div>
          </div>
        ) : (
          <div className="py-12 flex flex-col items-center justify-center text-slate-500">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mb-4"></div>
            <p>Gathering data to optimize your performance...</p>
          </div>
        )}
      </div>
    </div>
  );
};
