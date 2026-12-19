import React, { useState, useEffect } from 'react';
import { sound, HINDI_THEME_SONGS } from '../audio/soundEngine';
import { Music, Radio, Volume2, Sparkles } from 'lucide-react';

interface HindiSongBannerProps {
  currentTrackKey: string;
}

export const HindiSongBanner: React.FC<HindiSongBannerProps> = ({ currentTrackKey }) => {
  const [currentLyric, setCurrentLyric] = useState<string>('🎵 Playing Hindi Cartoon Theme...');
  const [isJukeboxOpen, setIsJukeboxOpen] = useState<boolean>(false);
  const [selectedTheme, setSelectedTheme] = useState<string>(currentTrackKey);

  const activeSong = HINDI_THEME_SONGS[selectedTheme] || HINDI_THEME_SONGS['shinchan'];

  useEffect(() => {
    setSelectedTheme(currentTrackKey);
    sound.setLyricListener((lyric) => {
      setCurrentLyric(lyric);
    });
    return () => {
      sound.setLyricListener(null);
    };
  }, [currentTrackKey]);

  const handlePlaySong = (key: 'shinchan' | 'doraemon' | 'kochikame' | 'kiteretsu' | 'nexus') => {
    setSelectedTheme(key);
    sound.startBgm(key);
    setIsJukeboxOpen(false);
  };

  return (
    <div className="w-full max-w-4xl px-4 py-2 bg-gradient-to-r from-pink-950/60 via-purple-950/60 to-indigo-950/60 border-y border-pink-500/30 flex items-center justify-between text-xs font-sans relative">
      <div className="flex items-center gap-2 overflow-hidden">
        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-pink-500/20 text-pink-300 rounded-full font-arcade text-[10px] border border-pink-500/40 shrink-0">
          <Music className="w-3.5 h-3.5 animate-bounce" />
          <span>HINDI THEME</span>
        </div>

        <div className="flex items-center gap-2 truncate">
          <span className="font-cartoon text-sm text-yellow-300 font-bold truncate">
            {activeSong.title}:
          </span>
          <span className="font-sans italic text-pink-200 animate-pulse truncate font-medium">
            “{currentLyric}”
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-2">
        <button
          onClick={() => setIsJukeboxOpen(!isJukeboxOpen)}
          className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-xl text-[10px] font-arcade border border-slate-700 transition"
        >
          <Radio className="w-3.5 h-3.5 text-pink-400" />
          <span>JUKEBOX</span>
        </button>
      </div>

      {/* Nostalgia Jukebox Dropdown */}
      {isJukeboxOpen && (
        <div className="absolute right-4 top-12 z-50 w-72 bg-slate-900 border-2 border-pink-500 rounded-2xl p-3 shadow-2xl space-y-2 animate-fade-in">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 text-[10px] font-arcade text-pink-400">
            <span>SELECT HINDI THEME</span>
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          </div>

          {[
            { id: 'shinchan', name: 'Shinchan Theme', desc: 'Pagal yeh pagal kar de...' },
            { id: 'doraemon', name: 'Doraemon Theme', desc: 'Zindagi sawar doon, ik nayi bahaar...' },
            { id: 'kochikame', name: 'Kochikame Theme', desc: 'Dekhta hai kya, Ryotsu aa gaya!' },
            { id: 'kiteretsu', name: 'Kiteretsu Theme', desc: 'Kiteretsu ki nayi invention...' },
          ].map(s => (
            <button
              key={s.id}
              onClick={() => handlePlaySong(s.id as any)}
              className={`w-full text-left p-2 rounded-xl transition flex flex-col ${
                selectedTheme === s.id ? 'bg-pink-950/80 border border-pink-500/60' : 'bg-slate-800/80 hover:bg-slate-700'
              }`}
            >
              <span className="font-cartoon text-sm text-yellow-300 font-bold">{s.name}</span>
              <span className="text-[10px] text-slate-300 italic truncate">{s.desc}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
