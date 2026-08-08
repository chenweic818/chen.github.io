/**
 * @license
 * Apache-2.0
 * Cumulative Study Statistics Dashboard Panel
 */

import React, { useState } from 'react';
import { useTimer } from '../../contexts/TimerContext';
import { ConfirmDialog } from '../../components/Common/ConfirmDialog';
import { BarChart3, Clock, Calendar, Award, Trash2 } from 'lucide-react';

export const StatsPanel: React.FC = () => {
  const {
    todayStats,
    monthStats,
    yearStats,
    dailyChartData,
    clearRecords,
  } = useTimer();

  const [clearMode, setClearMode] = useState<'today' | 'month' | 'all' | null>(null);

  const maxHours = Math.max(...dailyChartData.map((d) => d.hours), 1);

  const handleConfirmClear = () => {
    if (clearMode) {
      clearRecords(clearMode);
      setClearMode(null);
    }
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-2 text-amber-200">
          <BarChart3 className="w-5 h-5 text-amber-400" />
          <h3 className="font-serif font-bold text-lg">專注力累積統計</h3>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setClearMode('today')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700"
          >
            清除今日
          </button>
          <button
            onClick={() => setClearMode('all')}
            className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
            title="清除全部統計"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Today */}
        <div className="p-4 bg-slate-950/80 border border-amber-500/30 rounded-xl space-y-1">
          <div className="flex items-center space-x-1.5 text-xs text-amber-400">
            <Clock className="w-3.5 h-3.5" />
            <span>今日專注累積</span>
          </div>
          <div className="text-2xl font-mono font-bold text-amber-100">
            {todayStats.hours} <span className="text-xs font-normal">小時</span>{' '}
            {todayStats.minutes} <span className="text-xs font-normal">分鐘</span>
          </div>
        </div>

        {/* Month */}
        <div className="p-4 bg-slate-950/80 border border-cyan-500/30 rounded-xl space-y-1">
          <div className="flex items-center space-x-1.5 text-xs text-cyan-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>本月專注累積</span>
          </div>
          <div className="text-2xl font-mono font-bold text-cyan-100">
            {monthStats.hours} <span className="text-xs font-normal">小時</span>
          </div>
        </div>

        {/* Year */}
        <div className="p-4 bg-slate-950/80 border border-emerald-500/30 rounded-xl space-y-1">
          <div className="flex items-center space-x-1.5 text-xs text-emerald-400">
            <Award className="w-3.5 h-3.5" />
            <span>今年專注累積</span>
          </div>
          <div className="text-2xl font-mono font-bold text-emerald-100">
            {yearStats.hours} <span className="text-xs font-normal">小時</span>
          </div>
        </div>
      </div>

      {/* Last 7 Days CSS Bar Chart */}
      <div className="space-y-2">
        <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
          近七日專注時數分佈 (小時)
        </h4>

        <div className="h-36 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-end justify-between space-x-2">
          {dailyChartData.map((d) => {
            const heightPercent = (d.hours / maxHours) * 100;
            return (
              <div key={d.date} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div className="text-[10px] font-mono text-amber-300 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {d.hours}h
                </div>

                <div className="w-full max-w-[28px] bg-slate-800 rounded-t-lg overflow-hidden flex items-end h-full">
                  <div
                    className="w-full bg-gradient-to-t from-amber-600 to-cyan-400 rounded-t-lg transition-all duration-500"
                    style={{ height: `${Math.max(heightPercent, 8)}%` }}
                  />
                </div>

                <span className="text-[10px] font-mono text-slate-400 mt-2">{d.date}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clear Confirmation */}
      <ConfirmDialog
        isOpen={!!clearMode}
        title="清除專注紀錄統計"
        message={`確定要清除 ${
          clearMode === 'today' ? '今日' : clearMode === 'month' ? '本月' : '全部'
        } 專注紀錄嗎？此操作無法復原。`}
        onConfirm={handleConfirmClear}
        onCancel={() => setClearMode(null)}
      />
    </div>
  );
};
