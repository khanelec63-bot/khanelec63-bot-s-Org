import React, { useState } from 'react';
import { 
  Dumbbell, 
  Flame, 
  Plus, 
  Trash2, 
  Activity, 
  Heart, 
  Watch, 
  Zap, 
  CheckCircle2 
} from 'lucide-react';
import { ExerciseLog, ExerciseCategory, UserProfile } from '../types';

interface ExerciseLoggerProps {
  exercises: ExerciseLog[];
  userProfile: UserProfile;
  onAddExercise: (exercise: Omit<ExerciseLog, 'id'>) => void;
  onDeleteExercise: (id: string) => void;
}

export const ExerciseLogger: React.FC<ExerciseLoggerProps> = ({
  exercises,
  userProfile,
  onAddExercise,
  onDeleteExercise
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ExerciseCategory>('cardio');
  const [duration, setDuration] = useState('30');
  const [intensity, setIntensity] = useState<'low' | 'moderate' | 'high' | 'peak'>('moderate');
  const [customCalories, setCustomCalories] = useState('');

  // Estimate calories based on duration, weight (~82kg), intensity
  const calculateEstimatedCalories = (mins: number, int: string, cat: ExerciseCategory) => {
    const weight = userProfile.currentWeightKg || 80;
    let met = 5; // Metabolic Equivalent
    if (cat === 'cardio' || cat === 'hiit') met = int === 'peak' ? 12 : int === 'high' ? 9.5 : 7;
    else if (cat === 'strength') met = int === 'high' ? 6.5 : 5;
    else if (cat === 'walking') met = 3.8;
    else if (cat === 'flexibility') met = 2.8;

    return Math.round((met * 3.5 * weight) / 200 * mins);
  };

  const estimatedBurn = calculateEstimatedCalories(Number(duration || 0), intensity, category);

  const presets = [
    { name: 'Outdoor Running (Pace 5:30/km)', cat: 'cardio' as ExerciseCategory, dur: 30, int: 'high' as const },
    { name: 'Upper Body Strength & Free Weights', cat: 'strength' as ExerciseCategory, dur: 45, int: 'moderate' as const },
    { name: 'HIIT Tabata Intervals', cat: 'hiit' as ExerciseCategory, dur: 20, int: 'peak' as const },
    { name: 'Brisk Evening Walk', cat: 'walking' as ExerciseCategory, dur: 40, int: 'low' as const },
    { name: 'Stationary Cycling / Peloton', cat: 'cardio' as ExerciseCategory, dur: 35, int: 'high' as const },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !duration) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const finalBurn = customCalories ? Number(customCalories) : estimatedBurn;

    onAddExercise({
      name,
      category,
      durationMinutes: Number(duration),
      caloriesBurned: finalBurn,
      intensity,
      time: timeStr,
      source: 'manual',
      heartRateAvg: intensity === 'peak' ? 168 : intensity === 'high' ? 152 : 130
    });

    setName('');
    setCustomCalories('');
  };

  return (
    <div className="space-y-8">
      {/* Top Grid: Presets & Custom Logging */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Quick One-Tap Workouts */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-600">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">One-Tap Quick Workouts</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium">Calculates calorie expenditure based on your weight ({userProfile.currentWeightKg} kg) and duration.</p>

          <div className="space-y-2.5">
            {presets.map((p, idx) => {
              const burn = calculateEstimatedCalories(p.dur, p.int, p.cat);
              return (
                <div
                  key={idx}
                  onClick={() => {
                    const now = new Date();
                    onAddExercise({
                      name: p.name,
                      category: p.cat,
                      durationMinutes: p.dur,
                      caloriesBurned: burn,
                      intensity: p.int,
                      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      source: 'manual',
                      heartRateAvg: p.int === 'peak' ? 165 : p.int === 'high' ? 150 : 125
                    });
                  }}
                  className="p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-2xl flex items-center justify-between cursor-pointer transition-all shadow-2xs"
                >
                  <div>
                    <span className="text-sm font-bold text-slate-900">{p.name}</span>
                    <span className="text-xs text-slate-500 font-medium block mt-0.5">
                      {p.dur} mins • <span className="uppercase font-bold text-[10px] text-emerald-700">{p.cat}</span> ({p.int} intensity)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-black text-emerald-600 text-sm">+{burn} kcal</span>
                    <div className="p-2 rounded-xl bg-emerald-500 text-white shadow-sm">
                      <Plus className="w-4 h-4 stroke-[3]" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Workout Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-600">
                <Dumbbell className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Log Custom Activity</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Workout / Activity Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Incline Treadmill Walk or Boxing Session"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ExerciseCategory)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  >
                    <option value="cardio">Cardio</option>
                    <option value="strength">Strength Training</option>
                    <option value="hiit">HIIT Intervals</option>
                    <option value="walking">Walking</option>
                    <option value="sports">Sports</option>
                    <option value="flexibility">Flexibility / Yoga</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Duration (minutes)</label>
                  <input
                    type="number"
                    required
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Intensity Level</label>
                  <select
                    value={intensity}
                    onChange={(e) => setIntensity(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  >
                    <option value="low">Low (Zone 1-2)</option>
                    <option value="moderate">Moderate (Zone 3)</option>
                    <option value="high">High (Zone 4)</option>
                    <option value="peak">Peak / Max (Zone 5)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Calories Burned (optional override)</label>
                  <input
                    type="number"
                    placeholder={`Est: ~${estimatedBurn} kcal`}
                    value={customCalories}
                    onChange={(e) => setCustomCalories(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="text-xs text-slate-400">
              Estimated Burn: <span className="font-mono font-bold text-cyan-400">+{estimatedBurn} kcal</span>
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 text-xs"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Log Activity
            </button>
          </div>
        </form>

      </div>

      {/* Logged Workouts List */}
      <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Today's Logged Workouts</h2>
            <p className="text-xs text-slate-500">Total active calorie burn: <span className="text-emerald-600 font-mono font-black">+{exercises.reduce((s, e) => s + e.caloriesBurned, 0)} kcal</span></p>
          </div>
        </div>

        {exercises.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm font-medium">No exercises logged yet today. Choose a preset or custom workout above!</div>
        ) : (
          <div className="space-y-3">
            {exercises.map((ex) => (
              <div key={ex.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-200 transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0 text-emerald-600 font-bold">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{ex.name}</span>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                        {ex.category}
                      </span>
                      {ex.source !== 'manual' && (
                        <span className="text-[10px] bg-slate-100 text-slate-700 border border-slate-200 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Watch className="w-3 h-3 text-emerald-600" /> Synced: {ex.source}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      Time: {ex.time} • {ex.durationMinutes} mins • Avg HR: <span className="font-mono font-bold text-rose-600">{ex.heartRateAvg || 140} bpm</span> ({ex.intensity} intensity)
                    </p>
                    {ex.notes && <p className="text-[11px] text-slate-500 mt-1 italic">💡 {ex.notes}</p>}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200">
                  <div className="text-right">
                    <span className="text-xl font-black font-mono text-emerald-600">+{ex.caloriesBurned}</span>
                    <span className="text-xs text-slate-400 font-bold block uppercase">kcal burned</span>
                  </div>
                  <button
                    onClick={() => onDeleteExercise(ex.id)}
                    className="p-2 hover:bg-rose-100 text-slate-400 hover:text-rose-600 rounded-lg transition-all"
                    title="Delete workout"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
