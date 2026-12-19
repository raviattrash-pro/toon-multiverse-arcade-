import React, { useState, useEffect } from 'react';
import { sound } from '../audio/soundEngine';
import { PROLOGUE_DIALOGUES } from '../narrative/episodeScript';
import { Tv, Volume2, Sparkles, Clock, ArrowRight } from 'lucide-react';

interface PrologueProps {
  onEnterCartoonWorld: () => void;
}

export const Prologue2000sRoom: React.FC<PrologueProps> = ({ onEnterCartoonWorld }) => {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(10);
  const [dialogueIndex, setDialogueIndex] = useState<number>(0);
  const [isTvOn, setIsTvOn] = useState<boolean>(true);
  const [isGlitching, setIsGlitching] = useState<boolean>(false);
  const [portalUnlocked, setPortalUnlocked] = useState<boolean>(false);

  useEffect(() => {
    // Start ambient background cartoon theme
    sound.startBgm('shinchan');

    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          triggerGlitchEvent();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
      sound.stopBgm();
    };
  }, []);

  const triggerGlitchEvent = () => {
    setIsGlitching(true);
    sound.playExplosion();
    setDialogueIndex(2); // Jump to static glitch dialogue

    setTimeout(() => {
      setDialogueIndex(3); // Mystery character whisper
      setPortalUnlocked(true);
    }, 2800);
  };

  const currentDialogue = PROLOGUE_DIALOGUES[dialogueIndex];

  return (
    <div className="relative w-full h-full min-h-[680px] bg-gradient-to-b from-amber-950/70 via-slate-900 to-slate-950 flex flex-col items-center justify-between p-6 select-none text-white">
      
      {/* 2000s Indian Living Room Top Status Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between border-b border-amber-600/30 pb-3">
        <div className="flex items-center space-x-3">
          <Clock className="w-5 h-5 text-amber-400" />
          <span className="font-mono text-amber-300 font-bold tracking-wider">
            TUESDAY, 5:29:{String(60 - secondsRemaining).padStart(2, '0')} PM
          </span>
          <span className="text-xs bg-amber-500/20 text-amber-200 px-2.5 py-0.5 rounded border border-amber-500/30">
            Delhi / Mumbai, Circa 2004
          </span>
        </div>

        <div className="flex items-center space-x-2 text-xs text-amber-200/80">
          <span>School Bag on Sofa</span>
          <span>•</span>
          <span>Hot Samosas on Table</span>
          <span>•</span>
          <span>Maths Homework Page 42</span>
        </div>
      </div>

      {/* Center 2000s CRT TV Viewing Area */}
      <div className="relative w-full max-w-2xl aspect-[4/3] rounded-3xl border-8 border-slate-800 bg-slate-950 shadow-[0_0_60px_rgba(245,158,11,0.2)] overflow-hidden flex flex-col justify-center items-center p-6">
        
        {/* CRT Scanline & Curved Glass Texture */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-20 z-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.7) 50%)',
            backgroundSize: '100% 4px'
          }}
        />

        {/* Television Content Screen */}
        <div className={`relative w-full h-full rounded-2xl flex flex-col items-center justify-center p-8 transition-all duration-700 ${
          isGlitching 
            ? 'bg-purple-950/90 shadow-[inset_0_0_80px_rgba(168,85,247,0.8)]' 
            : 'bg-sky-900/40 shadow-[inset_0_0_50px_rgba(56,189,248,0.4)]'
        }`}>

          {!isGlitching ? (
            <div className="relative w-full h-full flex flex-col items-center justify-between overflow-hidden rounded-xl">
              <img 
                src="/assets/art/nohara_living_room.png" 
                alt="Nohara Living Room Anime" 
                className="absolute inset-0 w-full h-full object-cover filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
              
              <div className="relative z-10 w-full flex items-center justify-between p-3">
                <span className="text-[11px] font-mono bg-red-600/90 text-white font-black px-2 py-0.5 rounded shadow">
                  ● LIVE BROADCAST: 5:29 PM
                </span>
                <span className="text-[11px] font-mono bg-black/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                  CH 04 • CARTOON NETWORK
                </span>
              </div>

              <div className="relative z-10 w-full text-center pb-2">
                <span className="text-xs text-amber-300 font-sans font-bold bg-black/70 px-3 py-1 rounded-full border border-amber-500/30">
                  Episode Starts in: {secondsRemaining}s • "Homework pehle khatam karo!"
                </span>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-500 rounded-xl overflow-hidden p-4">
              <img 
                src="/assets/art/poster_toon_nexus.jpg" 
                alt="Toon Nexus Signal" 
                className="absolute inset-0 w-full h-full object-cover filter blur-[2px] opacity-40"
              />
              <div className="absolute inset-0 bg-purple-950/80 mix-blend-multiply" />
              
              <div className="relative z-10 space-y-3">
                <div className="px-4 py-1.5 bg-red-600 text-white font-mono text-sm tracking-widest font-black rounded-lg shadow-lg border border-red-400 animate-pulse inline-block">
                  ⚠ THE DAY THAT NEVER HAPPENED ⚠
                </div>
                <p className="text-purple-100 text-base font-serif italic max-w-md leading-relaxed drop-shadow">
                  “If you can see this... please don't let them erase tomorrow. Someone is rewriting our stories.”
                </p>
                <div className="text-xs font-mono text-pink-300 bg-black/80 px-3 py-1 rounded border border-pink-500/50 inline-block">
                  ANOMALY DETECTED IN KASUKABE • DORAEMON • KOCHIKAME • KITERETSU
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Dialogue Subtitle Strip */}
      <div className="w-full max-w-3xl bg-slate-900/90 border border-amber-500/40 rounded-2xl p-4 shadow-xl backdrop-blur-md flex flex-col space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-amber-400 text-sm tracking-wide">
            {currentDialogue.speaker}
          </span>
          {currentDialogue.hindiPhrase && (
            <span className="text-xs text-amber-200/90 font-serif bg-amber-500/10 px-2 py-0.5 rounded">
              {currentDialogue.hindiPhrase}
            </span>
          )}
        </div>
        <p className="text-slate-200 text-base leading-relaxed">
          {currentDialogue.text}
        </p>
      </div>

      {/* Bottom Step-Through Action Button */}
      {portalUnlocked ? (
        <button
          onClick={() => {
            sound.playVictory();
            onEnterCartoonWorld();
          }}
          className="mt-4 px-8 py-4 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white font-black text-lg tracking-wider rounded-2xl shadow-[0_0_40px_rgba(236,72,153,0.6)] transform hover:scale-105 active:scale-95 transition-all flex items-center space-x-3 border-2 border-white/40 animate-pulse"
        >
          <Sparkles className="w-6 h-6 text-amber-300" />
          <span>STEP THROUGH THE SCREEN INTO KASUKABE</span>
          <ArrowRight className="w-6 h-6" />
        </button>
      ) : (
        <div className="text-xs text-slate-500 italic mt-3">
          Sit tight. The 5:30 PM episode is about to air...
        </div>
      )}

    </div>
  );
};
