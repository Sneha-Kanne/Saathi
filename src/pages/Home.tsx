import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Loader2, CheckCircle2 } from 'lucide-react';
import { analyzeMood } from '../services/geminiService';
import { AnalysisData, HistoryEntry } from '../lib/types';
import AnalysisResult from '../components/AnalysisResult';
import { loadHistory, saveHistory } from '../lib/storage';

export default function Home() {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await analyzeMood(text);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Analysis is temporarily unavailable. Please try again later.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSave = () => {
    if (!result) return;
    
    const history: HistoryEntry[] = loadHistory();
    const newEntry: HistoryEntry = {
      ...result,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      content: text
    };
    
    if (!saveHistory([newEntry, ...history])) { setError('Unable to save this entry. Browser storage may be full or unavailable.'); return; }
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    
    // Clear current state after save
    setResult(null);
    setText('');
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-4 pt-8"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          Understand Your Mind, <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-500">
            In Your Language.
          </span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Supports English, Hindi, Telugu, and mixed expressions. Your journey to emotional clarity starts here.
        </p>
      </motion.section>

      {/* Input Section */}
      <section className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-xl shadow-indigo-50 border border-slate-100">
          <textarea
            maxLength={4000}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="How are you feeling today? (You can write in any language)..."
            className="w-full min-h-[150px] p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500/20 text-lg resize-none placeholder:text-slate-300 transition-all"
          />
          <p className="mt-2 text-xs text-slate-400">Saathi offers reflective, AI-generated feedback, not a diagnosis or professional care. Avoid entering identifying or highly sensitive information. Saved journal entries stay in this browser.</p>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !text.trim()}
              className={cn(
                "flex items-center gap-2 px-8 py-3 rounded-2xl font-bold text-white transition-all shadow-lg",
                isAnalyzing || !text.trim()
                  ? "bg-slate-300 cursor-not-allowed shadow-none"
                  : "bg-gradient-to-r from-indigo-500 to-teal-400 hover:scale-105 active:scale-95 shadow-indigo-200"
              )}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Analyze Mood
                </>
              )}
            </button>
          </div>
        </div>

        {/* Loading State Animation */}
        {isAnalyzing && (
          <div className="flex flex-col items-center gap-4 py-12">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center animate-pulse">
              <div className="w-8 h-8 bg-indigo-500 rounded-full opacity-50" />
            </div>
            <p className="text-slate-400 font-medium italic">Listening to your heart...</p>
          </div>
        )}

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-center font-medium">
            {error}
          </div>
        )}

        {result && (
          <AnalysisResult data={result} onSave={handleSave} />
        )}
      </section>

      {/* Toast Notification */}
      {showSuccess && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-8">
          <CheckCircle2 size={20} />
          <span className="font-bold">Entry saved to your journey!</span>
        </div>
      )}
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
