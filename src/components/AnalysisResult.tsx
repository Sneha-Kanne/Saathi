import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts';
import { AlertTriangle, CheckCircle2, Save } from 'lucide-react';
import { AnalysisData } from '../lib/types';
import { cn } from '../lib/utils';

interface Props {
  data: AnalysisData;
  onSave: () => void;
}

export default function AnalysisResult({ data, onSave }: Props) {
  const chartData = [
    { name: 'Happiness', value: data.emotions.happiness, color: '#6366f1' },
    { name: 'Sadness', value: data.emotions.sadness, color: '#f43f5e' },
    { name: 'Anger', value: data.emotions.anger, color: '#f59e0b' },
    { name: 'Fear', value: data.emotions.fear, color: '#8b5cf6' },
  ].filter(item => item.value > 0);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Emotional Profile</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Signals & Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Language Cues (Not a Diagnosis)</h3>
            <div className="flex flex-wrap gap-2">
              {data.psychological_signals.map((signal, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold border border-indigo-100 capitalize"
                >
                  {signal}
                </span>
              ))}
              {data.psychological_signals.length === 0 && (
                <span className="text-slate-400 text-sm">No specific signals detected</span>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">AI Reflection</h3>
            <p className="text-slate-700 leading-relaxed">{data.summary}</p>
          </div>
        </div>
      </div>

      {/* Risk Alert */}
      {data.risk_level === 'high' && (
        <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 flex items-start gap-4 text-rose-800">
          <div className="p-2 bg-rose-100 rounded-xl text-rose-600">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h4 className="font-bold text-lg">A difficult moment may deserve extra support</h4>
            <p className="text-sm opacity-90 mb-3">This automated text signal is not a clinical assessment and may be wrong. If you feel unsafe or may be in immediate danger, contact local emergency services or someone you trust.</p>
          </div>
        </div>
      )}

      <div className="flex justify-center">
        <button
          onClick={onSave}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-500 to-teal-400 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:scale-105 active:scale-95 transition-all"
        >
          <Save size={20} />
          Save to Journey
        </button>
      </div>
    </div>
  );
}
