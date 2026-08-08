/**
 * @license
 * Apache-2.0
 * Dashboard Page - Three Column Grid Layout
 * Left: Message Board (25%)
 * Middle: Flight-log Progress (40%)
 * Right: Dual Mode Notes (35%)
 */

import React from 'react';
import { MessageBoard } from '../modules/MessageBoard/MessageBoard';
import { ProgressLog } from '../modules/ProgressLog/ProgressLog';
import { NoteModule } from '../modules/NoteModule/NoteModule';

export const Dashboard: React.FC = () => {
  return (
    <div className="w-full h-full p-4 lg:p-6 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 h-[calc(100vh-130px)] min-h-[700px]">
        {/* Left Column: Digital Message Board (25% ~ 3 cols on xl, 4 cols on md) */}
        <div className="md:col-span-4 xl:col-span-3 h-full">
          <MessageBoard />
        </div>

        {/* Middle Column: Flight Log Progress (40% ~ 5 cols on xl, 8 cols on md) */}
        <div className="md:col-span-8 xl:col-span-5 h-full">
          <ProgressLog />
        </div>

        {/* Right Column: Dual Mode Note Module (35% ~ 4 cols on xl, 12 cols on md) */}
        <div className="md:col-span-12 xl:col-span-4 h-full">
          <NoteModule />
        </div>
      </div>
    </div>
  );
};
