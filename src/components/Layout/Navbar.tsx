/**
 * @license
 * Apache-2.0
 * Navigation Bar Component with Sticky Placement, System Clock, Ticker & Glow Tabs
 */

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LiveClock } from '../Common/LiveClock';
import { useMessages } from '../../contexts/MessageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Sun, Moon, Menu, X, BookOpen, Clock, BarChart3, Bell, LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { latestMessage } = useMessages();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const marqueeText = latestMessage
    ? `【${latestMessage.category}】${latestMessage.title} — ${latestMessage.content.replace(/\n/g, ' ')}`
    : '歡迎使用智匯中樞（Synapse Hub），願知識與你同行。';

  const navItems = [
    { path: '/', label: '首頁', icon: LayoutDashboard },
    { path: '/notes', label: '筆記專區', icon: BookOpen },
    { path: '/pomodoro', label: '番茄鐘', icon: Clock },
    { path: '/progress', label: '學習進度', icon: BarChart3 },
    { path: '/bulletin', label: '最新公告', icon: Bell },
  ];

  return (
    <header className="sticky top-0 z-[1000] h-16 w-full bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-2xl flex items-center justify-between px-6">
      {/* Left: Brand Title & Live System Clock */}
      <div className="flex items-center gap-4 shrink-0">
        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="text-[#D69E2E] font-bold text-xl tracking-tighter">SYNAPSE HUB</span>
        </NavLink>
        <div className="h-8 w-px bg-white/10 mx-1 hidden sm:block"></div>
        <div className="hidden sm:block font-mono text-sm tracking-widest text-white/80">
          <LiveClock showDate={true} showSeconds={true} className="text-xs sm:text-sm text-white/80" />
        </div>
      </div>

      {/* Middle: Live Marquee Announcement Ticker */}
      <div className="hidden md:flex flex-1 max-w-xl px-6 overflow-hidden">
        <div className="bg-black/20 rounded py-1 px-4 border border-white/5 whitespace-nowrap overflow-hidden w-full flex items-center">
          <div className="animate-marquee inline-block text-xs text-[#D69E2E] font-medium tracking-wide">
            {marqueeText} &nbsp;&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;&nbsp; {marqueeText}
          </div>
        </div>
      </div>

      {/* Right: Navigation Tabs & Theme Switcher */}
      <div className="hidden lg:flex items-center gap-6 text-xs font-semibold uppercase tracking-widest">
        {navItems.map((item) => {
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-white border-b-2 border-[#D69E2E] pb-1 shadow-[0_4px_10px_rgba(214,158,46,0.3)]'
                  : 'text-white/50 hover:text-white transition-colors'
              }
            >
              {item.label}
            </NavLink>
          );
        })}

        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? '切換至日間模式' : '切換至夜間模式'}
          className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-[#D69E2E] hover:text-white transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-cyan-400" />}
        </button>
      </div>

      {/* Mobile Actions */}
      <div className="flex items-center space-x-2 lg:hidden">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-cyan-400" />}
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 p-4 space-y-3 lg:hidden shadow-2xl animate-fadeIn">
          <div className="pb-2 border-b border-slate-800">
            <LiveClock showDate={true} showSeconds={true} className="text-xs" />
          </div>

          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-3 transition-colors ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold'
                        : 'text-slate-300 hover:bg-slate-900'
                    }`
                  }
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
