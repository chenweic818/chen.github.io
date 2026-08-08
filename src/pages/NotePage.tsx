/**
 * @license
 * Apache-2.0
 * Dedicated Full Note Workspace Page
 */

import React from 'react';
import { NoteModule } from '../modules/NoteModule/NoteModule';

export const NotePage: React.FC = () => {
  return (
    <div className="w-full h-full p-4 lg:p-6 pb-20">
      <div className="max-w-6xl mx-auto h-[calc(100vh-130px)] min-h-[650px]">
        <NoteModule />
      </div>
    </div>
  );
};
