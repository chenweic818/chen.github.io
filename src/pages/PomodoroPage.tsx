/**
 * @license
 * Apache-2.0
 * Pomodoro Focus Page
 */

import React, { useState } from 'react';
import { useTimer } from '../contexts/TimerContext';
import { TimerCircle } from '../modules/Pomodoro/TimerCircle';
import { StatsPanel } from '../modules/Pomodoro/StatsPanel';
import { Clock, Sliders } from 'lucide-react';

export const PomodoroPage: React.FC = () => {
  const { activePreset, setPresetMinutes } = useTimer();
  const [customInput, setCustomInput] = useState('30');

  const presets = [15, 25, 45, 60];

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mins = parseInt(customInput, 10);
    if (!isNaN(mins) && mins >= 1 && mins <= 180) {
      setPresetMinutes(mins);
    }
  };

  return (
    <div className="w-full h-full p-4 lg:p-6 pb-20 overflow-y-auto custom-scrollbar">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Title */}
        <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold text-amber-100">
              專注力沉浸引擎 (Pomodoro Engine)
            </h1>
            <p className="text-xs text-slate-400">
              時間如川流不息，以番茄鐘切分思維節奏，凝聚深度學習動能。
            </p>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Timer Ring & Preset Selector (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col items-center space-y-6">
            {/* Presets Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 w-full">
              {presets.map((mins) => (
                <button
                  key={mins}
                  onClick={() => setPresetMinutes(mins)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold font-mono transition-all border ${
                    activePreset === mins
                      ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md scale-105'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/50'
                  }`}
                >
                  {mins} 分鐘
                </button>
              ))}

              {/* Custom Input */}
              <form onSubmit={handleCustomSubmit} className="flex items-center space-x-1">
                <input
                  type="number"
                  min="1"
                  max="180"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  className="w-14 px-2 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-center text-amber-200 focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="p-1 text-slate-400 hover:text-amber-300 rounded-lg hover:bg-slate-800"
                  title="套用自訂分鐘"
                >
                  <Sliders className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* Timer Ring */}
            <TimerCircle />
          </div>

          {/* Right: Cumulative Statistics (7 cols) */}
          <div className="lg:col-span-7">
            <StatsPanel />
          </div>
        </div>
      </div>
    </div>
  );
};
