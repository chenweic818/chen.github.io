/**
 * @license
 * Apache-2.0
 * Code Note Editor Component - Hybrid Code Blocks with Line Numbers & One-Click Copy
 */

import React, { useState } from 'react';
import { useNotes } from '../../contexts/NoteContext';
import { NoteItem } from '../../types';
import { CodeBlock } from '../../components/TextEditor/CodeHighlighter';
import { History, Code2, Eye, Edit3 } from 'lucide-react';

interface CodeNoteEditorProps {
  note: NoteItem;
  onOpenHistory: () => void;
}

export const CodeNoteEditor: React.FC<CodeNoteEditorProps> = ({
  note,
  onOpenHistory,
}) => {
  const { updateNoteContent, updateNoteTitle } = useNotes();
  const [viewMode, setViewMode] = useState<'split' | 'edit' | 'preview'>('split');

  // Parses markdown content into text paragraphs and CodeBlock items
  const renderHybridContent = (rawText: string) => {
    if (!rawText) return null;

    const parts = rawText.split(/```/g);
    return parts.map((part, index) => {
      // Odd indices are code blocks
      if (index % 2 === 1) {
        const lines = part.trim().split('\n');
        const language = lines[0]?.match(/^[a-zA-Z0-9_-]+$/) ? lines[0] : 'code';
        const codeContent = language === lines[0] ? lines.slice(1).join('\n') : part.trim();

        return <CodeBlock key={index} code={codeContent} language={language} />;
      } else {
        // Normal text block
        return (
          <div
            key={index}
            className="text-slate-300 text-sm leading-relaxed my-2 whitespace-pre-wrap font-serif"
          >
            {part}
          </div>
        );
      }
    });
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Title & Actions Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <input
          type="text"
          value={note.title}
          onChange={(e) => updateNoteTitle(note.id, e.target.value)}
          placeholder="請輸入程式筆記標題..."
          className="bg-transparent text-lg font-serif font-bold text-cyan-200 focus:outline-none w-full mr-2"
        />

        <div className="flex items-center space-x-2 shrink-0">
          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-0.5 text-xs">
            <button
              onClick={() => setViewMode('edit')}
              className={`px-2 py-1 rounded-md transition-colors flex items-center space-x-1 ${
                viewMode === 'edit' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400'
              }`}
            >
              <Edit3 className="w-3 h-3" />
              <span>編輯</span>
            </button>
            <button
              onClick={() => setViewMode('split')}
              className={`px-2 py-1 rounded-md transition-colors flex items-center space-x-1 ${
                viewMode === 'split' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400'
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>對照</span>
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-2 py-1 rounded-md transition-colors flex items-center space-x-1 ${
                viewMode === 'preview' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400'
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>預覽</span>
            </button>
          </div>

          <button
            onClick={onOpenHistory}
            title="時光機版本復原"
            className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition-colors flex items-center space-x-1 text-xs"
          >
            <History className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Workspace (Split, Edit, or Preview) */}
      <div className="flex-1 min-h-[260px] grid grid-cols-1 md:grid-cols-2 gap-3 overflow-hidden">
        {/* Code Markdown Source Input */}
        {(viewMode === 'edit' || viewMode === 'split') && (
          <div
            className={`flex flex-col bg-slate-950/80 border border-slate-800 rounded-xl p-3 ${
              viewMode === 'edit' ? 'md:col-span-2' : ''
            }`}
          >
            <div className="text-[11px] font-mono text-cyan-400 mb-1 flex items-center justify-between">
              <span>Markdown 混合輸入區 (使用 ``` 包裹程式碼區塊)</span>
            </div>
            <textarea
              value={note.content}
              onChange={(e) => updateNoteContent(note.id, e.target.value, false)}
              onBlur={(e) => updateNoteContent(note.id, e.target.value, true)}
              placeholder="輸入文字或程式碼...&#10;```javascript&#10;const x = 10;&#10;```"
              className="w-full flex-1 bg-transparent text-slate-200 font-mono text-xs leading-relaxed focus:outline-none resize-none custom-scrollbar"
            />
          </div>
        )}

        {/* Live Hybrid Rendered Code View */}
        {(viewMode === 'preview' || viewMode === 'split') && (
          <div
            className={`flex flex-col bg-slate-950/90 border border-slate-800 rounded-xl p-4 overflow-y-auto custom-scrollbar ${
              viewMode === 'preview' ? 'md:col-span-2' : ''
            }`}
          >
            <div className="text-[11px] font-mono text-amber-400 mb-2 pb-1 border-b border-slate-800/80">
              即時渲染成果 (含行號與一鍵複製)
            </div>
            <div className="flex-1">{renderHybridContent(note.content)}</div>
          </div>
        )}
      </div>
    </div>
  );
};
