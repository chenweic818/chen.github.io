/**
 * @license
 * Apache-2.0
 * Synchronized Global Clock Context
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

interface GlobalClockContextType {
  currentTime: Date;
  formattedDateTime: string;
  formattedTimeOnly: string;
  formattedDateOnly: string;
}

const GlobalClockContext = createContext<GlobalClockContextType | undefined>(undefined);

export const GlobalClockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const year = currentTime.getFullYear();
  const month = String(currentTime.getMonth() + 1).padStart(2, '0');
  const day = String(currentTime.getDate()).padStart(2, '0');
  const hours = String(currentTime.getHours()).padStart(2, '0');
  const mins = String(currentTime.getMinutes()).padStart(2, '0');
  const secs = String(currentTime.getSeconds()).padStart(2, '0');

  const formattedDateTime = `${year}-${month}-${day} ${hours}:${mins}:${secs}`;
  const formattedTimeOnly = `${hours}:${mins}:${secs}`;
  const formattedDateOnly = `${year}-${month}-${day}`;

  return (
    <GlobalClockContext.Provider
      value={{
        currentTime,
        formattedDateTime,
        formattedTimeOnly,
        formattedDateOnly,
      }}
    >
      {children}
    </GlobalClockContext.Provider>
  );
};

export const useGlobalClock = (): GlobalClockContextType => {
  const context = useContext(GlobalClockContext);
  if (!context) {
    throw new Error('useGlobalClock must be used within a GlobalClockProvider');
  }
  return context;
};
