import React, { useState, useEffect } from 'react';
import { Cutscene } from '../types/game';
import { CartoonAvatar } from './CartoonSprites';
import { sound } from '../audio/soundEngine';
import { ChevronRight, FastForward, Volume2 } from 'lucide-react';

interface CutsceneModalProps {
  cutscene: Cutscene;
  onComplete: () => void;
}

export const CutsceneModal: React.FC<CutsceneModalProps> = ({ cutscene, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentLine = cutscene.lines[currentIndex];

  useEffect(() => {
    // Play light dialogue bleep
    sound.playCoin();
  }, [currentIndex]);

  const handleNext = () => {
    sound.playJump();
    if (currentIndex < cutscene.lines.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      sound.playVictory();
      onComplete();
    }
  };

  const handleSkip = () => {
    sound.playBuriBuri();
    onComplete();
  };

  if (!currentLine) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in crt-overlay">
      <div className="w-full max-w-2xl bg-slate-900 border-4 border-amber-400 rounded-3xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[380px]">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-slate-800">
          <div>
            <span className="font-arcade text-xs text-amber-400 uppercase tracking-widest">{cutscene.title}</span>
            <h4 className="font-cartoon text-xl text-pink-400 mt-0.5">{cutscene.subtitle}</h4>
          </div>
          <button
            onClick={handleSkip}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-arcade transition"
          >
            <FastForward className="w-4 h-4 text-amber-400" />
            SKIP
          </button>
        </div>

        {/* Character Avatar & Dialogue Comic Box */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 my-5">
          <div className="flex flex-col items-center">
            <CartoonAvatar
              character={currentLine.avatar}
              size={96}
              emotion={currentLine.emotion}
              className="border-amber-400 border-4 shadow-lg animate-wiggle"
            />
            <span className="mt-2 font-cartoon text-lg text-amber-300 font-bold px-3 py-0.5 bg-slate-950 rounded-full border border-amber-500/40">
              {currentLine.speaker}
            </span>
          </div>

          <div className="flex-1 w-full bg-slate-950 border-2 border-slate-700 rounded-2xl p-5 relative shadow-inner">
            {/* Hindi Voice line quote */}
            {currentLine.hindiPhrase && (
              <div className="flex items-start gap-2 mb-3 bg-pink-950/40 border border-pink-500/30 rounded-xl p-3 text-pink-300 font-semibold text-sm">
                <Volume2 className="w-4 h-4 shrink-0 text-pink-400 mt-0.5 animate-pulse" />
                <span className="italic">“{currentLine.hindiPhrase}”</span>
              </div>
            )}

            {/* Subtitle / Dialogue text */}
            <p className="text-slate-100 font-sans text-base leading-relaxed font-medium">
              {currentLine.text}
            </p>
          </div>
        </div>

        {/* Bottom Pagination & Next Button */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-slate-800">
          <div className="flex gap-1.5">
            {cutscene.lines.map((_, idx) => (
              <div
                key={idx}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentIndex ? 'w-8 bg-amber-400' : 'w-2.5 bg-slate-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-slate-950 font-arcade text-xs font-bold rounded-xl shadow-lg transition active:scale-95"
          >
            <span>{currentIndex < cutscene.lines.length - 1 ? 'NEXT' : 'START MISSION'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
