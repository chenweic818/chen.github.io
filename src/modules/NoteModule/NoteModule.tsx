/**
 * @license
 * Apache-2.0
 * Dual Mode Note Module Component (Right Column Widget)
 */

import React, { useState } from 'react';
import { useNotes } from '../../contexts/NoteContext';
import { NormalNoteEditor } from './NormalNoteEditor';
import { CodeNoteEditor } from './CodeNoteEditor';
import { NoteHistoryModal } from './NoteHistoryModal';
import { ConfirmDialog } from '../../components/Common/ConfirmDialog';
import { BookOpen, Code2, Plus, Trash2, FileText, ChevronDown } from 'lucide-react';

export const NoteModule: React.FC = () => {
  const {
    notes,
    activeNoteId,
    activeNote,
    activeTab,
    setActiveTab,
    setActiveNoteId,
    createNote,
    deleteNote,
  } = useNotes();

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [listExpanded, setListExpanded] = useState(false);

  const filteredNotes = notes.filter((n) => n.type === activeTab);

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      deleteNote(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/60 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Top Bar: Dual Tabs & Actions */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
        {/* Dual Tab Switcher */}
        <div className="relative flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('normal')}
            className={`flex items-center space-x-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-all z-10 ${
              activeTab === 'normal'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>普通筆記</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center space-x-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-all z-10 ${
              activeTab === 'code'
                ? 'bg-cyan-400 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>程式筆記</span>
          </button>
        </div>

        {/* Note List Dropdown & New Note */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setListExpanded(!listExpanded)}
            className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl text-xs text-slate-300 flex items-center space-x-1 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            <span className="max-w-[100px] truncate">
              {activeNote ? activeNote.title : '選擇筆記'}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-500" />
          </button>

          <button
            onClick={() => createNote(activeTab)}
            title="新增此類型筆記"
            className="p-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-xl transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expanded Note List Drawer */}
      {listExpanded && (
        <div className="mb-3 p-3 bg-slate-950 border border-slate-800 rounded-xl max-h-40 overflow-y-auto custom-scrollbar space-y-1.5 animate-fadeIn z-20">
          <div className="text-[11px] font-mono text-slate-400 pb-1 border-b border-slate-800 flex justify-between">
            <span>{activeTab === 'normal' ? '普通筆記列表' : '程式筆記列表'}</span>
            <span>({filteredNotes.length})</span>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="text-xs text-slate-500 italic py-2">無筆記資料</div>
          ) : (
            filteredNotes.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setActiveNoteId(item.id);
                  setListExpanded(false);
                }}
                className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition-colors ${
                  item.id === activeNoteId
                    ? 'bg-amber-500/20 text-amber-200 font-semibold border border-amber-500/30'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                <span className="truncate flex-1 pr-2">{item.title}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteTargetId(item.id);
                  }}
                  title="刪除筆記"
                  className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Main Active Note Workspace */}
      <div className="flex-1 overflow-hidden min-h-[300px]">
        {activeNote ? (
          activeNote.type === 'normal' ? (
            <NormalNoteEditor
              note={activeNote}
              onOpenHistory={() => setIsHistoryOpen(true)}
            />
          ) : (
            <CodeNoteEditor
              note={activeNote}
              onOpenHistory={() => setIsHistoryOpen(true)}
            />
          )
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 text-sm space-y-2">
            <p>目前尚無選擇的筆記</p>
            <button
              onClick={() => createNote(activeTab)}
              className="px-4 py-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-semibold hover:bg-amber-500/30 transition-colors"
            >
              ＋ 立即新增筆記
            </button>
          </div>
        )}
      </div>

      {/* History Time Machine Modal */}
      <NoteHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        note={activeNote}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        message="確定要刪除此筆記嗎？此操作無法復原。"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
