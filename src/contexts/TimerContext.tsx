/**
 * @license
 * Apache-2.0
 * Timer Context - Pomodoro Focus & Cumulative Study Statistics Engine
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { PomodoroRecord } from '../types';
import { loadAppData, saveAppData } from '../utils/storage';
import { formatDateOnly } from '../utils/timeUtils';
import { playCompletionChime } from '../utils/audio';

interface TimerContextType {
  timeRemaining: number; // in seconds
  totalDuration: number; // in seconds
  isRunning: boolean;
  activePreset: number; // in minutes
  pomoRecords: PomodoroRecord[];
  setPresetMinutes: (mins: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  clearRecords: (mode: 'today' | 'month' | 'all') => void;
  todayStats: { hours: number; minutes: number };
  monthStats: { hours: number };
  yearStats: { hours: number };
  dailyChartData: { date: string; hours: number }[];
}

const TimerContext = createContext<TimerContextType | undefined>(undefined);

export const TimerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pomoRecords, setPomoRecords] = useState<PomodoroRecord[]>(() => loadAppData().pomodoroRecords);
  const [activePreset, setActivePreset] = useState<number>(25); // 25 mins default
  const [totalDuration, setTotalDuration] = useState<number>(25 * 60);
  const [timeRemaining, setTimeRemaining] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    const currentData = loadAppData();
    saveAppData({ ...currentData, pomodoroRecords: pomoRecords });
  }, [pomoRecords]);

  // Timer Tick Interval
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (isRunning && timeRemaining === 0) {
      setIsRunning(false);
      playCompletionChime();

      // Record completed pomodoro focus session
      const completedMins = Math.round(totalDuration / 60);
      const newRecord: PomodoroRecord = {
        id: `pomo-${Date.now()}`,
        date: formatDateOnly(),
        duration: completedMins,
        timestamp: new Date().toISOString(),
        mode: 'focus',
      };
      setPomoRecords((prev) => [newRecord, ...prev]);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeRemaining, totalDuration]);

  const setPresetMinutes = (mins: number) => {
    setIsRunning(false);
    setActivePreset(mins);
    const secs = mins * 60;
    setTotalDuration(secs);
    setTimeRemaining(secs);
  };

  const startTimer = () => setIsRunning(true);
  const pauseTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setIsRunning(false);
    setTimeRemaining(totalDuration);
  };

  const clearRecords = (mode: 'today' | 'month' | 'all') => {
    const now = new Date();
    const todayStr = formatDateOnly(now);
    const yearMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    setPomoRecords((prev) => {
      if (mode === 'all') return [];
      if (mode === 'today') return prev.filter((r) => r.date !== todayStr);
      if (mode === 'month') return prev.filter((r) => !r.date.startsWith(yearMonthStr));
      return prev;
    });
  };

  // Compute Statistics
  const todayStats = React.useMemo(() => {
    const todayStr = formatDateOnly();
    const todayMins = pomoRecords
      .filter((r) => r.date === todayStr)
      .reduce((sum, r) => sum + r.duration, 0);

    return {
      hours: Math.floor(todayMins / 60),
      minutes: todayMins % 60,
    };
  }, [pomoRecords]);

  const monthStats = React.useMemo(() => {
    const now = new Date();
    const yearMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const monthMins = pomoRecords
      .filter((r) => r.date.startsWith(yearMonthStr))
      .reduce((sum, r) => sum + r.duration, 0);

    return {
      hours: parseFloat((monthMins / 60).toFixed(1)),
    };
  }, [pomoRecords]);

  const yearStats = React.useMemo(() => {
    const currentYear = new Date().getFullYear().toString();
    const yearMins = pomoRecords
      .filter((r) => r.date.startsWith(currentYear))
      .reduce((sum, r) => sum + r.duration, 0);

    return {
      hours: parseFloat((yearMins / 60).toFixed(1)),
    };
  }, [pomoRecords]);

  // Compute last 7 days chart data
  const dailyChartData = React.useMemo(() => {
    const result: { date: string; hours: number }[] = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dStr = formatDateOnly(d);
      const mins = pomoRecords
        .filter((r) => r.date === dStr)
        .reduce((sum, r) => sum + r.duration, 0);

      result.push({
        date: dStr.substring(5), // "MM-DD"
        hours: parseFloat((mins / 60).toFixed(1)),
      });
    }

    return result;
  }, [pomoRecords]);

  return (
    <TimerContext.Provider
      value={{
        timeRemaining,
        totalDuration,
        isRunning,
        activePreset,
        pomoRecords,
        setPresetMinutes,
        startTimer,
        pauseTimer,
        resetTimer,
        clearRecords,
        todayStats,
        monthStats,
        yearStats,
        dailyChartData,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = (): TimerContextType => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};
