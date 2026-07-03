import React from 'react';
import { 
  Watch, 
  Activity, 
  Heart, 
  RefreshCw, 
  CheckCircle2, 
  Wifi, 
  WifiOff, 
  BatteryCharging, 
  Flame, 
  Footprints, 
  Moon, 
  Sliders 
} from 'lucide-react';
import { WearableDevice, WearableMetrics } from '../types';

interface WearableSyncCenterProps {
  devices: WearableDevice[];
  metrics: WearableMetrics;
  onToggleConnect: (deviceId: string) => void;
  onTriggerSync: () => void;
  isSyncing: boolean;
}

export const WearableSyncCenter: React.FC<WearableSyncCenterProps> = ({
  devices,
  metrics,
  onToggleConnect,
  onTriggerSync,
  isSyncing
}) => {
  return (
    <div className="space-y-8">
      {/* Live Biometrics Stream Header */}
      <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-emerald-50 rounded-full blur-3xl pointer-events-none opacity-60"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono">
                Real-Time HealthKit & Biometrics Stream Active
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Wearable Devices Sync Center</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl font-medium">
              Sync real-time heart rate, active calorie expenditure, step counts, and sleep recovery scores directly into your metabolic deficit equation.
            </p>
          </div>

          <button
            onClick={onTriggerSync}
            disabled={isSyncing}
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold text-sm rounded-full transition-all shadow-sm flex items-center gap-2 shrink-0 active:scale-95"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? 'Syncing All Sensors...' : 'Force Sync Sensors Now'}
          </button>
        </div>

        {/* Live Ticker Feed Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1.5 mb-1">
              <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse" /> Live Heart Rate
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black font-mono text-slate-900">{metrics.currentHeartRate}</span>
              <span className="text-xs text-slate-500 font-bold">BPM</span>
            </div>
            <span className="text-[10px] text-emerald-600 font-bold block mt-1">HRV: {metrics.hrv} ms (High)</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1.5 mb-1">
              <Flame className="w-3.5 h-3.5 text-emerald-600" /> Active Burn Today
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black font-mono text-emerald-600">{metrics.activeCaloriesToday}</span>
              <span className="text-xs text-slate-500 font-bold">kcal</span>
            </div>
            <span className="text-[10px] text-slate-500 font-bold block mt-1">+1,420 resting BMR</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1.5 mb-1">
              <Footprints className="w-3.5 h-3.5 text-amber-600" /> Daily Steps
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black font-mono text-amber-600">{metrics.stepsToday.toLocaleString()}</span>
              <span className="text-xs text-slate-500 font-bold">steps</span>
            </div>
            <span className="text-[10px] text-slate-500 font-bold block mt-1">Goal: {metrics.stepGoal.toLocaleString()}</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1.5 mb-1">
              <Activity className="w-3.5 h-3.5 text-emerald-600" /> Whoop Recovery
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black font-mono text-emerald-600">{metrics.recoveryScore}%</span>
              <span className="text-xs text-slate-500 font-bold">score</span>
            </div>
            <span className="text-[10px] text-slate-500 font-bold block mt-1">Sleep: {metrics.sleepHoursLastNight}h</span>
          </div>
        </div>
      </div>

      {/* Connected Devices Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Supported Devices & Integrations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {devices.map((dev) => (
            <div
              key={dev.id}
              className={`p-6 rounded-[2rem] border transition-all flex flex-col justify-between shadow-sm ${
                dev.connected
                  ? 'bg-white border-emerald-300'
                  : 'bg-white border-slate-200 opacity-90'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`p-3 rounded-2xl border shadow-sm ${dev.connected ? 'bg-emerald-100 border-emerald-200 text-emerald-700' : 'bg-slate-100 border-slate-200 text-slate-500'}`}>
                      <Watch className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">{dev.name}</h3>
                        {dev.isLiveStreaming && (
                          <span className="text-[10px] bg-rose-100 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full font-mono font-bold">
                            ● LIVE FEED
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-0.5 capitalize">{dev.brand} • {dev.type.replace('_', ' ')}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {dev.connected ? (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-800 font-bold bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Connected
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
                        <WifiOff className="w-3.5 h-3.5" /> Disconnected
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100 mb-5">
                  <div className="flex items-center gap-2">
                    <BatteryCharging className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Battery</span>
                      <span className="text-xs font-mono font-black text-slate-900 block">{dev.batteryLevel}%</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Last Sync</span>
                    <span className="text-xs font-mono font-black text-slate-900 block">{dev.lastSync}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-500">Auto-syncs heart rate & calories</span>
                <button
                  onClick={() => onToggleConnect(dev.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    dev.connected
                      ? 'bg-slate-100 hover:bg-rose-100 hover:text-rose-700 text-slate-700 border border-slate-200'
                      : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm'
                  }`}
                >
                  {dev.connected ? 'Disconnect Device' : 'Connect Device'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
