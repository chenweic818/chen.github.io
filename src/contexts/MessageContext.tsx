/**
 * @license
 * Apache-2.0
 * Message Context - Digital Message Board State Management
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MessageItem, CategoryType } from '../types';
import { loadAppData, saveAppData } from '../utils/storage';

interface MessageContextType {
  messages: MessageItem[];
  latestMessage: MessageItem | null;
  addMessage: (msg: Omit<MessageItem, 'id' | 'timestamp'>) => void;
  updateMessage: (id: string, updated: Partial<MessageItem>) => void;
  deleteMessage: (id: string) => void;
  getMessageById: (id: string) => MessageItem | undefined;
}

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<MessageItem[]>(() => loadAppData().messages);

  useEffect(() => {
    const currentData = loadAppData();
    saveAppData({ ...currentData, messages });
  }, [messages]);

  const latestMessage = messages.length > 0 ? messages[0] : null;

  const addMessage = (msgData: Omit<MessageItem, 'id' | 'timestamp'>) => {
    const newMsg: MessageItem = {
      ...msgData,
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [newMsg, ...prev]);
  };

  const updateMessage = (id: string, updated: Partial<MessageItem>) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, ...updated } : msg))
    );
  };

  const deleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  const getMessageById = (id: string) => {
    return messages.find((msg) => msg.id === id);
  };

  return (
    <MessageContext.Provider
      value={{
        messages,
        latestMessage,
        addMessage,
        updateMessage,
        deleteMessage,
        getMessageById,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};

export const useMessages = (): MessageContextType => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessages must be used within a MessageProvider');
  }
  return context;
};
