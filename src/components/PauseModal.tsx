import React from 'react';
import { Play, RotateCcw, Home, Volume2, Shield } from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onExit: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  onResume,
  onRestart,
  onExit,
  reducedMotion,
  onToggleReducedMotion,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in crt-overlay">
      <div className="w-full max-w-md bg-slate-900 border-4 border-amber-400 rounded-3xl p-6 shadow-2xl text-center flex flex-col items-center">
        <span className="font-arcade text-xs text-amber-400 tracking-widest uppercase">GAME PAUSED</span>
        <h3 className="font-cartoon text-3xl text-slate-100 my-2">TAKE A SNACK BREAK!</h3>

        <div className="w-full space-y-3 my-6">
          <button
            onClick={() => {
              sound.playJump();
              onResume();
            }}
            className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-slate-950 font-arcade text-xs font-bold rounded-2xl shadow-lg transition active:scale-95 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>RESUME (ESC / P)</span>
          </button>

          <button
            onClick={() => {
              sound.playJump();
              onRestart();
            }}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs rounded-2xl border border-slate-700 transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4 text-sky-400" />
            <span>RESTART LEVEL</span>
          </button>

          <button
            onClick={() => {
              sound.playBuriBuri();
              onExit();
            }}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs rounded-2xl border border-slate-700 transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4 text-pink-400" />
            <span>EXIT TO ARCADE HUB</span>
          </button>
        </div>

        {/* Accessibility Toggle */}
        <div className="w-full pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-sans text-slate-400">
          <span className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-purple-400" />
            Reduced Screen Shake:
          </span>
          <button
            onClick={onToggleReducedMotion}
            className={`px-3 py-1 rounded-xl font-arcade text-[10px] border transition ${
              reducedMotion
                ? 'bg-purple-950 border-purple-500 text-purple-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            {reducedMotion ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
    </div>
  );
};
