/**
 * @license
 * Apache-2.0
 * Note Context - Dual Mode (Normal / Code Note) with Time Machine Versioning
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { NoteItem, NoteVersion } from '../types';
import { loadAppData, saveAppData } from '../utils/storage';
import { formatDateTime } from '../utils/timeUtils';

interface NoteContextType {
  notes: NoteItem[];
  activeNoteId: string | null;
  activeNote: NoteItem | null;
  activeTab: 'normal' | 'code';
  activeColor: string;
  activeHighlight: string;
  isReadingMode: boolean;
  setActiveTab: (tab: 'normal' | 'code') => void;
  setActiveNoteId: (id: string | null) => void;
  setActiveColor: (color: string) => void;
  setActiveHighlight: (color: string) => void;
  setIsReadingMode: (mode: boolean) => void;
  createNote: (type: 'normal' | 'code', title?: string, content?: string) => void;
  updateNoteContent: (id: string, content: string, createHistoryPoint?: boolean) => void;
  updateNoteTitle: (id: string, title: string) => void;
  deleteNote: (id: string) => void;
  restoreVersion: (id: string, versionId: string) => void;
  reorderNotes: (startIndex: number, endIndex: number) => void;
}

const NoteContext = createContext<NoteContextType | undefined>(undefined);

export const NoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<NoteItem[]>(() => loadAppData().notes);
  const [activeTab, setActiveTab] = useState<'normal' | 'code'>('normal');
  const [activeNoteId, setActiveNoteId] = useState<string | null>(() => {
    const defaultNormal = notes.find((n) => n.type === 'normal');
    return defaultNormal ? defaultNormal.id : notes[0]?.id || null;
  });
  const [activeColor, setActiveColor] = useState<string>('#FFFFFF');
  const [activeHighlight, setActiveHighlight] = useState<string>('transparent');
  const [isReadingMode, setIsReadingMode] = useState<boolean>(false);

  useEffect(() => {
    const currentData = loadAppData();
    saveAppData({ ...currentData, notes });
  }, [notes]);

  // Sync activeNoteId when tab changes if current activeNote doesn't match activeTab
  useEffect(() => {
    const currentNote = notes.find((n) => n.id === activeNoteId);
    if (!currentNote || currentNote.type !== activeTab) {
      const firstMatching = notes.find((n) => n.type === activeTab);
      if (firstMatching) {
        setActiveNoteId(firstMatching.id);
      }
    }
  }, [activeTab, notes, activeNoteId]);

  const activeNote = notes.find((n) => n.id === activeNoteId) || null;

  const createNote = (type: 'normal' | 'code', title = '新筆記', content = '') => {
    const defaultContent =
      content ||
      (type === 'normal'
        ? '<p>在此處寫下您的思考與筆記...</p>'
        : '// 在此處紀錄程式碼與解題邏輯\n```javascript\nconsole.log("Hello Synapse Hub");\n```');

    const newNote: NoteItem = {
      id: `note-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title,
      content: defaultContent,
      type,
      updatedAt: formatDateTime(new Date()),
      history: [],
    };

    setNotes((prev) => [newNote, ...prev]);
    setActiveTab(type);
    setActiveNoteId(newNote.id);
  };

  const updateNoteContent = (id: string, newContent: string, createHistoryPoint = false) => {
    setNotes((prev) =>
      prev.map((note) => {
        if (note.id !== id) return note;

        let updatedHistory = note.history || [];
        if (createHistoryPoint && note.content !== newContent) {
          const versionPoint: NoteVersion = {
            id: `ver-${Date.now()}`,
            content: note.content,
            timestamp: formatDateTime(new Date()),
          };
          // Keep max 5 previous versions
          updatedHistory = [versionPoint, ...updatedHistory].slice(0, 5);
        }

        return {
          ...note,
          content: newContent,
          updatedAt: formatDateTime(new Date()),
          history: updatedHistory,
        };
      })
    );
  };

  const updateNoteTitle = (id: string, newTitle: string) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, title: newTitle } : note))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => {
      const filtered = prev.filter((n) => n.id !== id);
      if (activeNoteId === id) {
        const nextNote = filtered.find((n) => n.type === activeTab) || filtered[0];
        setActiveNoteId(nextNote ? nextNote.id : null);
      }
      return filtered;
    });
  };

  const restoreVersion = (id: string, versionId: string) => {
    setNotes((prev) =>
      prev.map((note) => {
        if (note.id !== id) return note;
        const targetVer = note.history.find((v) => v.id === versionId);
        if (!targetVer) return note;

        const currentAsVersion: NoteVersion = {
          id: `ver-${Date.now()}`,
          content: note.content,
          timestamp: formatDateTime(new Date()),
        };

        return {
          ...note,
          content: targetVer.content,
          updatedAt: formatDateTime(new Date()),
          history: [currentAsVersion, ...note.history.filter((v) => v.id !== versionId)].slice(0, 5),
        };
      })
    );
  };

  const reorderNotes = (startIndex: number, endIndex: number) => {
    setNotes((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        activeNoteId,
        activeNote,
        activeTab,
        activeColor,
        activeHighlight,
        isReadingMode,
        setActiveTab,
        setActiveNoteId,
        setActiveColor,
        setActiveHighlight,
        setIsReadingMode,
        createNote,
        updateNoteContent,
        updateNoteTitle,
        deleteNote,
        restoreVersion,
        reorderNotes,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};

export const useNotes = (): NoteContextType => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error('useNotes must be used within a NoteProvider');
  }
  return context;
};
