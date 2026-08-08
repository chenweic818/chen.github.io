/**
 * @license
 * Apache-2.0
 * Message Create / Edit Form Modal
 */

import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/Common/Modal';
import { MessageItem, CategoryType } from '../../types';
import { useMessages } from '../../contexts/MessageContext';

interface MessageFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editMessage?: MessageItem | null;
}

const CATEGORIES: CategoryType[] = ['重要', '一般', '活動', '講義', '維護'];

export const MessageFormModal: React.FC<MessageFormModalProps> = ({
  isOpen,
  onClose,
  editMessage,
}) => {
  const { addMessage, updateMessage } = useMessages();
  const [category, setCategory] = useState<CategoryType>('一般');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editMessage) {
      setCategory(editMessage.category);
      setTitle(editMessage.title);
      setContent(editMessage.content);
    } else {
      setCategory('一般');
      setTitle('');
      setContent('');
    }
    setError('');
  }, [editMessage, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('請輸入訊息標題');
      return;
    }
    if (!content.trim()) {
      setError('請輸入訊息內容');
      return;
    }

    if (editMessage) {
      updateMessage(editMessage.id, {
        category,
        title: title.trim(),
        content: content.trim(),
      });
    } else {
      addMessage({
        category,
        title: title.trim(),
        content: content.trim(),
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editMessage ? '編輯訊息' : '新增即時訊息'}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-xl">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">訊息類別</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryType)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-500"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">訊息標題</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：本週課堂練習要點..."
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-400">訊息內容</label>
            <span className="text-[11px] text-amber-400/80 font-mono">
              提示：開頭輸入 - 或 * 可自動生成項目符號清單
            </span>
          </div>
          <textarea
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="請輸入詳細內容...&#10;- 第一點說明&#10;- 第二點說明"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-500 custom-scrollbar font-serif leading-relaxed"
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
            className="px-5 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-lg shadow-amber-900/20 active:scale-95"
          >
            {editMessage ? '更新儲存' : '確認發布'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
