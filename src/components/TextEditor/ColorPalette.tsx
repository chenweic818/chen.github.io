/**
 * @license
 * Apache-2.0
 * Text Editor Color Palette & Highlighter Toolbar
 */

import React, { useState } from 'react';
import { Palette, Highlighter, Ban } from 'lucide-react';

interface ColorPaletteProps {
  onApplyColor: (color: string) => void;
  onApplyHighlight: (color: string) => void;
  activeColor: string;
  activeHighlight: string;
}

export const TEXT_COLORS = [
  { name: '雪白', hex: '#FFFFFF' },
  { name: '石墨黑', hex: '#1A202C' },
  { name: '琥珀金', hex: '#D69E2E' },
  { name: '珊瑚紅', hex: '#EF4444' },
  { name: '螢光藍', hex: '#00E5FF' },
  { name: '翡翠綠', hex: '#22C55E' },
  { name: '紫羅蘭', hex: '#A855F7' },
  { name: '褐棕色', hex: '#92400E' },
];

export const HIGHLIGHT_COLORS = [
  { name: '螢光黃', rgba: 'rgba(255, 235, 59, 0.6)' },
  { name: '螢光綠', rgba: 'rgba(118, 255, 3, 0.6)' },
  { name: '螢光粉', rgba: 'rgba(255, 105, 180, 0.6)' },
  { name: '螢光藍', rgba: 'rgba(0, 229, 255, 0.6)' },
];

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  onApplyColor,
  onApplyHighlight,
  activeColor,
  activeHighlight,
}) => {
  const [customHex, setCustomHex] = useState('#D69E2E');

  return (
    <div className="flex flex-wrap items-center gap-3 p-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs backdrop-blur-md">
      {/* Text Colors */}
      <div className="flex items-center space-x-1.5 pr-3 border-r border-slate-800">
        <Palette className="w-3.5 h-3.5 text-slate-400 mr-1" />
        <span className="text-slate-400 font-medium mr-1">字色:</span>
        <div className="flex items-center space-x-1">
          {TEXT_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              title={c.name}
              onClick={() => onApplyColor(c.hex)}
              className={`w-5 h-5 rounded-full border transition-transform hover:scale-110 ${
                activeColor === c.hex ? 'ring-2 ring-amber-400 scale-110 border-white' : 'border-slate-700'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
          {/* Custom Hex input */}
          <input
            type="color"
            value={customHex}
            onChange={(e) => {
              setCustomHex(e.target.value);
              onApplyColor(e.target.value);
            }}
            className="w-5 h-5 rounded-full bg-transparent border-0 cursor-pointer p-0"
            title="自訂顏色"
          />
        </div>
      </div>

      {/* Highlighters */}
      <div className="flex items-center space-x-1.5">
        <Highlighter className="w-3.5 h-3.5 text-slate-400 mr-1" />
        <span className="text-slate-400 font-medium mr-1">螢光筆:</span>
        <div className="flex items-center space-x-1">
          <button
            type="button"
            title="清除螢光筆"
            onClick={() => onApplyHighlight('transparent')}
            className={`w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center transition-transform hover:scale-110 ${
              activeHighlight === 'transparent' ? 'ring-2 ring-slate-400' : ''
            }`}
          >
            <Ban className="w-3 h-3 text-slate-500" />
          </button>

          {HIGHLIGHT_COLORS.map((h) => (
            <button
              key={h.rgba}
              type="button"
              title={h.name}
              onClick={() => onApplyHighlight(h.rgba)}
              className={`w-5 h-5 rounded-full border border-slate-600 transition-transform hover:scale-110 ${
                activeHighlight === h.rgba ? 'ring-2 ring-amber-400 scale-110' : ''
              }`}
              style={{ backgroundColor: h.rgba }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
