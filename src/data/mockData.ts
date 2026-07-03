import {
  MealLog,
  ExerciseLog,
  WearableDevice,
  WearableMetrics,
  WeightEntry,
  UserProfile,
  AIHealthInsight
} from '../types';

export const initialUserProfile: UserProfile = {
  name: "Alex Mercer",
  age: 31,
  gender: "male",
  heightCm: 178,
  currentWeightKg: 82.4,
  targetWeightKg: 75.0,
  startWeightKg: 86.8,
  goalType: "lose_weight",
  targetDate: "2026-10-15",
  activityLevel: "moderate",
  dailyCalorieTarget: 1850,
  dailyProteinTarget: 140,
  dailyCarbTarget: 160,
  dailyFatTarget: 60,
  dailyStepGoal: 10000,
  dailyWaterMl: 3000,
  preferredUnit: "kg"
};

export const initialMeals: MealLog[] = [
  {
    id: 'm1',
    name: 'Avocado Toast & Poached Eggs',
    mealType: 'breakfast',
    time: '08:15 AM',
    calories: 420,
    protein: 22,
    carbs: 34,
    fat: 21,
    fiber: 7,
    aiAnalyzed: true,
    healthRating: 'excellent',
    items: [
      { name: 'Sourdough Toast (2 slices)', portion: '80g', calories: 190, protein: 7, carbs: 36, fat: 2 },
      { name: 'Poached Eggs (2 large)', portion: '100g', calories: 140, protein: 13, carbs: 1, fat: 10 },
      { name: 'Mashed Avocado', portion: '50g', calories: 90, protein: 2, carbs: 4, fat: 9 }
    ],
    notes: 'High protein and healthy fats to stabilize morning blood glucose.'
  },
  {
    id: 'm2',
    name: 'Grilled Chicken & Quinoa Superbowl',
    mealType: 'lunch',
    time: '12:45 PM',
    calories: 560,
    protein: 48,
    carbs: 52,
    fat: 16,
    fiber: 9,
    aiAnalyzed: true,
    healthRating: 'excellent',
    items: [
      { name: 'Grilled Chicken Breast', portion: '160g', calories: 265, protein: 42, carbs: 0, fat: 8 },
      { name: 'Cooked Quinoa', portion: '120g', calories: 145, protein: 5, carbs: 26, fat: 3 },
      { name: 'Roasted Sweet Potato & Broccoli', portion: '150g', calories: 150, protein: 1, carbs: 26, fat: 5 }
    ],
    notes: 'Great post-workout recovery lunch with complex carbs.'
  },
  {
    id: 'm3',
    name: 'Greek Yogurt & Wild Blueberries',
    mealType: 'snack',
    time: '04:20 PM',
    calories: 180,
    protein: 16,
    carbs: 22,
    fat: 2,
    fiber: 4,
    aiAnalyzed: false,
    healthRating: 'good',
    items: [
      { name: '0% Plain Greek Yogurt', portion: '150g', calories: 110, protein: 15, carbs: 6, fat: 0 },
      { name: 'Frozen Wild Blueberries', portion: '80g', calories: 70, protein: 1, carbs: 16, fat: 2 }
    ]
  }
];

export const initialExercises: ExerciseLog[] = [
  {
    id: 'e1',
    name: 'Morning Interval Run (Outdoor)',
    category: 'cardio',
    durationMinutes: 35,
    caloriesBurned: 385,
    heartRateAvg: 154,
    heartRatePeak: 178,
    intensity: 'high',
    time: '07:20 AM',
    source: 'Apple Watch Series 9',
    notes: 'Synced automatically from Apple Watch HealthKit. Zone 4 peak intervals.'
  },
  {
    id: 'e2',
    name: 'Upper Body Hypertrophy & Core',
    category: 'strength',
    durationMinutes: 45,
    caloriesBurned: 240,
    heartRateAvg: 124,
    heartRatePeak: 148,
    intensity: 'moderate',
    time: '05:30 PM',
    source: 'manual',
    notes: 'Focused on pull-ups, dumbbell incline presses, and hanging leg raises.'
  }
];

