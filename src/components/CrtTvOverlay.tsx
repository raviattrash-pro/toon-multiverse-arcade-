import React from 'react';

interface CrtProps {
  children: React.ReactNode;
  showScanlines?: boolean;
  channelName?: string;
  isGlitching?: boolean;
}

export const CrtTvOverlay: React.FC<CrtProps> = ({
  children,
  showScanlines = true,
  channelName = 'CH 04 - CARTOON NETWORK',
  isGlitching = false
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-black flex flex-col items-center justify-center">
      {/* 2000s Curved CRT TV Monitor Bezel */}
      <div className="relative w-full h-full max-w-[1200px] max-h-[800px] rounded-[32px] border-[14px] border-slate-800 shadow-[0_0_80px_rgba(0,0,0,0.9),inset_0_0_30px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col bg-slate-950">
        
        {/* Curved Glass Glow & Vignette */}
        <div className="relative w-full h-full overflow-hidden">
          {children}

          {/* Scanlines Effect */}
          {showScanlines && (
            <div 
              className="pointer-events-none absolute inset-0 bg-repeat z-20 opacity-25"
              style={{
                backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.6) 50%)',
                backgroundSize: '100% 4px'
              }}
            />
          )}

          {/* CRT Screen Curvature & Phosphor Vignette */}
          <div className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0_0_80px_rgba(0,0,0,0.7),inset_0_0_20px_rgba(255,255,255,0.1)] z-20" />

          {/* Channel Info Display in Top Corner */}
          <div className="absolute top-5 left-6 z-30 flex items-center space-x-2 text-emerald-400 font-mono text-sm tracking-wider bg-black/60 px-3 py-1 rounded backdrop-blur-sm border border-emerald-500/30">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{channelName}</span>
          </div>

          {/* Glitch Overlay if Active */}
          {isGlitching && (
            <div className="pointer-events-none absolute inset-0 z-30 bg-purple-500/20 mix-blend-screen animate-pulse flex items-center justify-center">
              <div className="text-pink-400 font-mono text-2xl font-bold bg-black/80 px-6 py-2 border border-pink-500 rounded tracking-widest animate-bounce">
                ⚠ SIGNAL ERROR: TIMELINE REWRITTEN ⚠
              </div>
            </div>
          )}
        </div>

        {/* Retro TV Bottom Control Bar */}
        <div className="h-10 bg-slate-900 border-t-2 border-slate-700/80 px-6 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-4">
            <span className="font-bold tracking-widest text-slate-300">ONIDA 21" COLOUR CRT</span>
            <span className="text-slate-500">• 50Hz NTSC/PAL</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-emerald-400 font-medium">POWER ON</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
