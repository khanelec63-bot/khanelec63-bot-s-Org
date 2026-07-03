import React from 'react';
import { 
  Flame, 
  Utensils, 
  Dumbbell, 
  Heart, 
  Footprints, 
  Moon, 
  Zap, 
  Sparkles, 
  Plus, 
  TrendingDown, 
  Droplets,
  ArrowRight
} from 'lucide-react';
import { 
  UserProfile, 
  MealLog, 
  ExerciseLog, 
  WearableMetrics, 
  AIHealthInsight 
} from '../types';

interface DashboardOverviewProps {
  userProfile: UserProfile;
  meals: MealLog[];
  exercises: ExerciseLog[];
  wearableMetrics: WearableMetrics;
  insights: AIHealthInsight[];
  waterConsumedMl: number;
  onAddWater: (amountMl: number) => void;
  onNavigateTab: (tab: string) => void;
  onOpenAiCoach: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  userProfile,
  meals,
  exercises,
  wearableMetrics,
  insights,
  waterConsumedMl,
  onAddWater,
  onNavigateTab,
  onOpenAiCoach
}) => {
  // Calculations
  const totalFoodCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalExerciseBurned = exercises.reduce((sum, e) => sum + e.caloriesBurned, 0);
  const totalActiveBurn = Math.max(totalExerciseBurned, wearableMetrics.activeCaloriesToday);
  
  const netCalories = totalFoodCalories - totalActiveBurn;
  const remainingBudget = userProfile.dailyCalorieTarget - netCalories;

  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);

  const proteinPct = Math.min(100, Math.round((totalProtein / userProfile.dailyProteinTarget) * 100));
  const carbsPct = Math.min(100, Math.round((totalCarbs / userProfile.dailyCarbTarget) * 100));
  const fatPct = Math.min(100, Math.round((totalFat / userProfile.dailyFatTarget) * 100));

  const stepsPct = Math.min(100, Math.round((wearableMetrics.stepsToday / wearableMetrics.stepGoal) * 100));
  const waterPct = Math.min(100, Math.round((waterConsumedMl / userProfile.dailyWaterMl) * 100));

  const topInsight = insights.find(i => i.priority === 'high') || insights[0];

  return (
    <div className="space-y-6">
      {/* Welcome Banner & AI Quick Summary */}
      <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-emerald-50 rounded-full blur-3xl pointer-events-none opacity-60"></div>
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-blue-50 rounded-full blur-3xl pointer-events-none opacity-60"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Target Date: {userProfile.targetDate}
              </span>
              <span className="text-xs text-slate-500 font-semibold">
                Goal: Lose {(userProfile.startWeightKg - userProfile.targetWeightKg).toFixed(1)} kg
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Welcome back, {userProfile.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Your wearable sync reports an <span className="text-emerald-600 font-bold">{wearableMetrics.recoveryScore}% recovery score</span> today. Your metabolic deficit is right on schedule.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigateTab('meals')}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-full transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              Scan & Log Meal
            </button>
            <button
              onClick={onOpenAiCoach}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-full transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Ask AI Coach
            </button>
          </div>
        </div>
      </div>

      {/* Top Grid: Calorie Budget & Live Wearable biometrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Calorie Budget Card (Takes 2 columns on desktop) */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-50"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-600">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Daily Calorie Balance</h2>
                  <p className="text-xs text-slate-500">Target Deficit for 0.7 kg / week loss</p>
                </div>
              </div>
              <span className="text-xs font-bold bg-slate-100 px-3.5 py-1.5 rounded-full text-slate-700 border border-slate-200">
                Target: {userProfile.dailyCalorieTarget} kcal
              </span>
            </div>

            {/* Calorie Equation Display */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-100 mb-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Food Consumed</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-slate-900 font-mono">{totalFoodCalories}</span>
                  <span className="text-xs text-slate-500 font-bold">kcal</span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">{meals.length} meals logged</p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Active Burn</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-emerald-600 font-mono">-{totalActiveBurn}</span>
                  <span className="text-xs text-slate-500 font-bold">kcal</span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">Watch + Exercise</p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Net Intake</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-slate-900 font-mono">{netCalories}</span>
                  <span className="text-xs text-slate-500 font-bold">kcal</span>
                </div>
                <p className="text-[10px] text-emerald-600 font-medium mt-0.5">Deficit Active</p>
              </div>

              <div className="bg-emerald-100/60 p-3 -my-1 -mr-1 rounded-xl border border-emerald-200 flex flex-col justify-center">
                <p className="text-xs text-emerald-800 font-bold uppercase tracking-wider">Remaining</p>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-2xl font-black text-emerald-600 font-mono">{remainingBudget}</span>
                  <span className="text-xs text-emerald-700 font-bold">kcal</span>
                </div>
              </div>
            </div>

            {/* Macronutrient Progress Bars */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Macronutrient Targets</h3>
              
              <div className="space-y-3">
                {/* Protein */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-bold text-slate-700">Protein (Satiety & Muscle Retention)</span>
                    <span className="font-mono text-emerald-600 font-bold">{totalProtein}g / {userProfile.dailyProteinTarget}g ({proteinPct}%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${proteinPct}%` }}></div>
                  </div>
                </div>

                {/* Carbs */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-bold text-slate-700">Complex Carbs (Energy & Glycogen)</span>
                    <span className="font-mono text-amber-600 font-bold">{totalCarbs}g / {userProfile.dailyCarbTarget}g ({carbsPct}%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: `${carbsPct}%` }}></div>
                  </div>
                </div>

                {/* Fat */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-bold text-slate-700">Healthy Fats (Hormonal Balance)</span>
                    <span className="font-mono text-blue-600 font-bold">{totalFat}g / {userProfile.dailyFatTarget}g ({fatPct}%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${fatPct}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Wearable Biometrics Card */}
        <div className="bg-[#E2F1ED] rounded-[2rem] p-6 sm:p-8 border border-emerald-100 shadow-sm flex flex-col justify-between text-emerald-950">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-white shadow-sm text-emerald-600">
                  <Heart className="w-5 h-5 text-rose-500 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-emerald-900">Live Wearables</h3>
                  <p className="text-xs text-emerald-700 font-medium">Continuous Biometric Feed</p>
                </div>
              </div>
              <button 
                onClick={() => onNavigateTab('wearables')}
                className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
              >
                Sync Center <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Live BPM Badge */}
            <div className="bg-white/80 border border-emerald-200/60 rounded-2xl p-4 flex items-center justify-between mb-4 shadow-sm">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-700 block mb-0.5">Heart Rate (Live Stream)</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-black text-emerald-900 font-mono tracking-tight">{wearableMetrics.currentHeartRate}</span>
                  <span className="text-xs font-bold text-emerald-700">BPM</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 border border-rose-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
                  Resting Zone
                </span>
                <span className="text-[10px] font-bold text-emerald-600 mt-1">HRV: {wearableMetrics.hrv} ms</span>
              </div>
            </div>

            {/* Steps & Sleep */}
            <div className="space-y-3">
              {/* Steps */}
              <div className="bg-white/70 p-3.5 rounded-2xl border border-emerald-200/60 shadow-sm">
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2 text-xs text-emerald-900 font-bold">
                    <Footprints className="w-4 h-4 text-emerald-600" />
                    <span>Daily Steps</span>
                  </div>
                  <span className="text-xs font-mono font-black text-emerald-900">{wearableMetrics.stepsToday.toLocaleString()} / {wearableMetrics.stepGoal.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-emerald-200/60 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${stepsPct}%` }}></div>
                </div>
              </div>

              {/* Recovery & Sleep */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/70 p-3.5 rounded-2xl border border-emerald-200/60 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black font-mono text-sm shrink-0 shadow-sm">
                    {wearableMetrics.recoveryScore}%
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-emerald-700 font-bold block">Recovery</span>
                    <span className="text-xs font-bold text-emerald-950">Primed for Burn</span>
                  </div>
                </div>

                <div className="bg-white/70 p-3.5 rounded-2xl border border-emerald-200/60 shadow-sm flex items-center gap-2.5">
                  <Moon className="w-5 h-5 text-indigo-600 shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-emerald-700 font-bold block">Last Sleep</span>
                    <span className="text-xs font-bold text-emerald-950 font-mono">{wearableMetrics.sleepHoursLastNight}h ({wearableMetrics.sleepQualityScore}%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-200/60 text-center">
            <span className="text-[10px] font-bold uppercase text-emerald-700">Syncing live with Apple HealthKit & Whoop API</span>
          </div>
        </div>
      </div>

      {/* Middle Grid: Top AI Health Insight & Water Intake */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* AI Health Insight Spotlight (2 cols) */}
        {topInsight && (
          <div className="lg:col-span-2 bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-50 rounded-full blur-2xl pointer-events-none"></div>
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                    <Zap className="w-5 h-5 text-amber-300" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">AI Metabolic Spotlight</span>
                </div>
                <span className="text-xs font-mono font-bold text-slate-400">{topInsight.timestamp}</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2">{topInsight.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{topInsight.summary}</p>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-2">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-indigo-900 block">Recommended Action Item:</span>
                    <p className="text-xs font-medium text-slate-700 mt-0.5">{topInsight.actionItem}</p>
                  </div>
                </div>
              </div>
              {topInsight.scienceNote && (
                <p className="text-[11px] text-slate-500 italic">💡 Science note: {topInsight.scienceNote}</p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={onOpenAiCoach}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 transition-all"
              >
                Open Full AI Health Coach Center <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Interactive Hydration Tracker */}
        <div className="bg-blue-50 rounded-[2rem] p-6 sm:p-8 border border-blue-100 shadow-sm flex flex-col justify-between text-blue-950">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-white shadow-sm text-blue-600">
                  <Droplets className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-blue-900">Daily Hydration</h3>
                  <p className="text-xs text-blue-700 font-medium">Accelerates Fat Oxidation</p>
                </div>
              </div>
              <span className="text-xs font-mono font-black text-blue-600">{waterConsumedMl} / {userProfile.dailyWaterMl} ml</span>
            </div>

            <div className="w-full h-3 bg-blue-200/60 rounded-full overflow-hidden mb-5">
              <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${waterPct}%` }}></div>
            </div>

            <p className="text-xs font-medium text-blue-900 mb-4 text-center">
              {waterConsumedMl >= userProfile.dailyWaterMl 
                ? "🎉 Daily hydration target reached! Great for joint lubrication." 
                : `${userProfile.dailyWaterMl - waterConsumedMl} ml left to reach optimal metabolic clearance.`}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => onAddWater(250)}
                className="py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white shadow-sm rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" /> +250 ml Glass
              </button>
              <button
                onClick={() => onAddWater(500)}
                className="py-2.5 px-3 bg-white hover:bg-blue-100 text-blue-900 border border-blue-200 shadow-sm rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" /> +500 ml Bottle
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-blue-200/60 text-center">
            <span className="text-[10px] font-bold text-blue-700 uppercase">Hydration boosts resting metabolic rate by up to 5%</span>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Logged Meals & Today's Exercises */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Logged Meals Today */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-orange-100 text-orange-600">
                <Utensils className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Today's Logged Meals</h3>
            </div>
            <button
              onClick={() => onNavigateTab('meals')}
              className="text-xs text-slate-900 bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 rounded-full font-bold flex items-center gap-1 transition-all"
            >
              View All & Scan <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {meals.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm font-medium">No meals logged yet today.</div>
          ) : (
            <div className="space-y-3">
              {meals.map((meal) => (
                <div key={meal.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between hover:border-slate-200 transition-all">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{meal.name}</span>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-orange-100 text-orange-700">
                        {meal.mealType}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {meal.time} • <span className="text-emerald-700 font-bold">{meal.protein}g P</span> / <span className="text-amber-700 font-bold">{meal.carbs}g C</span> / <span className="text-blue-700 font-bold">{meal.fat}g F</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black font-mono text-slate-900 block">{meal.calories}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">kcal</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Logged Exercises Today */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-600">
                <Dumbbell className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Exercise & Active Burn</h3>
            </div>
            <button
              onClick={() => onNavigateTab('exercise')}
              className="text-xs text-slate-900 bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 rounded-full font-bold flex items-center gap-1 transition-all"
            >
              Log Workout <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {exercises.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm font-medium">No exercises logged yet today.</div>
          ) : (
            <div className="space-y-3">
              {exercises.map((ex) => (
                <div key={ex.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between hover:border-slate-200 transition-all">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{ex.name}</span>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700">
                        {ex.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {ex.time} • {ex.durationMinutes} mins • {ex.source === 'manual' ? 'Manual entry' : `Via ${ex.source}`}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black font-mono text-emerald-600 block">+{ex.caloriesBurned}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">kcal burned</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