export const initialWearableDevices: WearableDevice[] = [
  {
    id: 'dev-apple',
    name: 'Apple Watch Series 9',
    brand: 'Apple',
    iconName: 'Watch',
    connected: true,
    batteryLevel: 84,
    lastSync: 'Just now',
    type: 'smartwatch',
    isLiveStreaming: true
  },
  {
    id: 'dev-garmin',
    name: 'Garmin Forerunner 965',
    brand: 'Garmin',
    iconName: 'Compass',
    connected: false,
    batteryLevel: 92,
    lastSync: '2 days ago',
    type: 'smartwatch'
  },
  {
    id: 'dev-whoop',
    name: 'Whoop 4.0 Strap',
    brand: 'Whoop',
    iconName: 'Activity',
    connected: true,
    batteryLevel: 68,
    lastSync: '3 mins ago',
    type: 'fitness_band'
  },
  {
    id: 'dev-oura',
    name: 'Oura Ring Gen 3 Horizon',
    brand: 'Oura',
    iconName: 'Circle',
    connected: false,
    batteryLevel: 45,
    lastSync: 'Yesterday',
    type: 'smart_ring'
  }
];

export const initialWearableMetrics: WearableMetrics = {
  currentHeartRate: 72,
  activeCaloriesToday: 625,
  restingCalories: 1420,
  stepsToday: 8420,
  stepGoal: 10000,
  sleepHoursLastNight: 7.8,
  sleepQualityScore: 88,
  hrv: 64,
  recoveryScore: 86
};

export const initialWeightHistory: WeightEntry[] = [
  { id: 'w1', date: '2026-06-05', weightKg: 86.8, bodyFatPercentage: 23.4 },
  { id: 'w2', date: '2026-06-10', weightKg: 85.9, bodyFatPercentage: 23.0 },
  { id: 'w3', date: '2026-06-15', weightKg: 85.2, bodyFatPercentage: 22.7 },
  { id: 'w4', date: '2026-06-20', weightKg: 84.4, bodyFatPercentage: 22.2 },
  { id: 'w5', date: '2026-06-25', weightKg: 83.7, bodyFatPercentage: 21.8 },
  { id: 'w6', date: '2026-06-30', weightKg: 83.0, bodyFatPercentage: 21.4 },
  { id: 'w7', date: '2026-07-03', weightKg: 82.4, bodyFatPercentage: 21.0 }
];

export const initialAIInsights: AIHealthInsight[] = [
  {
    id: 'ins-1',
    title: 'Optimal Metabolic Deficit Achieved',
    summary: 'With 1,160 kcal consumed and 625 active kcal burned via your Apple Watch & Whoop, your net daily intake sits at 535 kcal against your 1,850 target.',
    category: 'metabolic',
    actionItem: 'You have room for a balanced 600-700 kcal dinner high in lean protein (35g+) to support overnight muscle protein synthesis.',
    priority: 'high',
    timestamp: '10 mins ago',
    scienceNote: 'Consuming protein before bed elevates thermic effect and protects lean body mass during weight loss.'
  },
  {
    id: 'ins-2',
    title: 'High Recovery Score & HRV Surge',
    summary: 'Your Whoop strap reports an 86% recovery score with 64ms HRV following 7.8h of quality restorative sleep.',
    category: 'recovery',
    actionItem: 'Ideal physiological state for a high-intensity workout or strength training session today.',
    priority: 'medium',
    timestamp: '2 hours ago'
  },
  {
    id: 'ins-3',
    title: 'Weight Trajectory Ahead of Schedule',
    summary: 'You have lost 4.4 kg over the past 4 weeks (~1.1 kg/week), outpacing standard linear projections safely.',
    category: 'weight_trend',
    actionItem: 'Maintain hydration at 3.0L daily to assist lipid oxidation and joint lubrication.',
    priority: 'info',
    timestamp: 'This morning'
  }
];

export const quickFoodSuggestions = [
  { name: 'Salmon Filet with Asparagus', calories: 480, protein: 42, carbs: 12, fat: 28 },
  { name: 'Protein Shake (Whey + Almond Milk)', calories: 210, protein: 32, carbs: 8, fat: 4 },
  { name: 'Oatmeal with Whey & Banana', calories: 380, protein: 26, carbs: 54, fat: 6 },
  { name: 'Turkey Breast Sandwich on Whole Wheat', calories: 410, protein: 34, carbs: 45, fat: 9 },
  { name: 'Apple with 2 tbsp Almond Butter', calories: 260, protein: 7, carbs: 28, fat: 16 }
];
