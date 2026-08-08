/**
 * @license
 * Apache-2.0
 * Progress Context - Flight-log Style Progress Records
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProgressEntry } from '../types';
import { loadAppData, saveAppData } from '../utils/storage';
import { alignToHalfHour, formatDateOnly } from '../utils/timeUtils';
import { extractKeywords } from '../utils/sanitizer';

interface ProgressContextType {
  progressList: ProgressEntry[];
  selectedDate: string;
  searchQuery: string;
  selectedTag: string | null;
  setSelectedDate: (date: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedTag: (tag: string | null) => void;
  addEntry: (timeStr: string, content: string, category?: string) => void;
  updateEntry: (id: string, newContent: string, timeStr?: string) => void;
  deleteEntry: (id: string) => void;
  tagCloud: { tag: string; count: number }[];
  filteredEntries: ProgressEntry[];
  exportData: (format: 'csv' | 'txt') => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progressList, setProgressList] = useState<ProgressEntry[]>(() => loadAppData().progress);
  const [selectedDate, setSelectedDate] = useState<string>(formatDateOnly());
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    const currentData = loadAppData();
    saveAppData({ ...currentData, progress: progressList });
  }, [progressList]);

  const addEntry = (timeStr: string, content: string, category: string = '一般進度') => {
    if (!content.trim()) return;
    const alignedTime = alignToHalfHour(timeStr);
    const tags = extractKeywords(content);

    const newEntry: ProgressEntry = {
      id: `prog-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      time: alignedTime,
      content: content.trim(),
      category,
      tags,
      createdAt: new Date().toISOString(),
    };

    setProgressList((prev) => [newEntry, ...prev]);
  };

  const updateEntry = (id: string, newContent: string, timeStr?: string) => {
    setProgressList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updatedTime = timeStr ? alignToHalfHour(timeStr) : item.time;
          const tags = extractKeywords(newContent);
          return {
            ...item,
            content: newContent,
            time: updatedTime,
            tags,
          };
        }
        return item;
      })
    );
  };

  const deleteEntry = (id: string) => {
    setProgressList((prev) => prev.filter((item) => item.id !== id));
  };

  // Compute tag cloud across all entries
  const tagCloud = React.useMemo(() => {
    const tagMap: Record<string, number> = {};
    progressList.forEach((entry) => {
      entry.tags?.forEach((tag) => {
        tagMap[tag] = (tagMap[tag] || 0) + 1;
      });
    });
    return Object.entries(tagMap)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);
  }, [progressList]);

  // Compute filtered list based on date, search query, and tag filter
  const filteredEntries = React.useMemo(() => {
    return progressList.filter((entry) => {
      // Date matching if date filter is active (entry.time starts with YYYY-MM-DD)
      const matchesDate = !selectedDate || entry.time.startsWith(selectedDate);
      // Tag filter
      const matchesTag = !selectedTag || entry.tags?.includes(selectedTag);
      // Search query filter
      const matchesQuery =
        !searchQuery ||
        entry.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.time.includes(searchQuery);

      return matchesDate && matchesTag && matchesQuery;
    });
  }, [progressList, selectedDate, selectedTag, searchQuery]);

  const exportData = (format: 'csv' | 'txt') => {
    let content = '';
    const itemsToExport = filteredEntries;

    if (format === 'csv') {
      content = '時間,類別,進度內容\n';
      itemsToExport.forEach((item) => {
        const escapedContent = `"${item.content.replace(/"/g, '""')}"`;
        content += `${item.time},${item.category || ''},${escapedContent}\n`;
      });
    } else {
      content = `智匯中樞 - 學習進度紀錄匯出 (${new Date().toLocaleDateString()})\n\n`;
      itemsToExport.forEach((item) => {
        content += `[${item.time}] ${item.category ? `[${item.category}] ` : ''}${item.content}\n`;
      });
    }

    const blob = new Blob([content], { type: format === 'csv' ? 'text/csv;charset=utf-8;' : 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `synapse_progress_log_${Date.now()}.${format}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <ProgressContext.Provider
      value={{
        progressList,
        selectedDate,
        searchQuery,
        selectedTag,
        setSelectedDate,
        setSearchQuery,
        setSelectedTag,
        addEntry,
        updateEntry,
        deleteEntry,
        tagCloud,
        filteredEntries,
        exportData,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = (): ProgressContextType => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
