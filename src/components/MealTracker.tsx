import React, { useState } from 'react';
import { 
  Utensils, 
  Camera, 
  Sparkles, 
  Plus, 
  Trash2, 
  Flame, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Lightbulb, 
  Search, 
  ArrowRight,
  Upload
} from 'lucide-react';
import { MealLog, MealItem, FoodAnalysisResult, MealType } from '../types';
import { quickFoodSuggestions } from '../data/mockData';

interface MealTrackerProps {
  meals: MealLog[];
  onAddMeal: (meal: Omit<MealLog, 'id'>) => void;
  onDeleteMeal: (id: string) => void;
}

export const MealTracker: React.FC<MealTrackerProps> = ({
  meals,
  onAddMeal,
  onDeleteMeal
}) => {
  const [activeTab, setActiveTab] = useState<'scan' | 'manual' | 'swap'>('scan');
  
  // AI Scanner State
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<FoodAnalysisResult | null>(null);
  const [selectedMealType, setSelectedMealType] = useState<MealType>('lunch');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Manual Form State
  const [manualName, setManualName] = useState('');
  const [manualCal, setManualCal] = useState('');
  const [manualProtein, setManualProtein] = useState('');
  const [manualCarbs, setManualCarbs] = useState('');
  const [manualFat, setManualFat] = useState('');

  // AI Recipe Swap State
  const [cravingInput, setCravingInput] = useState('');
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapResult, setSwapResult] = useState<any | null>(null);

  // Handle Photo File Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger Gemini AI Analysis
  const handleAnalyzeFood = async () => {
    if (!inputText.trim() && !selectedImage) {
      setErrorMsg("Please type a food description or upload a photo of your meal.");
      return;
    }
    setErrorMsg(null);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const response = await fetch('/api/ai/analyze-food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          textDescription: inputText,
          imageBase64: selectedImage
        })
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        setAnalysisResult(resData.data);
      } else {
        throw new Error(resData.error || "Analysis failed");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to analyze meal. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Log Analyzed Meal
  const handleLogAnalyzedMeal = () => {
    if (!analysisResult) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    onAddMeal({
      name: analysisResult.foodName,
      mealType: selectedMealType,
      time: timeStr,
      calories: analysisResult.totalCalories,
      protein: analysisResult.protein,
      carbs: analysisResult.carbs,
      fat: analysisResult.fat,
      fiber: analysisResult.fiber || 5,
      items: analysisResult.items,
      photoUrl: selectedImage || undefined,
      aiAnalyzed: true,
      healthRating: analysisResult.healthRating,
      notes: analysisResult.metabolicImpact
    });

    // Reset scanner
    setInputText('');
    setSelectedImage(null);
    setAnalysisResult(null);
  };

  // Log Manual Meal
  const handleLogManualMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualCal) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    onAddMeal({
      name: manualName,
      mealType: selectedMealType,
      time: timeStr,
      calories: Number(manualCal),
      protein: Number(manualProtein || 0),
      carbs: Number(manualCarbs || 0),
      fat: Number(manualFat || 0),
      fiber: 4,
      aiAnalyzed: false,
      healthRating: 'good'
    });

    setManualName('');
    setManualCal('');
    setManualProtein('');
    setManualCarbs('');
    setManualFat('');
  };

  // Trigger AI Recipe Swap
  const handleTriggerSwap = async () => {
    if (!cravingInput.trim()) return;
    setIsSwapping(true);
    setSwapResult(null);

    try {
      const response = await fetch('/api/ai/recipe-swap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ craving: cravingInput })
      });
      const data = await response.json();
      if (data.success) {
        setSwapResult(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSwapping(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Controls Box: AI Scanner vs Manual vs Recipe Swap */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        {/* Sub Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 p-2 gap-2">
          <button
            onClick={() => setActiveTab('scan')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'scan'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            AI Calorie & Photo Scanner
          </button>

          <button
            onClick={() => setActiveTab('manual')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'manual'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Plus className="w-4 h-4" />
            Manual & Presets
          </button>

          <button
            onClick={() => setActiveTab('swap')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'swap'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Lightbulb className="w-4 h-4 text-amber-300" />
            AI Craving Recipe Swap
          </button>
        </div>

        {/* Tab 1: AI Scanner */}
        {activeTab === 'scan' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Input Area */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                    Step 1: Describe Your Meal or Ingredients
                  </label>
                  <textarea
                    rows={3}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="e.g., 2 slices sourdough toast with mashed avocado, 2 poached eggs, and a cappuccino with oat milk..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                    Optional: Upload Food Photo
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex-1 border-2 border-dashed border-slate-800 hover:border-emerald-500/50 bg-slate-950/60 rounded-xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2">
                      <Upload className="w-6 h-6 text-emerald-400" />
                      <span className="text-xs font-medium text-slate-300">Click to upload food photo</span>
                      <span className="text-[10px] text-slate-500">Supports JPG, PNG</span>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>

                    {selectedImage && (
                      <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-700 shrink-0">
                        <img src={selectedImage} alt="Uploaded meal preview" className="w-full h-full object-cover" />
                        <button
                          onClick={() => setSelectedImage(null)}
                          className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full text-[10px]"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Meal Time</label>
                    <select
                      value={selectedMealType}
                      onChange={(e) => setSelectedMealType(e.target.value as MealType)}
                      className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                      <option value="snack">Snack</option>
                    </select>
                  </div>

                  <button
                    onClick={handleAnalyzeFood}
                    disabled={isAnalyzing}
                    className="flex-1 py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all mt-5"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Measuring Calories & Macros...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-slate-950" />
                        Analyze with Gemini AI
                      </>
                    )}
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {errorMsg}
                  </div>
                )}
              </div>

              {/* Result Card Area */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between">
                {!analysisResult ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-400 text-sm">Waiting for Meal Input</p>
                      <p className="text-xs text-slate-600 mt-1 max-w-xs">Type what you ate or upload a picture. Gemini will calculate exact macros, identify items, and give metabolic advice.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                          AI Verified Analysis
                        </span>
                        <span className="text-xs text-slate-400 capitalize">Rating: {analysisResult.healthRating.replace('_', ' ')}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white mt-2">{analysisResult.foodName}</h3>
                    </div>

                    {/* Macro Badges */}
                    <div className="grid grid-cols-4 gap-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 block">Calories</span>
                        <span className="text-lg font-black text-amber-400 font-mono">{analysisResult.totalCalories}</span>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 block">Protein</span>
                        <span className="text-lg font-black text-emerald-400 font-mono">{analysisResult.protein}g</span>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 block">Carbs</span>
                        <span className="text-lg font-black text-amber-300 font-mono">{analysisResult.carbs}g</span>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 block">Fat</span>
                        <span className="text-lg font-black text-cyan-400 font-mono">{analysisResult.fat}g</span>
                      </div>
                    </div>

                    {/* Item Breakdown */}
                    <div>
                      <span className="text-xs font-semibold text-slate-300 block mb-2">Identified Portion Breakdown:</span>
                      <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                        {analysisResult.items?.map((it, idx) => (
                          <div key={idx} className="flex justify-between text-xs py-1 px-2.5 rounded-lg bg-slate-900/60 text-slate-300">
                            <span>{it.name} <span className="text-slate-500">({it.portion})</span></span>
                            <span className="font-mono text-amber-400">{it.calories} kcal</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metabolic Advice */}
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                      <p className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" /> Smart Metabolic Tip:
                      </p>
                      <p className="text-xs text-slate-200">{analysisResult.smartSuggestion}</p>
                    </div>

                    <button
                      onClick={handleLogAnalyzedMeal}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      Add to {selectedMealType.toUpperCase()} Log
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Manual Entry & Presets */}
        {activeTab === 'manual' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Quick Presets */}
              <div>
                <h3 className="text-sm font-bold text-white mb-3">Instant One-Tap Presets</h3>
                <div className="space-y-2">
                  {quickFoodSuggestions.map((q, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        const now = new Date();
                        onAddMeal({
                          name: q.name,
                          mealType: selectedMealType,
                          time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                          calories: q.calories,
                          protein: q.protein,
                          carbs: q.carbs,
                          fat: q.fat,
                          fiber: 5,
                          aiAnalyzed: false
                        });
                      }}
                      className="p-3 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center justify-between cursor-pointer transition-all"
                    >
                      <div>
                        <span className="text-sm font-medium text-slate-200">{q.name}</span>
                        <span className="text-xs text-slate-400 block mt-0.5">
                          {q.protein}g P • {q.carbs}g C • {q.fat}g F
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-amber-400 text-sm">{q.calories} kcal</span>
                        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                          <Plus className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Manual Form */}
              <form onSubmit={handleLogManualMeal} className="bg-slate-950/80 p-5 rounded-xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white">Custom Macro Entry</h3>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Food Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Homemade Protein Smoothie"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Meal Time</label>
                    <select
                      value={selectedMealType}
                      onChange={(e) => setSelectedMealType(e.target.value as MealType)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                    >
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                      <option value="snack">Snack</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Total Calories (kcal)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 350"
                      value={manualCal}
                      onChange={(e) => setManualCal(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Protein (g)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={manualProtein}
                      onChange={(e) => setManualProtein(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Carbs (g)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={manualCarbs}
                      onChange={(e) => setManualCarbs(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Fat (g)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={manualFat}
                      onChange={(e) => setManualFat(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
                >
                  <Plus className="w-4 h-4 stroke-[3]" /> Log Manual Entry
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab 3: AI Recipe Swap */}
        {activeTab === 'swap' && (
          <div className="p-6 space-y-6">
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-white">Craving Cutter & Recipe Swap</h3>
                <p className="text-xs text-slate-400">Tell us what calorie-dense food you're craving right now. Gemini AI will construct a delicious, high-protein alternative that cuts up to 60% of the calories!</p>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Creamy Fettuccine Alfredo or Double Bacon Cheeseburger..."
                  value={cravingInput}
                  onChange={(e) => setCravingInput(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
                />
                <button
                  onClick={handleTriggerSwap}
                  disabled={isSwapping || !cravingInput.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg flex items-center gap-2 shrink-0"
                >
                  {isSwapping ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
                  Generate Swap
                </button>
              </div>

              {swapResult && (
                <div className="bg-slate-950/90 border border-violet-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-xs text-rose-400 line-through">{swapResult.originalName} (~{swapResult.originalCalories} kcal)</span>
                      <h4 className="text-lg font-bold text-emerald-400">{swapResult.swapName}</h4>
                    </div>
                    <div className="bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 text-emerald-400 font-mono font-bold text-sm">
                      -{swapResult.calorieSavings} kcal saved!
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs font-semibold text-slate-300 block mb-1">Key Ingredients:</span>
                      <ul className="list-disc list-inside text-xs text-slate-400 space-y-1">
                        {swapResult.ingredients?.map((ing: string, i: number) => (
                          <li key={i}>{ing}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-300 block mb-1">Preparation Note:</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{swapResult.preparation}</p>
                      <p className="text-xs text-emerald-400 font-semibold mt-2">Protein yield: ~{swapResult.protein}g</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Logged Meals List Section */}
      <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Today's Logged Meals History</h2>
            <p className="text-xs text-slate-500">Total consumed: <span className="text-slate-900 font-mono font-black">{meals.reduce((sum, m) => sum + m.calories, 0)} kcal</span></p>
          </div>
        </div>

        {meals.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm font-medium">No meals logged yet today. Use the AI scanner above!</div>
        ) : (
          <div className="space-y-3">
            {meals.map((meal) => (
              <div key={meal.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-200 transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center shrink-0 text-orange-600">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{meal.name}</span>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-700">
                        {meal.mealType}
                      </span>
                      {meal.aiAnalyzed && (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-emerald-600" /> AI Measured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      Time: {meal.time} • <span className="text-emerald-700 font-bold">{meal.protein}g P</span> / <span className="text-amber-700 font-bold">{meal.carbs}g C</span> / <span className="text-blue-700 font-bold">{meal.fat}g F</span>
                    </p>
                    {meal.notes && <p className="text-[11px] text-slate-500 mt-1 italic">💡 {meal.notes}</p>}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200">
                  <div className="text-right">
                    <span className="text-xl font-black font-mono text-slate-900">{meal.calories}</span>
                    <span className="text-xs text-slate-400 font-bold block uppercase">kcal</span>
                  </div>
                  <button
                    onClick={() => onDeleteMeal(meal.id)}
                    className="p-2 hover:bg-rose-100 text-slate-400 hover:text-rose-600 rounded-lg transition-all"
                    title="Delete meal"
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
