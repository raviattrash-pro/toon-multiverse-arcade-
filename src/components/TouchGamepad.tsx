import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';

interface GamepadProps {
  onPress: (action: string) => void;
  onRelease: (action: string) => void;
  button1Label?: string;
  button2Label?: string;
  button3Label?: string;
  showDpad?: boolean;
}

export const TouchGamepad: React.FC<GamepadProps> = ({
  onPress,
  onRelease,
  button1Label = 'JUMP',
  button2Label = 'ACTION',
  button3Label = 'SPECIAL',
  showDpad = true,
}) => {
  const bindTouch = (action: string) => ({
    onTouchStart: (e: React.TouchEvent) => { e.preventDefault(); onPress(action); },
    onTouchEnd: (e: React.TouchEvent) => { e.preventDefault(); onRelease(action); },
    onMouseDown: () => onPress(action),
    onMouseUp: () => onRelease(action),
  });

  return (
    <div className="w-full flex items-center justify-between px-4 py-2 bg-slate-900/90 border-t-2 border-slate-800 backdrop-blur-md select-none touch-none">
      {/* Virtual D-Pad */}
      {showDpad ? (
        <div className="grid grid-cols-3 gap-1 w-32 h-32 p-1 bg-slate-950/80 rounded-2xl border border-slate-800">
          <div />
          <button
            {...bindTouch('up')}
            className="flex items-center justify-center bg-slate-800 active:bg-amber-500 active:text-slate-950 text-slate-300 rounded-lg shadow"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div />

          <button
            {...bindTouch('left')}
            className="flex items-center justify-center bg-slate-800 active:bg-amber-500 active:text-slate-950 text-slate-300 rounded-lg shadow"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center justify-center text-slate-600 text-[10px] font-arcade">PAD</div>
          <button
            {...bindTouch('right')}
            className="flex items-center justify-center bg-slate-800 active:bg-amber-500 active:text-slate-950 text-slate-300 rounded-lg shadow"
          >
            <ArrowRight className="w-5 h-5" />
          </button>

          <div />
          <button
            {...bindTouch('down')}
            className="flex items-center justify-center bg-slate-800 active:bg-amber-500 active:text-slate-950 text-slate-300 rounded-lg shadow"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
          <div />
        </div>
      ) : (
        <div />
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        {button3Label && (
          <button
            {...bindTouch('action3')}
            className="flex flex-col items-center justify-center w-16 h-16 bg-purple-600/90 active:bg-purple-400 text-white rounded-2xl border-2 border-purple-400/50 shadow-lg active:scale-90 transition font-arcade text-[10px]"
          >
            <Sparkles className="w-5 h-5 mb-1" />
            <span>{button3Label}</span>
          </button>
        )}

        {button2Label && (
          <button
            {...bindTouch('action2')}
            className="flex flex-col items-center justify-center w-16 h-16 bg-amber-600/90 active:bg-amber-400 text-white rounded-2xl border-2 border-amber-400/50 shadow-lg active:scale-90 transition font-arcade text-[10px]"
          >
            <Zap className="w-5 h-5 mb-1" />
            <span>{button2Label}</span>
          </button>
        )}

        {button1Label && (
          <button
            {...bindTouch('action1')}
            className="flex flex-col items-center justify-center w-18 h-18 bg-pink-600 active:bg-pink-400 text-white rounded-2xl border-2 border-pink-400/50 shadow-xl active:scale-90 transition font-arcade text-xs font-bold"
          >
            <Shield className="w-6 h-6 mb-1" />
            <span>{button1Label}</span>
          </button>
        )}
      </div>
    </div>
  );
};
