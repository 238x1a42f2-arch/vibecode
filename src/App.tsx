/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#0ff] font-mono selection:bg-[#f0f] selection:text-black overflow-hidden relative crt-flicker">
      {/* Glitch Effects */}
      <div className="static-noise" />
      <div className="scanline" />

      {/* Header */}
      <header className="relative z-10 w-full p-4 flex justify-between items-center border-b-4 border-[#f0f] bg-black">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-[#0ff] animate-ping" style={{ animationDuration: '2s' }} />
          <h1 className="text-4xl font-black tracking-tighter glitch-text" data-text="SYS.OP // SNAKE_PROTOCOL">
            SYS.OP // SNAKE_PROTOCOL
          </h1>
        </div>
        <div className="hidden md:flex flex-col items-end text-sm text-[#f0f]">
          <span className="animate-pulse">STATUS: CORRUPTED</span>
          <span>UPLINK: ESTABLISHED</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center lg:items-start lg:justify-between max-w-7xl mx-auto p-4 lg:p-8 gap-8 min-h-[calc(100vh-88px)]">
        
        {/* Center/Left Panel: Game */}
        <div className="w-full flex-1 flex justify-center">
          <SnakeGame />
        </div>

        {/* Right/Top Panel: Music Player */}
        <div className="w-full lg:w-auto flex justify-center lg:justify-end lg:sticky lg:top-8">
          <MusicPlayer />
        </div>

      </main>
    </div>
  );
}
