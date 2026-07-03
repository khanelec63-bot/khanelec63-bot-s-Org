import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  RefreshCw, 
  Zap, 
  Heart, 
  Utensils, 
  Flame, 
  Lightbulb, 
  MessageSquare 
} from 'lucide-react';
import { UserProfile, MealLog, ExerciseLog, WearableMetrics, AIHealthInsight } from '../types';

interface AICoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  meals: MealLog[];
  exercises: ExerciseLog[];
  wearableMetrics: WearableMetrics;
  insights: AIHealthInsight[];
}

export const AICoachModal: React.FC<AICoachModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  meals,
  exercises,
  wearableMetrics,
  insights
}) => {
  const [question, setQuestion] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [coachAnswer, setCoachAnswer] = useState<{ title: string; advice: string; recommendedAction: string; category: string } | null>(null);

  if (!isOpen) return null;

  const handleAskCoach = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setIsGenerating(true);

    try {
      const response = await fetch('/api/ai/health-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile,
          meals,
          exercises,
          wearableMetrics,
          userQuestion: question
        })
      });
      const data = await response.json();
      if (data.success && data.data) {
        setCoachAnswer(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-900/60 via-slate-900 to-indigo-900/60 p-6 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                PulseFit AI Health Coach
              </h2>
              <p className="text-xs text-slate-300">Powered by Gemini 3.5 Flash • Real-time Biometrics Synthesis</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Interactive Question Box */}
          <div className="bg-slate-950/80 border border-violet-500/30 rounded-2xl p-5 space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-amber-300" /> Ask Your Metabolic AI Coach Anything
            </label>
            <p className="text-xs text-slate-400">
              Ask about plateau breakers, workout recovery, meal choices for your remaining calories, or hormonal balance.
            </p>
            
            <form onSubmit={handleAskCoach} className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. Why am I retaining water after heavy leg day? or Suggest a 400 kcal dinner high in protein..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                disabled={isGenerating || !question.trim()}
                className="px-5 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg flex items-center gap-2 shrink-0 text-xs sm:text-sm"
              >
                {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                Ask AI
              </button>
            </form>

            {/* Answer Display */}
            {coachAnswer && (
              <div className="mt-4 pt-4 border-t border-slate-800 space-y-3 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-amber-300">{coachAnswer.title}</h4>
                  <span className="text-[10px] uppercase font-mono bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded">
                    {coachAnswer.category}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{coachAnswer.advice}</p>
                
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold text-emerald-300 block">Immediate Recommended Action:</span>
                    <p className="text-xs text-slate-200 mt-0.5">{coachAnswer.recommendedAction}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Preset Insights Feed */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" /> Automated Daily Biometric Insights
            </h3>

            <div className="space-y-3">
              {insights.map((ins) => (
                <div key={ins.id} className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-2.5 hover:border-slate-700 transition-all">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] uppercase font-semibold px-2.5 py-0.5 rounded-full ${
                      ins.priority === 'high' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                      ins.priority === 'medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                    }`}>
                      Priority: {ins.priority} • {ins.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{ins.timestamp}</span>
                  </div>

                  <h4 className="text-base font-bold text-white">{ins.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{ins.summary}</p>

                  <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-800">
                    <span className="text-[11px] font-semibold text-emerald-400 block mb-0.5">Action Plan:</span>
                    <p className="text-xs text-slate-200">{ins.actionItem}</p>
                  </div>

                  {ins.scienceNote && (
                    <p className="text-[10px] text-slate-500 italic">🔬 Scientific Rationale: {ins.scienceNote}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all"
          >
            Close Coach
          </button>
        </div>
      </div>
    </div>
  );
};
