/**
 * @license
 * Apache-2.0
 * Message Board Column Component (Left Column Widget)
 */

import React, { useState } from 'react';
import { useMessages } from '../../contexts/MessageContext';
import { MessageItem } from '../../types';
import { MessageDetailModal, CATEGORY_COLORS } from './MessageDetailModal';
import { MessageFormModal } from './MessageFormModal';
import { ConfirmDialog } from '../../components/Common/ConfirmDialog';
import { Radio, Plus, Edit2, Trash2, Tag, ChevronRight } from 'lucide-react';
import { LiveClock } from '../../components/Common/LiveClock';

export const MessageBoard: React.FC = () => {
  const { messages, deleteMessage } = useMessages();
  const [selectedMessage, setSelectedMessage] = useState<MessageItem | null>(null);
  const [editingMessage, setEditingMessage] = useState<MessageItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      deleteMessage(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white/5 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl relative overflow-hidden">
      {/* Top Header */}
      <div className="p-4 border-b border-white/10 flex justify-between items-center">
        <h2 className="font-semibold text-sm flex items-center gap-2 text-white">
          <span className="w-2 h-2 bg-[#D69E2E] rounded-full shadow-[0_0_8px_rgba(214,158,46,0.8)]"></span>
          <span>數位消息網</span>
        </h2>

        <div className="flex items-center space-x-2">
          <LiveClock showDate={false} showSeconds={false} className="font-mono text-[10px] text-white/40" />
          <button
            onClick={() => {
              setEditingMessage(null);
              setIsFormOpen(true);
            }}
            title="新增訊息"
            className="p-1 rounded-md bg-white/5 text-[#D69E2E] hover:bg-white/10 transition-colors border border-white/10"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar max-h-[calc(100vh-220px)] min-h-[300px]">
        {messages.length === 0 ? (
          <div className="text-center py-12 text-white/40 text-xs">
            目前尚無訊息公告
          </div>
        ) : (
          messages.map((msg) => {
            const categoryStyle = CATEGORY_COLORS[msg.category] || CATEGORY_COLORS['一般'];
            return (
              <div
                key={msg.id}
                onClick={() => setSelectedMessage(msg)}
                className="group relative p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg transition-all cursor-pointer shadow-sm"
              >
                <div className="flex justify-between items-center mb-1">
                  <span
                    className={`text-[10px] px-2 py-0.5 border rounded uppercase font-bold ${categoryStyle}`}
                  >
                    {msg.category}
                  </span>

                  <span className="text-[10px] text-white/40 font-mono">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <h3 className="text-xs font-medium text-slate-200 group-hover:text-[#D69E2E] line-clamp-2 leading-snug mb-1.5 transition-colors">
                  {msg.title}
                </h3>

                <div className="flex items-center justify-between text-[10px] text-white/40 pt-1 border-t border-white/5">
                  <span className="font-mono">
                    {new Date(msg.timestamp).toLocaleDateString()}
                  </span>

                  <div className="flex items-center space-x-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingMessage(msg);
                        setIsFormOpen(true);
                      }}
                      title="編輯訊息"
                      className="p-1 text-white/40 hover:text-[#D69E2E] transition-colors"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTargetId(msg.id);
                      }}
                      title="刪除訊息"
                      className="p-1 text-white/40 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    <ChevronRight className="w-3 h-3 text-white/30 group-hover:text-[#D69E2E] transition-colors" />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Detail Modal */}
      <MessageDetailModal
        isOpen={!!selectedMessage}
        onClose={() => setSelectedMessage(null)}
        message={selectedMessage}
      />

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
        message="確定要永久刪除此訊息嗎？此操作無法復原。"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
