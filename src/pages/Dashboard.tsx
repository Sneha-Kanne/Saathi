import React, { useState, useEffect } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Trash2, HeartHandshake, Calendar, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { HistoryEntry } from '../lib/types';
import { generateSeedData } from '../lib/seedData';
import { loadHistory as readHistory, saveHistory } from '../lib/storage';

export default function Dashboard() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const data = readHistory();
    setHistory(data);
  };

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear your entire history?")) {
      if (saveHistory([])) setHistory([]);
    }
  };

  const loadDemoData = () => {
    const seed = generateSeedData();
    const current = readHistory();
    const byId = new Map([...seed, ...current].map((entry) => [entry.id, entry]));
    const merged = [...byId.values()].sort((a, b) => b.timestamp - a.timestamp).slice(0, 200);
    if (saveHistory(merged)) setHistory(merged);
  };

  const chartData = [...history]
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(entry => ({
      date: format(entry.timestamp, 'MMM dd'),
      happiness: entry.emotions.happiness,
      sadness: entry.emotions.sadness
    }));

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-800">Your Journey</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={loadDemoData}
            className="px-4 py-2 text-sm font-bold text-slate-500 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Load Demo Data
          </button>
          <button
            onClick={clearHistory}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-rose-500 border border-rose-100 rounded-xl hover:bg-rose-50 transition-colors"
          >
            <Trash2 size={16} />
            Clear History
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-300">
            <HeartHandshake size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">No entries yet</h3>
          <p className="text-slate-500">Start journaling on the home page to see your emotional trends.</p>
        </div>
      ) : (
        <>
          {/* Trend Chart */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold mb-2 text-slate-800">Happiness vs Sadness Trend</h3>
            <p className="text-xs text-slate-400 mb-6">Self-reflection signals estimated from journal text; not clinical measurements.</p>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    domain={[0, 10]} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                  <Line 
                    type="monotone" 
                    dataKey="happiness" 
                    stroke="#6366f1" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#6366f1' }} 
                    activeDot={{ r: 6 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="sadness" 
                    stroke="#f43f5e" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#f43f5e' }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* History Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {history.map((entry) => (
              <div key={entry.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <Calendar size={14} />
                    {format(entry.timestamp, 'MMM dd, yyyy')}
                  </div>
                  <RiskBadge level={entry.risk_level} />
                </div>
                <p className="text-slate-700 font-medium mb-4 line-clamp-2 italic">"{entry.content}"</p>
                <div className="mt-auto pt-4 border-t border-slate-50">
                  <p className="text-sm text-slate-500 leading-relaxed">{entry.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function RiskBadge({ level }: { level: string }) {
  const styles = {
    low: "bg-emerald-50 text-emerald-600 border-emerald-100",
    medium: "bg-amber-50 text-amber-600 border-amber-100",
    high: "bg-rose-50 text-rose-600 border-rose-100"
  }[level] || "bg-slate-100 text-slate-600 border-slate-200";

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase border", styles)}>
      {level} signal
    </span>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
