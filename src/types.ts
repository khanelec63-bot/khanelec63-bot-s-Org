export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface MealItem {
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealLog {
  id: string;
  name: string;
  mealType: MealType;
  time: string;
  calories: number;
  protein: number; // in grams
  carbs: number;   // in grams
  fat: number;     // in grams
  fiber: number;   // in grams
  items?: MealItem[];
  notes?: string;
  photoUrl?: string;
  aiAnalyzed: boolean;
  healthRating?: 'excellent' | 'good' | 'moderate' | 'high_calorie';
}

export type ExerciseCategory = 'cardio' | 'strength' | 'flexibility' | 'sports' | 'walking' | 'hiit';

export interface ExerciseLog {
  id: string;
  name: string;
  category: ExerciseCategory;
  durationMinutes: number;
  caloriesBurned: number;
  heartRateAvg?: number;
  heartRatePeak?: number;
  intensity: 'low' | 'moderate' | 'high' | 'peak';
  time: string;
  source: 'manual' | 'Apple Watch Series 9' | 'Garmin Forerunner 965' | 'Fitbit Charge 6' | 'Whoop 4.0';
  notes?: string;
}

export interface WearableMetrics {
  currentHeartRate: number;
  activeCaloriesToday: number;
  restingCalories: number;
  stepsToday: number;
  stepGoal: number;
  sleepHoursLastNight: number;
  sleepQualityScore: number; // 0-100
  hrv: number; // Heart Rate Variability in ms
  recoveryScore: number; // 0-100
}

export interface WearableDevice {
  id: string;
  name: string;
  brand: 'Apple' | 'Garmin' | 'Fitbit' | 'Whoop' | 'Oura';
  iconName: string;
  connected: boolean;
  batteryLevel: number;
  lastSync: string;
  type: 'smartwatch' | 'fitness_band' | 'smart_ring';
  isLiveStreaming?: boolean;
}

export interface WeightEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  bodyFatPercentage?: number;
  muscleMassKg?: number;
  notes?: string;
}

export interface UserProfile {
  name: string;
  avatarUrl?: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  heightCm: number;
  currentWeightKg: number;
  targetWeightKg: number;
  startWeightKg: number;
  goalType: 'lose_weight' | 'maintain' | 'build_muscle';
  targetDate: string;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'very_active';
  dailyCalorieTarget: number;
  dailyProteinTarget: number;
  dailyCarbTarget: number;
  dailyFatTarget: number;
  dailyStepGoal: number;
  dailyWaterMl: number;
  preferredUnit: 'kg' | 'lbs';
}

export interface AIHealthInsight {
  id: string;
  title: string;
  summary: string;
  category: 'metabolic' | 'nutrition' | 'exercise' | 'wearable_sync' | 'recovery' | 'weight_trend';
  actionItem: string;
  priority: 'high' | 'medium' | 'info';
  timestamp: string;
  scienceNote?: string;
}

export interface FoodAnalysisResult {
  foodName: string;
  totalCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  items: MealItem[];
  healthRating: 'excellent' | 'good' | 'moderate' | 'high_calorie';
  metabolicImpact: string;
  smartSuggestion: string;
}
