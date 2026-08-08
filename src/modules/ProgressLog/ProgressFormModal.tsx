/**
 * @license
 * Apache-2.0
 * Progress Entry Create / Edit Form Modal
 */

import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/Common/Modal';
import { useProgress } from '../../contexts/ProgressContext';
import { ProgressEntry } from '../../types';
import { formatTimeOnly, formatDateOnly, alignToHalfHour } from '../../utils/timeUtils';

interface ProgressFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editEntry?: ProgressEntry | null;
}

export const ProgressFormModal: React.FC<ProgressFormModalProps> = ({
  isOpen,
  onClose,
  editEntry,
}) => {
  const { addEntry, updateEntry } = useProgress();
  const [dateStr, setDateStr] = useState(formatDateOnly());
  const [timeStr, setTimeStr] = useState(formatTimeOnly());
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('一般進度');

  useEffect(() => {
    if (editEntry) {
      const [d, t] = editEntry.time.split(' ');
      setDateStr(d || formatDateOnly());
      setTimeStr(t || formatTimeOnly());
      setContent(editEntry.content);
      setCategory(editEntry.category || '一般進度');
    } else {
      setDateStr(formatDateOnly());
      setTimeStr(formatTimeOnly());
      setContent('');
      setCategory('一般進度');
    }
  }, [editEntry, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const fullTimeStr = `${dateStr} ${timeStr}`;
    const aligned = alignToHalfHour(fullTimeStr);

    if (editEntry) {
      updateEntry(editEntry.id, content.trim(), aligned);
    } else {
      addEntry(aligned, content.trim(), category);
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editEntry ? '編輯進度紀錄' : '新增計畫進度'}
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">日期</label>
            <input
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              時間 (自動校正至半小時)
            </label>
            <input
              type="time"
              step="1800"
              value={timeStr}
              onChange={(e) => setTimeStr(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">進度類別</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="例如：程式開發、閱讀、研討..."
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">紀錄內容</label>
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="寫下半小時內的具體進度... 可加入 #標籤"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-500 custom-scrollbar leading-relaxed"
          />
        </div>

        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors border border-slate-700"
          >
            取消
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-all shadow-lg shadow-cyan-900/20 active:scale-95"
          >
            {editEntry ? '更新紀錄' : '儲存紀錄'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
