import React from 'react';
import { Activity, Flame, Watch, Plus, Sparkles, User, RefreshCw } from 'lucide-react';
import { UserProfile, WearableMetrics } from '../types';

interface HeaderProps {
  userProfile: UserProfile;
  wearableMetrics: WearableMetrics;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAiCoach: () => void;
  onQuickLogMeal: () => void;
  onQuickLogExercise: () => void;
  isSyncing: boolean;
  onTriggerSync: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  userProfile,
  wearableMetrics,
  activeTab,
  setActiveTab,
  onOpenAiCoach,
  onQuickLogMeal,
  onQuickLogExercise,
  isSyncing,
  onTriggerSync,
}) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'meals', label: 'Meal Tracker & AI Scanner' },
    { id: 'exercise', label: 'Exercise & Burn' },
    { id: 'wearables', label: 'Wearable Sync Center' },
    { id: 'weight', label: 'Weight & Metabolic Goals' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-sm font-bold">
              <Activity className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight text-slate-900">
                  PulseFit AI
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wider font-bold">
                  Live Sync
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block font-medium">Metabolic Weight Loss & Biometrics</p>
            </div>
          </div>

          {/* Live Wearable Status Pill */}
          <div className="hidden md:flex items-center gap-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-full transition-all cursor-pointer" onClick={() => setActiveTab('wearables')}>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <Watch className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold text-slate-800">Apple Watch & Whoop</span>
            </div>
            <div className="h-3 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-rose-600 font-bold">
              <Flame className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              <span>{wearableMetrics.activeCaloriesToday} kcal active</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onTriggerSync();
              }}
              className={`p-1 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-900 transition-all ${isSyncing ? 'animate-spin text-emerald-600' : ''}`}
              title="Force Sync Wearables"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onQuickLogMeal}
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-3.5 py-1.5 rounded-full text-xs transition-all shadow-sm active:scale-95"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              <span className="hidden sm:inline">Log Meal</span>
            </button>

            <button
              onClick={onQuickLogExercise}
              className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold px-3.5 py-1.5 rounded-full text-xs transition-all shadow-sm active:scale-95"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Log Workout</span>
            </button>

            <button
              onClick={onOpenAiCoach}
              className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold px-3.5 py-1.5 rounded-full text-xs transition-all shadow-sm active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>AI Coach</span>
            </button>

            <div className="ml-2 pl-2 border-l border-slate-200 hidden sm:flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center text-slate-700 font-bold">
                <User className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'border-emerald-500 text-emerald-700 bg-emerald-50/60'
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300 font-medium'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
