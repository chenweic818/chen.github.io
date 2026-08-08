/**
 * @license
 * Apache-2.0
 * Time Machine Note Version History Modal
 */

import React from 'react';
import { Modal } from '../../components/Common/Modal';
import { NoteItem, NoteVersion } from '../../types';
import { useNotes } from '../../contexts/NoteContext';
import { History, RotateCcw } from 'lucide-react';

interface NoteHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  note: NoteItem | null;
}

export const NoteHistoryModal: React.FC<NoteHistoryModalProps> = ({
  isOpen,
  onClose,
  note,
}) => {
  const { restoreVersion } = useNotes();

  if (!note) return null;

  const handleRestore = (versionId: string) => {
    restoreVersion(note.id, versionId);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="時光機 - 筆記歷史版本復原" maxWidth="max-w-2xl">
      <div className="space-y-4">
        <p className="text-xs text-slate-400">
          系統為您自動保留最多 5 個變更版本的歷史快照。選擇欲復原之版本：
        </p>

        {note.history.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-sm italic border border-slate-800 rounded-xl">
            此筆記目前尚無更早之歷史版本紀錄。
          </div>
        ) : (
          <div className="space-y-3">
            {note.history.map((ver) => (
              <div
                key={ver.id}
                className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2 hover:border-amber-500/40 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
                  <div className="flex items-center space-x-1.5 text-amber-400 font-mono">
                    <History className="w-3.5 h-3.5" />
                    <span>{ver.timestamp}</span>
                  </div>

                  <button
                    onClick={() => handleRestore(ver.id)}
                    className="flex items-center space-x-1 px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-medium transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>復原至此版本</span>
                  </button>
                </div>

                <div
                  className="text-xs text-slate-300 font-serif max-h-32 overflow-y-auto custom-scrollbar p-2 bg-slate-900/60 rounded"
                  dangerouslySetInnerHTML={{ __html: ver.content }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
};
