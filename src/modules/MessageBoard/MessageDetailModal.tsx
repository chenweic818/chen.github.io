/**
 * @license
 * Apache-2.0
 * Message Detail Modal with Bullet List Parsing & XSS Protection
 */

import React from 'react';
import { Modal } from '../../components/Common/Modal';
import { MessageItem } from '../../types';
import { parseMessageContent } from '../../utils/sanitizer';
import { Clock, Tag } from 'lucide-react';

interface MessageDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: MessageItem | null;
}

export const CATEGORY_COLORS: Record<string, string> = {
  重要: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  一般: 'bg-slate-800 text-slate-300 border-slate-700',
  活動: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  講義: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  維護: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
};

export const MessageDetailModal: React.FC<MessageDetailModalProps> = ({
  isOpen,
  onClose,
  message,
}) => {
  if (!message) return null;

  const categoryStyle = CATEGORY_COLORS[message.category] || CATEGORY_COLORS['一般'];
  const formattedHtml = parseMessageContent(message.content);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="訊息詳細資訊" maxWidth="max-w-2xl">
      <div className="space-y-4">
        {/* Category & Time Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <span
            className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold border ${categoryStyle}`}
          >
            <Tag className="w-3 h-3" />
            <span>{message.category}</span>
          </span>

          <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{new Date(message.timestamp).toLocaleString()}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-serif font-bold text-amber-100 leading-snug">
          {message.title}
        </h3>

        {/* Content with parsed bullet points & HTML */}
        <div
          className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 font-serif"
          dangerouslySetInnerHTML={{ __html: formattedHtml }}
        />
      </div>
    </Modal>
  );
};
