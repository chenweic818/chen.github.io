/**
 * @license
 * Apache-2.0
 * Normal Note Editor Component with ContentEditable, Color Palette, and Reading Mode
 */

import React, { useRef, useEffect } from 'react';
import { useNotes } from '../../contexts/NoteContext';
import { ColorPalette } from '../../components/TextEditor/ColorPalette';
import { NoteItem } from '../../types';
import { History, Eye, EyeOff } from 'lucide-react';

interface NormalNoteEditorProps {
  note: NoteItem;
  onOpenHistory: () => void;
}

export const NormalNoteEditor: React.FC<NormalNoteEditorProps> = ({
  note,
  onOpenHistory,
}) => {
  const {
    updateNoteContent,
    updateNoteTitle,
    activeColor,
    activeHighlight,
    setActiveColor,
    setActiveHighlight,
    isReadingMode,
    setIsReadingMode,
  } = useNotes();

  const editorRef = useRef<HTMLDivElement>(null);

  // Sync editor content when note changes
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== note.content) {
      editorRef.current.innerHTML = note.content;
    }
  }, [note.id]);

  const handleInput = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      updateNoteContent(note.id, html, false);
    }
  };

  const handleBlur = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      updateNoteContent(note.id, html, true); // Create history snapshot on blur
    }
  };

  // Apply text color or highlighter to current selection
  const applyColor = (color: string) => {
    setActiveColor(color);
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);
    if (range.collapsed) return;

    const span = document.createElement('span');
    span.style.color = color;
    range.surroundContents(span);
    handleInput();
  };

  const applyHighlight = (rgbaColor: string) => {
    setActiveHighlight(rgbaColor);
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);
    if (range.collapsed) return;

    const span = document.createElement('span');
    if (rgbaColor === 'transparent') {
      span.style.backgroundColor = 'transparent';
    } else {
      span.style.backgroundColor = rgbaColor;
      span.style.padding = '0 2px';
      span.style.borderRadius = '2px';
    }
    range.surroundContents(span);
    handleInput();
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Title & Actions Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <input
          type="text"
          value={note.title}
          onChange={(e) => updateNoteTitle(note.id, e.target.value)}
          placeholder="請輸入筆記標題..."
          className="bg-transparent text-lg font-serif font-bold text-amber-200 focus:outline-none w-full mr-2"
        />

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={onOpenHistory}
            title="時光機版本復原"
            className="p-1.5 text-slate-400 hover:text-amber-300 hover:bg-slate-800 rounded-lg transition-colors flex items-center space-x-1 text-xs"
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline font-mono">
              ({note.history?.length || 0})
            </span>
          </button>

          <button
            onClick={() => setIsReadingMode(!isReadingMode)}
            title={isReadingMode ? '退出沉浸閱讀' : '進入沉浸閱讀模式'}
            className={`p-1.5 rounded-lg text-xs flex items-center space-x-1 transition-colors ${
              isReadingMode
                ? 'bg-amber-400 text-slate-950 font-semibold'
                : 'text-slate-400 hover:text-amber-300 hover:bg-slate-800'
            }`}
          >
            {isReadingMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Editor Toolbar (Hidden in Reading Mode) */}
      {!isReadingMode && (
        <ColorPalette
          onApplyColor={applyColor}
          onApplyHighlight={applyHighlight}
          activeColor={activeColor}
          activeHighlight={activeHighlight}
        />
      )}

      {/* Editor Main Content Area */}
      <div
        className={`flex-1 overflow-y-auto rounded-xl p-4 transition-all custom-scrollbar font-serif ${
          isReadingMode
            ? 'bg-[#F6E3C5] text-[#1A202C] text-base leading-[1.8] p-6 shadow-inner max-w-3xl mx-auto border border-amber-900/20'
            : 'bg-slate-950/70 text-slate-200 text-sm leading-relaxed border border-slate-800/80'
        }`}
      >
        <div
          ref={editorRef}
          contentEditable={!isReadingMode}
          onInput={handleInput}
          onBlur={handleBlur}
          className="focus:outline-none min-h-[220px]"
        />
      </div>
    </div>
  );
};
