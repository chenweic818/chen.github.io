/**
 * @license
 * Apache-2.0
 * Flight Log Style Progress Component (Middle Column Widget)
 */

import React, { useState } from 'react';
import { useProgress } from '../../contexts/ProgressContext';
import { ProgressEntry } from '../../types';
import { ProgressFormModal } from './ProgressFormModal';
import { ConfirmDialog } from '../../components/Common/ConfirmDialog';
import { LiveClock } from '../../components/Common/LiveClock';
import { PlaneTakeoff, Plus, ChevronLeft, ChevronRight, Edit3, Trash2, Calendar, Send } from 'lucide-react';
import { formatDateOnly, formatTimeOnly, alignToHalfHour } from '../../utils/timeUtils';

export const ProgressLog: React.FC = () => {
  const {
    progressList,
    selectedDate,
    setSelectedDate,
    addEntry,
    updateEntry,
    deleteEntry,
  } = useProgress();

  const [quickInput, setQuickInput] = useState('');
  const [editingEntry, setEditingEntry] = useState<ProgressEntry | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Filter entries for the selected date
  const dayEntries = progressList.filter((item) => item.time.startsWith(selectedDate));

  const handlePrevDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    setSelectedDate(formatDateOnly(d));
  };

  const handleNextDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    setSelectedDate(formatDateOnly(d));
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;

    const fullTimeStr = `${selectedDate} ${formatTimeOnly()}`;
    addEntry(fullTimeStr, quickInput.trim(), '即時進度');
    setQuickInput('');
  };

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      deleteEntry(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#2D3748]/50 backdrop-blur-md rounded-xl border border-white/10 relative overflow-hidden bg-repeating-lines shadow-2xl">
      {/* Flight Log Header */}
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
        <h2 className="font-semibold text-sm flex items-center gap-2 text-white">
          <PlaneTakeoff className="w-4 h-4 text-[#D69E2E]" />
          <span>計畫進度紀錄表</span>
        </h2>

        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2 py-1 bg-black/30 rounded text-white/80">{selectedDate}</span>
          <span className="text-[#D69E2E] font-bold tracking-wider">LIVE TRACKING</span>
        </div>
      </div>

      {/* Date Navigation & Quick Add Bar */}
      <div className="p-3 border-b border-white/5 bg-white/5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-1.5">
          <button
            onClick={handlePrevDay}
            className="p-1 text-white/50 hover:text-white rounded bg-white/5 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center space-x-1 text-xs font-mono text-[#D69E2E]">
            <Calendar className="w-3.5 h-3.5 text-white/40" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent text-[#D69E2E] focus:outline-none cursor-pointer"
            />
          </div>
          <button
            onClick={handleNextDay}
            className="p-1 text-white/50 hover:text-white rounded bg-white/5 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <form onSubmit={handleQuickAdd} className="flex-1 max-w-xs flex items-center space-x-1">
          <input
            type="text"
            value={quickInput}
            onChange={(e) => setQuickInput(e.target.value)}
            placeholder="快速記錄半小時進度..."
            className="w-full px-3 py-1 text-xs bg-black/30 border border-white/10 rounded text-slate-100 placeholder-white/30 focus:outline-none focus:border-[#D69E2E]"
          />
          <button
            type="submit"
            className="p-1.5 bg-[#D69E2E] hover:bg-[#b88626] text-slate-950 font-bold rounded transition-all shrink-0"
            title="新增"
          >
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>

      {/* Flight Log Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar max-h-[calc(100vh-280px)] min-h-[280px]">
        {dayEntries.length === 0 ? (
          <div className="text-center py-12 text-white/40 text-xs italic">
            此日期尚無紀錄，輸入訊息即可開始追蹤。
          </div>
        ) : (
          dayEntries.map((item, index) => {
            const timeOnly = item.time.split(' ')[1] || item.time;
            const isLatest = index === 0;
            return (
              <div key={item.id} className="relative pl-6 border-l border-white/10 group">
                <div
                  className={`absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full ${
                    isLatest
                      ? 'bg-[#D69E2E] shadow-[0_0_8px_rgba(214,158,46,0.8)]'
                      : index % 2 === 1
                      ? 'bg-blue-400'
                      : 'bg-emerald-400'
                  }`}
                />

                <div className="flex items-center justify-between mb-1">
                  <div className="text-[10px] font-mono text-[#D69E2E] font-semibold">{timeOnly}</div>
                  <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => {
                        setEditingEntry(item);
                        setIsFormOpen(true);
                      }}
                      title="編輯"
                      className="p-1 text-white/40 hover:text-[#D69E2E] transition-colors"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => setDeleteTargetId(item.id)}
                      title="刪除"
                      className="p-1 text-white/40 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="text-xs text-slate-100 font-medium leading-relaxed">
                  {item.content}
                </div>

                {item.tags && item.tags.length > 0 && (
                  <div className="mt-1.5 flex gap-1.5 flex-wrap">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] px-1.5 py-0.5 bg-white/5 border border-white/10 text-white/50 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Form Modal */}
      <ProgressFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingEntry(null);
        }}
        editEntry={editingEntry}
      />

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        message="確定要刪除此筆進度紀錄嗎？此操作無法復原。"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
