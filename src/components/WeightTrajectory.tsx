import React, { useState } from 'react';
import { 
  TrendingDown, 
  Scale, 
  Target, 
  Plus, 
  Flame, 
  Award, 
  Calculator, 
  Calendar 
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import confetti from 'canvas-confetti';
import { WeightEntry, UserProfile } from '../types';

interface WeightTrajectoryProps {
  weightHistory: WeightEntry[];
  userProfile: UserProfile;
  onAddWeightEntry: (entry: Omit<WeightEntry, 'id'>) => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const WeightTrajectory: React.FC<WeightTrajectoryProps> = ({
  weightHistory,
  userProfile,
  onAddWeightEntry,
  onUpdateProfile
}) => {
  const [newWeight, setNewWeight] = useState('');
  const [newBodyFat, setNewBodyFat] = useState('');
  
  // Profile adjustments
  const [targetWeight, setTargetWeight] = useState(userProfile.targetWeightKg.toString());
  const [dailyCal, setDailyCal] = useState(userProfile.dailyCalorieTarget.toString());

  const handleLogWeight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeight) return;
    const val = Number(newWeight);
    const todayStr = new Date().toISOString().split('T')[0];

    // Check if new weight is lower than previous for celebration
    const latestWeight = weightHistory[weightHistory.length - 1]?.weightKg || 90;
    if (val < latestWeight) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    onAddWeightEntry({
      date: todayStr,
      weightKg: val,
      bodyFatPercentage: newBodyFat ? Number(newBodyFat) : undefined
    });

    setNewWeight('');
    setNewBodyFat('');
  };

  const handleUpdateGoals = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      targetWeightKg: Number(targetWeight),
      dailyCalorieTarget: Number(dailyCal)
    });
  };

  // Calculate BMR using Mifflin-St Jeor Equation
  const calcBMR = () => {
    const w = userProfile.currentWeightKg;
    const h = userProfile.heightCm;
    const a = userProfile.age;
    if (userProfile.gender === 'male') {
      return Math.round(10 * w + 6.25 * h - 5 * a + 5);
    }
    return Math.round(10 * w + 6.25 * h - 5 * a - 161);
  };

  const bmr = calcBMR();
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very_active: 1.725
  };
  const tdee = Math.round(bmr * activityMultipliers[userProfile.activityLevel]);

  // Format data for Recharts
  const chartData = weightHistory.map((w) => ({
    date: w.date.slice(5), // MM-DD
    Weight: w.weightKg,
    Target: userProfile.targetWeightKg
  }));

  const totalLost = (userProfile.startWeightKg - userProfile.currentWeightKg).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold text-slate-400 block">Total Weight Lost</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-black font-mono text-emerald-600">-{totalLost}</span>
              <span className="text-sm font-bold text-slate-500">kg</span>
            </div>
            <span className="text-[11px] font-medium text-slate-500 block mt-1">From {userProfile.startWeightKg} kg start</span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-600">
            <TrendingDown className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold text-slate-400 block">Current Weight</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-black font-mono text-slate-900">{userProfile.currentWeightKg}</span>
              <span className="text-sm font-bold text-slate-500">kg</span>
            </div>
            <span className="text-[11px] font-bold text-blue-600 block mt-1">Target: {userProfile.targetWeightKg} kg</span>
          </div>
          <div className="p-3 rounded-2xl bg-blue-100 text-blue-600">
            <Scale className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold text-slate-400 block">Estimated TDEE</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-black font-mono text-amber-600">{tdee}</span>
              <span className="text-sm font-bold text-slate-500">kcal/day</span>
            </div>
            <span className="text-[11px] font-medium text-slate-500 block mt-1">BMR: {bmr} kcal</span>
          </div>
          <div className="p-3 rounded-2xl bg-amber-100 text-amber-600">
            <Flame className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Trajectory Chart */}
      <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-600" /> Weight Loss Trajectory & Goal Line
            </h2>
            <p className="text-xs font-medium text-slate-500">Tracking progress toward your {userProfile.targetWeightKg} kg milestone</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-emerald-600">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span> Current Weight (kg)
            </span>
            <span className="flex items-center gap-1.5 text-blue-600">
              <span className="w-3 h-1 bg-blue-500 border border-dashed"></span> Target Milestone
            </span>
          </div>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
              <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
              <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line type="monotone" dataKey="Weight" stroke="#10b981" strokeWidth={3} dot={{ r: 5, fill: '#10b981' }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="Target" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forms Grid: Log Weight & Metabolic TDEE Adjuster */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Log Today's Weight */}
        <form onSubmit={handleLogWeight} className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600">
                <Plus className="w-5 h-5" />
              </div>
              Log Today's Weigh-in
            </h3>
            <p className="text-xs font-medium text-slate-500 mb-4">Weigh yourself first thing in the morning after using the restroom for consistency.</p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  placeholder="e.g. 82.2"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 font-mono font-bold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Body Fat % (Optional)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 20.8"
                  value={newBodyFat}
                  onChange={(e) => setNewBodyFat(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 font-mono font-bold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-full shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Award className="w-4 h-4" /> Save Weigh-in
          </button>
        </form>

        {/* Update Calorie / Weight Target */}
        <form onSubmit={handleUpdateGoals} className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-100 text-blue-600">
                <Calculator className="w-5 h-5" />
              </div>
              Customize Metabolic Target
            </h3>
            <p className="text-xs font-medium text-slate-500 mb-4">Adjust your daily calorie ceiling and goal milestone weight.</p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Daily Calorie Target (kcal)</label>
                <input
                  type="number"
                  required
                  value={dailyCal}
                  onChange={(e) => setDailyCal(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 font-mono font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={targetWeight}
                  onChange={(e) => setTargetWeight(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 font-mono font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            Update Goals & Calorie Deficit
          </button>
        </form>

      </div>
    </div>
  );
};
