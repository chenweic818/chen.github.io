/**
 * @license
 * Apache-2.0
 * Announcement Timeline Child Page with Expanded Parsed Cards & Vertical Timeline Layout
 */

import React, { useState } from 'react';
import { useMessages } from '../contexts/MessageContext';
import { CATEGORY_COLORS } from '../modules/MessageBoard/MessageDetailModal';
import { MessageFormModal } from '../modules/MessageBoard/MessageFormModal';
import { ConfirmDialog } from '../components/Common/ConfirmDialog';
import { parseMessageContent } from '../utils/sanitizer';
import { MessageItem, CategoryType } from '../types';
import { Bell, Plus, Tag, Edit2, Trash2, Calendar, Clock } from 'lucide-react';

const CATEGORIES: (CategoryType | '全部')[] = ['全部', '重要', '一般', '活動', '講義', '維護'];

export const BulletinPage: React.FC = () => {
  const { messages, deleteMessage } = useMessages();
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | '全部'>('全部');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMessage, setEditingMessage] = useState<MessageItem | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const filteredMessages = messages.filter(
    (msg) => selectedCategory === '全部' || msg.category === selectedCategory
  );

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      deleteMessage(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="w-full h-full p-4 lg:p-6 pb-20 overflow-y-auto custom-scrollbar">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-amber-100">
                最新公告與廣播快訊牆
              </h1>
              <p className="text-xs text-slate-400">
                即時掌握所有課堂講義、重大活動與維護公告，內容已自動進行高品質排版優化。
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setEditingMessage(null);
              setIsFormOpen(true);
            }}
            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold rounded-xl text-xs flex items-center space-x-1.5 transition-all shadow-md active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>＋ 發布公告</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                selectedCategory === cat
                  ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Stream */}
        <div className="relative border-l-2 border-slate-800/80 ml-4 pl-6 space-y-8 my-6">
          {filteredMessages.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-sm italic">
              此類別尚無公告內容。
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const categoryStyle = CATEGORY_COLORS[msg.category] || CATEGORY_COLORS['一般'];
              const parsedHtml = parseMessageContent(msg.content);

              return (
                <div key={msg.id} className="relative group">
                  {/* Timeline Node Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-amber-400 shadow-[0_0_8px_rgba(214,158,46,0.8)]" />

                  {/* Message Card */}
                  <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/90 group-hover:border-amber-500/40 rounded-2xl p-6 shadow-2xl space-y-4 transition-all">
                    {/* Header bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                      <div className="flex items-center space-x-2">
                        <span
                          className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold border ${categoryStyle}`}
                        >
                          <Tag className="w-3 h-3" />
                          <span>{msg.category}</span>
                        </span>
                        <h2 className="text-lg font-serif font-bold text-amber-100">
                          {msg.title}
                        </h2>
                      </div>

                      <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          <span>{new Date(msg.timestamp).toLocaleString()}</span>
                        </div>

                        <div className="flex items-center space-x-1 pl-2 border-l border-slate-800">
                          <button
                            onClick={() => {
                              setEditingMessage(msg);
                              setIsFormOpen(true);
                            }}
                            className="p-1 text-slate-400 hover:text-amber-300 transition-colors"
                            title="編輯"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteTargetId(msg.id)}
                            className="p-1 text-slate-400 hover:text-rose-400 transition-colors"
                            title="刪除"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Parsed Body Content (Bullet Lists & Paragraphs) */}
                    <div
                      className="text-slate-300 text-sm leading-relaxed font-serif bg-slate-950/60 p-4 rounded-xl border border-slate-800/80"
                      dangerouslySetInnerHTML={{ __html: parsedHtml }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Form Modal */}
      <MessageFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingMessage(null);
        }}
        editMessage={editingMessage}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        message="確定要刪除此公告嗎？此操作無法復原。"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
