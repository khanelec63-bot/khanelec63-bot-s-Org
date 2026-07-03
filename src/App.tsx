/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  initialUserProfile, 
  initialMeals, 
  initialExercises, 
  initialWearableDevices, 
  initialWearableMetrics, 
  initialWeightHistory, 
  initialAIInsights 
} from './data/mockData';
import { 
  UserProfile, 
  MealLog, 
  ExerciseLog, 
  WearableDevice, 
  WearableMetrics, 
  WeightEntry, 
  AIHealthInsight 
} from './types';
import { Header } from './components/Header';
import { DashboardOverview } from './components/DashboardOverview';
import { MealTracker } from './components/MealTracker';
import { ExerciseLogger } from './components/ExerciseLogger';
import { WearableSyncCenter } from './components/WearableSyncCenter';
import { WeightTrajectory } from './components/WeightTrajectory';
import { AICoachModal } from './components/AICoachModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile);
  const [meals, setMeals] = useState<MealLog[]>(initialMeals);
  const [exercises, setExercises] = useState<ExerciseLog[]>(initialExercises);
  const [wearableDevices, setWearableDevices] = useState<WearableDevice[]>(initialWearableDevices);
  const [wearableMetrics, setWearableMetrics] = useState<WearableMetrics>(initialWearableMetrics);
  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>(initialWeightHistory);
  const [aiInsights, setAiInsights] = useState<AIHealthInsight[]>(initialAIInsights);
  const [waterConsumedMl, setWaterConsumedMl] = useState<number>(1750);
  const [isAiCoachOpen, setIsAiCoachOpen] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Live Wearable Biometrics Simulator Effect
  // Simulates realistic live data stream from Apple Watch / Whoop
  useEffect(() => {
    const hasLiveStreaming = wearableDevices.some(d => d.connected && d.isLiveStreaming);
    if (!hasLiveStreaming) return;

    const interval = setInterval(() => {
      setWearableMetrics(prev => {
        // Small realistic heart rate fluctuation around resting/light activity
        const hrDelta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const nextHr = Math.max(62, Math.min(95, prev.currentHeartRate + hrDelta));

        // Occasional micro step / active calorie tick
        const addStep = Math.random() > 0.6 ? Math.floor(Math.random() * 8) + 2 : 0;
        const addCal = addStep > 4 ? 1 : 0;

        return {
          ...prev,
          currentHeartRate: nextHr,
          stepsToday: prev.stepsToday + addStep,
          activeCaloriesToday: prev.activeCaloriesToday + addCal
        };
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [wearableDevices]);

  // Handlers for data modifications
  const handleAddMeal = (newMeal: Omit<MealLog, 'id'>) => {
    const mealWithId: MealLog = {
      ...newMeal,
      id: `m-${Date.now()}`
    };
    setMeals(prev => [mealWithId, ...prev]);
  };

  const handleDeleteMeal = (id: string) => {
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  const handleAddExercise = (newEx: Omit<ExerciseLog, 'id'>) => {
    const exWithId: ExerciseLog = {
      ...newEx,
      id: `ex-${Date.now()}`
    };
    setExercises(prev => [exWithId, ...prev]);
  };

  const handleDeleteExercise = (id: string) => {
    setExercises(prev => prev.filter(e => e.id !== id));
  };

  const handleToggleConnectDevice = (deviceId: string) => {
    setWearableDevices(prev => prev.map(dev => {
      if (dev.id === deviceId) {
        return {
          ...dev,
          connected: !dev.connected,
          lastSync: !dev.connected ? 'Just now' : dev.lastSync
        };
      }
      return dev;
    }));
  };

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setWearableDevices(prev => prev.map(d => d.connected ? { ...d, lastSync: 'Just now' } : d));
      setWearableMetrics(prev => ({
        ...prev,
        activeCaloriesToday: prev.activeCaloriesToday + 15,
        stepsToday: prev.stepsToday + 120
      }));
      setIsSyncing(false);
    }, 1200);
  };

  const handleAddWeightEntry = (newEntry: Omit<WeightEntry, 'id'>) => {
    const entryWithId: WeightEntry = {
      ...newEntry,
      id: `w-${Date.now()}`
    };
    setWeightHistory(prev => [...prev, entryWithId]);
    setUserProfile(prev => ({
      ...prev,
      currentWeightKg: newEntry.weightKg
    }));
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...updated }));
  };

  const handleAddWater = (amountMl: number) => {
    setWaterConsumedMl(prev => Math.min(5000, prev + amountMl));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500 selection:text-white pb-20">
      {/* Top Bar Navigation */}
      <Header
        userProfile={userProfile}
        wearableMetrics={wearableMetrics}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAiCoach={() => setIsAiCoachOpen(true)}
        onQuickLogMeal={() => setActiveTab('meals')}
        onQuickLogExercise={() => setActiveTab('exercise')}
        isSyncing={isSyncing}
        onTriggerSync={handleTriggerSync}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            userProfile={userProfile}
            meals={meals}
            exercises={exercises}
            wearableMetrics={wearableMetrics}
            insights={aiInsights}
            waterConsumedMl={waterConsumedMl}
            onAddWater={handleAddWater}
            onNavigateTab={setActiveTab}
            onOpenAiCoach={() => setIsAiCoachOpen(true)}
          />
        )}

        {activeTab === 'meals' && (
          <MealTracker
            meals={meals}
            onAddMeal={handleAddMeal}
            onDeleteMeal={handleDeleteMeal}
          />
        )}

        {activeTab === 'exercise' && (
          <ExerciseLogger
            exercises={exercises}
            userProfile={userProfile}
            onAddExercise={handleAddExercise}
            onDeleteExercise={handleDeleteExercise}
          />
        )}

        {activeTab === 'wearables' && (
          <WearableSyncCenter
            devices={wearableDevices}
            metrics={wearableMetrics}
            onToggleConnect={handleToggleConnectDevice}
            onTriggerSync={handleTriggerSync}
            isSyncing={isSyncing}
          />
        )}

        {activeTab === 'weight' && (
          <WeightTrajectory
            weightHistory={weightHistory}
            userProfile={userProfile}
            onAddWeightEntry={handleAddWeightEntry}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      {/* AI Coach Interactive Center Modal */}
      <AICoachModal
        isOpen={isAiCoachOpen}
        onClose={() => setIsAiCoachOpen(false)}
        userProfile={userProfile}
        meals={meals}
        exercises={exercises}
        wearableMetrics={wearableMetrics}
        insights={aiInsights}
      />
    </div>
  );
}
