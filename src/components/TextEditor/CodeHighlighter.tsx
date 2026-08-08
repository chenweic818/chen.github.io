/**
 * @license
 * Apache-2.0
 * Code Block Formatter with Line Numbers & One-Click Copy Button
 */

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'code' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className="relative my-4 rounded-xl border border-slate-800 bg-[#0D1117] overflow-hidden shadow-2xl font-mono text-xs sm:text-sm">
      {/* Code Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 text-slate-400">
        <span className="text-xs font-mono text-amber-400/90 tracking-wider uppercase">
          {language || 'code'}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1.5 px-2.5 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700/60"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">已複製！</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>複製</span>
            </>
          )}
        </button>
      </div>

      {/* Code Lines with Line Numbers */}
      <div className="p-4 overflow-x-auto custom-scrollbar flex">
        {/* Line Numbers Column */}
        <div className="select-none text-[#8B949E] text-right pr-4 font-mono border-r border-slate-800 mr-4 flex flex-col space-y-1">
          {lines.map((_, idx) => (
            <span key={idx}>{idx + 1}</span>
          ))}
        </div>

        {/* Code Content Column */}
        <pre className="text-[#C9D1D9] font-mono leading-relaxed overflow-x-auto flex-1">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="hover:bg-slate-800/30 px-1 rounded transition-colors">
                {line || ' '}
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};
