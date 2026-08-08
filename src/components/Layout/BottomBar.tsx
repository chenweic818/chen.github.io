/**
 * @license
 * Apache-2.0
 * Context-Aware Bottom Control Bar Component with Keyboard Shortcut Listeners
 */

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Plus, BookOpen, Code2, Download, Search, Play, Pause, RotateCcw, MessageSquarePlus, Eye } from 'lucide-react';
import { useNotes } from '../../contexts/NoteContext';
import { useTimer } from '../../contexts/TimerContext';

interface BottomBarProps {
  onOpenMessageModal: () => void;
  onOpenProgressModal: () => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({
  onOpenMessageModal,
  onOpenProgressModal,
}) => {
  const location = useLocation();
  const { createNote, isReadingMode, setIsReadingMode } = useNotes();
  const { isRunning, startTimer, pauseTimer, resetTimer } = useTimer();

  // Listen for global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl + N or Cmd + N
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        if (location.pathname === '/' || location.pathname === '/bulletin') {
          onOpenMessageModal();
        } else if (location.pathname === '/progress') {
          onOpenProgressModal();
        } else if (location.pathname === '/notes') {
          createNote('normal');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [location.pathname, onOpenMessageModal, onOpenProgressModal, createNote]);

  const path = location.pathname;

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 h-14 border-t border-white/10 bg-black/40 backdrop-blur-2xl flex items-center justify-between px-6">
      {/* Left Action Buttons */}
      <div className="flex gap-2 items-center">
        {path === '/' && (
          <>
            <button
              onClick={onOpenMessageModal}
              className="px-4 py-1.5 bg-[#D69E2E] text-[#1A202C] text-[10px] font-black uppercase rounded hover:bg-[#b88626] transition-colors flex items-center gap-1.5"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>＋ 新增訊息</span>
            </button>
            <button
              onClick={onOpenProgressModal}
              className="px-4 py-1.5 bg-white/10 text-white text-[10px] font-black uppercase rounded hover:bg-white/20 transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>＋ 新增進度</span>
            </button>
            <button
              onClick={() => createNote('normal')}
              className="px-4 py-1.5 bg-white/10 text-white text-[10px] font-black uppercase rounded hover:bg-white/20 transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>＋ 新增筆記</span>
            </button>
          </>
        )}

        {path === '/notes' && (
          <>
            <button
              onClick={() => createNote('normal')}
              className="px-4 py-1.5 bg-[#D69E2E] text-[#1A202C] text-[10px] font-black uppercase rounded hover:bg-[#b88626] transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>＋ 普通筆記</span>
            </button>
            <button
              onClick={() => createNote('code')}
              className="px-4 py-1.5 bg-white/10 text-white text-[10px] font-black uppercase rounded hover:bg-white/20 transition-colors flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>＋ 程式筆記</span>
            </button>
            <button
              onClick={() => setIsReadingMode(!isReadingMode)}
              className="px-4 py-1.5 bg-white/10 text-white text-[10px] font-black uppercase rounded hover:bg-white/20 transition-colors flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isReadingMode ? '退出閱讀' : '沉浸閱讀'}</span>
            </button>
          </>
        )}

        {path === '/progress' && (
          <button
            onClick={onOpenProgressModal}
            className="px-4 py-1.5 bg-[#D69E2E] text-[#1A202C] text-[10px] font-black uppercase rounded hover:bg-[#b88626] transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>＋ 快速紀錄</span>
          </button>
        )}

        {path === '/bulletin' && (
          <button
            onClick={onOpenMessageModal}
            className="px-4 py-1.5 bg-[#D69E2E] text-[#1A202C] text-[10px] font-black uppercase rounded hover:bg-[#b88626] transition-colors flex items-center gap-1.5"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>＋ 發布公告</span>
          </button>
        )}

        {path === '/pomodoro' && (
          <>
            <button
              onClick={isRunning ? pauseTimer : startTimer}
              className="px-4 py-1.5 bg-[#D69E2E] text-[#1A202C] text-[10px] font-black uppercase rounded hover:bg-[#b88626] transition-colors flex items-center gap-1.5"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? '暫停計時' : '開始專注'}</span>
            </button>
            <button
              onClick={resetTimer}
              className="px-4 py-1.5 bg-white/10 text-white text-[10px] font-black uppercase rounded hover:bg-white/20 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置</span>
            </button>
          </>
        )}
      </div>

      {/* Right System Info Metrics */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-[10px] text-white/30 uppercase">Keyboard Shortcut</span>
          <span className="text-[11px] font-mono text-white/70">Ctrl + N (New)</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-white/30 uppercase">System Status</span>
          <span className="text-[11px] font-mono text-green-400">ONLINE • 24.8 MB</span>
        </div>
        <div className="w-8 h-8 rounded-full border border-white/20 bg-gradient-to-tr from-[#D69E2E] to-amber-200 flex items-center justify-center text-[#1A202C] font-bold text-xs">
          S
        </div>
      </div>
    </footer>
  );
};
