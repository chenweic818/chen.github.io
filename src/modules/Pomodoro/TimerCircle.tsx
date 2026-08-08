/**
 * @license
 * Apache-2.0
 * SVG Ring Breathing Timer Component
 */

import React from 'react';
import { useTimer } from '../../contexts/TimerContext';
import { Play, Pause, RotateCcw } from 'lucide-react';

export const TimerCircle: React.FC = () => {
  const {
    timeRemaining,
    totalDuration,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
  } = useTimer();

  const radius = 110;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const progressRatio = totalDuration > 0 ? timeRemaining / totalDuration : 0;
  const strokeDashoffset = circumference - progressRatio * circumference;

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(seconds).padStart(2, '0');

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* SVG Ring Container */}
      <div className="relative w-72 h-72 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <defs>
            <linearGradient id="timer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D69E2E" />
              <stop offset="100%" stopColor="#00E5FF" />
            </linearGradient>
          </defs>

          {/* Background Track Ring */}
          <circle
            cx="144"
            cy="144"
            r={radius}
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {/* Animated Progress Ring */}
          <circle
            cx="144"
            cy="144"
            r={radius}
            stroke="url(#timer-gradient)"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-linear"
          />
        </svg>

        {/* Center Time Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="text-5xl font-mono font-bold text-amber-100 tracking-wider drop-shadow-md">
            {formattedMinutes}:{formattedSeconds}
          </div>
          <span className="text-xs font-mono text-cyan-400 mt-2 tracking-widest uppercase">
            {isRunning ? '● 專注思考中...' : '靜止待命'}
          </span>
        </div>
      </div>

      {/* Main Timer Action Buttons */}
      <div className="flex items-center space-x-4">
        <button
          onClick={isRunning ? pauseTimer : startTimer}
          className={`px-6 py-2.5 rounded-2xl text-sm font-bold flex items-center space-x-2 transition-all shadow-xl active:scale-95 ${
            isRunning
              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-900/40'
              : 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-emerald-900/40'
          }`}
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{isRunning ? '暫停' : '開始專注'}</span>
        </button>

        <button
          onClick={resetTimer}
          className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-2xl transition-colors"
          title="重置 timer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
