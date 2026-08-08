/**
 * @license
 * Apache-2.0
 * Live System Clock Component
 */

import React from 'react';
import { useGlobalClock } from '../../contexts/GlobalClockContext';

interface LiveClockProps {
  showDate?: boolean;
  showSeconds?: boolean;
  className?: string;
}

export const LiveClock: React.FC<LiveClockProps> = ({
  showDate = true,
  showSeconds = true,
  className = '',
}) => {
  const { formattedDateTime, formattedTimeOnly, formattedDateOnly } = useGlobalClock();

  return (
    <div
      className={`font-mono text-amber-300 tracking-wider flex items-center space-x-1 select-none ${className}`}
    >
      <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1"></span>
      <span>
        {showDate && showSeconds
          ? formattedDateTime
          : !showDate && showSeconds
          ? formattedTimeOnly
          : showDate && !showSeconds
          ? `${formattedDateOnly} ${formattedTimeOnly.substring(0, 5)}`
          : formattedTimeOnly.substring(0, 5)}
      </span>
    </div>
  );
};
