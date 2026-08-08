/**
 * @license
 * Apache-2.0
 * 智匯中樞 (Synapse Hub) - Main Application Entry & Context Root
 */

import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalClockProvider } from './contexts/GlobalClockContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { MessageProvider } from './contexts/MessageContext';
import { ProgressProvider } from './contexts/ProgressContext';
import { NoteProvider } from './contexts/NoteContext';
import { TimerProvider } from './contexts/TimerContext';

import { Navbar } from './components/Layout/Navbar';
import { BottomBar } from './components/Layout/BottomBar';
import { BackgroundGrid } from './components/Common/BackgroundGrid';

import { Dashboard } from './pages/Dashboard';
import { NotePage } from './pages/NotePage';
import { PomodoroPage } from './pages/PomodoroPage';
import { ProgressPage } from './pages/ProgressPage';
import { BulletinPage } from './pages/BulletinPage';

import { MessageFormModal } from './modules/MessageBoard/MessageFormModal';
import { ProgressFormModal } from './modules/ProgressLog/ProgressFormModal';

function AppContent() {
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-[#1A202C] text-slate-100 flex flex-col font-sans relative selection:bg-amber-400 selection:text-slate-950 transition-colors duration-300">
        <BackgroundGrid />
        <Navbar />

        <main className="flex-1 relative z-10 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/notes" element={<NotePage />} />
            <Route path="/pomodoro" element={<PomodoroPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/bulletin" element={<BulletinPage />} />
          </Routes>
        </main>

        <BottomBar
          onOpenMessageModal={() => setIsMessageModalOpen(true)}
          onOpenProgressModal={() => setIsProgressModalOpen(true)}
        />

        {/* Global Modal Hosts */}
        <MessageFormModal
          isOpen={isMessageModalOpen}
          onClose={() => setIsMessageModalOpen(false)}
        />

        <ProgressFormModal
          isOpen={isProgressModalOpen}
          onClose={() => setIsProgressModalOpen(false)}
        />
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <GlobalClockProvider>
        <MessageProvider>
          <ProgressProvider>
            <NoteProvider>
              <TimerProvider>
                <AppContent />
              </TimerProvider>
            </NoteProvider>
          </ProgressProvider>
        </MessageProvider>
      </GlobalClockProvider>
    </ThemeProvider>
  );
}
