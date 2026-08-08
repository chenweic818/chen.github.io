/**
 * @license
 * Apache-2.0
 * Learning Progress Child Page with Full-Text Search, Tag Cloud, and CSV/TXT Export
 */

import React, { useState } from 'react';
import { useProgress } from '../contexts/ProgressContext';
import { SearchBar } from '../components/Common/SearchBar';
import { ConfirmDialog } from '../components/Common/ConfirmDialog';
import { ProgressFormModal } from '../modules/ProgressLog/ProgressFormModal';
import { ProgressEntry } from '../types';
import {
  BarChart3,
  Download,
  Tag,
  Plus,
  Calendar,
  Edit3,
  Trash2,
  FileSpreadsheet,
  FileText,
  X,
} from 'lucide-react';

export const ProgressPage: React.FC = () => {
  const {
    selectedDate,
    searchQuery,
    selectedTag,
    setSelectedDate,
    setSearchQuery,
    setSelectedTag,
    tagCloud,
    filteredEntries,
    deleteEntry,
    exportData,
  } = useProgress();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ProgressEntry | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      deleteEntry(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  // Utility to highlight search query in text
  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-amber-400 text-slate-950 font-semibold px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="w-full h-full p-4 lg:p-6 pb-20 overflow-y-auto custom-scrollbar">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page Title & Export Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-amber-100">
                學習進度總覽與航行日記
              </h1>
              <p className="text-xs text-slate-400">
                依半小時時空維度梳理所有研習紀錄，支援全文搜尋、關鍵字標籤與資料匯出。
              </p>
            </div>
          </div>

          {/* Export Actions */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => exportData('csv')}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-medium flex items-center space-x-1.5 transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
              <span>匯出 CSV</span>
            </button>

            <button
              onClick={() => exportData('txt')}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-medium flex items-center space-x-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>匯出 TXT</span>
            </button>

            <button
              onClick={() => {
                setEditingEntry(null);
                setIsFormOpen(true);
              }}
              className="px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-xl text-xs flex items-center space-x-1.5 transition-all shadow-md active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>＋ 新增紀錄</span>
            </button>
          </div>
        </div>

        {/* Filter Controls: Search & Tag Cloud */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search & Date Filter (8 cols) */}
          <div className="md:col-span-7 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center space-x-3">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="輸入關鍵字全文搜尋進度..."
                className="flex-1"
              />

              <div className="flex items-center space-x-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-mono text-amber-300">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-transparent text-amber-200 focus:outline-none cursor-pointer"
                />
                {selectedDate && (
                  <button
                    onClick={() => setSelectedDate('')}
                    className="p-0.5 text-slate-400 hover:text-slate-200"
                    title="清除日期過濾"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Active Filter Badges */}
            {(searchQuery || selectedTag || selectedDate) && (
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800 text-xs">
                <span className="text-slate-400">目前過濾條件：</span>
                {selectedDate && (
                  <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded-full flex items-center gap-1">
                    日期: {selectedDate}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedDate('')} />
                  </span>
                )}
                {selectedTag && (
                  <span className="px-2 py-0.5 bg-amber-500/10 text-amber-300 border border-amber-500/30 rounded-full flex items-center gap-1">
                    標籤: #{selectedTag}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedTag(null)} />
                  </span>
                )}
                {searchQuery && (
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-full flex items-center gap-1">
                    搜尋: {searchQuery}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Tag Cloud Panel (5 cols) */}
          <div className="md:col-span-5 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center space-x-1.5 text-xs font-mono text-amber-400 mb-2">
              <Tag className="w-3.5 h-3.5" />
              <span>自動擷取關鍵字標籤雲</span>
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto custom-scrollbar">
              {tagCloud.length === 0 ? (
                <span className="text-xs text-slate-500 italic">在紀錄中輸入 #標籤 即可自動擷取</span>
              ) : (
                tagCloud.map(({ tag, count }) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors flex items-center space-x-1 border ${
                      selectedTag === tag
                        ? 'bg-amber-400 text-slate-950 font-bold border-amber-400'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/40'
                    }`}
                  >
                    <span>#{tag}</span>
                    <span className="text-[10px] opacity-70">({count})</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Filtered Entry List */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono text-slate-400">
            <span>找到 {filteredEntries.length} 筆符合條件的進度紀錄</span>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-sm italic">
              沒有找到符合過濾條件的進度紀錄。
            </div>
          ) : (
            <div className="space-y-3">
              {filteredEntries.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-950/80 hover:bg-slate-950 border border-slate-800/80 hover:border-cyan-500/40 rounded-xl transition-all flex items-start justify-between space-x-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center space-x-2 text-xs font-mono">
                      <span className="px-2.5 py-0.5 bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 rounded-md font-semibold">
                        {item.time}
                      </span>
                      {item.category && (
                        <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700">
                          {item.category}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-200 leading-relaxed font-serif">
                      {highlightText(item.content, searchQuery)}
                    </p>

                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            onClick={() => setSelectedTag(t)}
                            className="text-[10px] font-mono px-1.5 py-0.2 bg-slate-800 text-amber-300 rounded cursor-pointer hover:bg-slate-700"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-1 shrink-0 pt-1">
                    <button
                      onClick={() => {
                        setEditingEntry(item);
                        setIsFormOpen(true);
                      }}
                      className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition-colors"
                      title="編輯"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTargetId(item.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
                      title="刪除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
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

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        message="確定要刪除此筆進度紀錄嗎？此操作無法復原。"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
