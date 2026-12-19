import React, { useState, useEffect } from 'react';
import { GameId, GameProgress } from './types/game';
import { EpisodeId } from './types/episode';
import { ArcadeHub } from './components/ArcadeHub';
import { ShinchanRunner } from './games/ShinchanRunner';
import { DoraemonGadgets } from './games/DoraemonGadgets';
import { KochikamePursuit } from './games/KochikamePursuit';
import { KiteretsuDefense } from './games/KiteretsuDefense';
import { NexusTournament } from './games/NexusTournament';
import { HindiSongBanner } from './components/HindiSongBanner';
import { Prologue2000sRoom } from './components/Prologue2000sRoom';
import { ShinchanEpisodeAdventure } from './components/ShinchanEpisodeAdventure';
import { EpisodeSelector } from './components/EpisodeSelector';
import { CrtTvOverlay } from './components/CrtTvOverlay';
import { sound } from './audio/soundEngine';
import { Tv, Gamepad2, Monitor, Sparkles } from 'lucide-react';

const STORAGE_KEY = 'toon_nexus_arcade_save_v1';

export const App: React.FC = () => {
  // App Experience Mode: 'cinematic_episode' (Default) vs 'arcade_games'
  const [appMode, setAppMode] = useState<'cinematic_episode' | 'arcade_games'>('cinematic_episode');
  const [currentEpisodeScene, setCurrentEpisodeScene] = useState<EpisodeId>('prologue');
  const [activeGame, setActiveGame] = useState<GameId>('hub');
  const [useCrtBezel, setUseCrtBezel] = useState<boolean>(true);

  // Persistent Progress
  const [progress, setProgress] = useState<GameProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.settings) return parsed;
      }
    } catch {
      // fallback
    }
    return {
      fragments: {
        shinchan: false,
        doraemon: false,
        kochikame: false,
        kiteretsu: false,
      },
      highScores: {
        shinchan: 0,
        doraemon: 0,
        kochikame: 0,
        kiteretsu: 0,
        multiverse: 0,
      },
      unlockedCharacters: ['shinchan', 'doraemon', 'ryotsu', 'korosuke'],
      settings: {
        soundEnabled: true,
        musicEnabled: true,
        soundVolume: 0.8,
        reducedMotion: false,
        difficulty: 'normal',
        devUnlockAll: false,
      }
    };
  });

  // Save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const handleToggleSound = () => {
    const isMuted = sound.toggleMute();
    setProgress(p => ({
      ...p,
      settings: { ...p.settings, soundEnabled: !isMuted }
    }));
  };

  const handleToggleMusic = () => {
    const isMusicMuted = sound.toggleMusic();
    setProgress(p => ({
      ...p,
      settings: { ...p.settings, musicEnabled: !isMusicMuted }
    }));
  };

  const handleUpdateSettings = (newSettings: Partial<GameProgress['settings']>) => {
    setProgress(p => ({
      ...p,
      settings: { ...p.settings, ...newSettings }
    }));
  };

  const handleSelectGame = (id: GameId) => {
    setActiveGame(id);
    if (id !== 'hub') {
      sound.startBgm(id as any);
    }
  };

  const handleBackToHub = () => {
    sound.startBgm('hub');
    setActiveGame('hub');
  };

  const handleMissionComplete = (gameId: 'shinchan' | 'doraemon' | 'kochikame' | 'kiteretsu', score: number) => {
    setProgress(prev => {
      const updatedFragments = {
        ...prev.fragments,
        [gameId]: true
      };
      const updatedScores = {
        ...prev.highScores,
        [gameId]: Math.max(prev.highScores[gameId] || 0, score)
      };

      const unlocked = [...prev.unlockedCharacters];
      if (gameId === 'shinchan' && !unlocked.includes('action_kamen')) unlocked.push('action_kamen');
      if (gameId === 'doraemon' && !unlocked.includes('gian')) unlocked.push('gian');
      if (gameId === 'kochikame' && !unlocked.includes('honda')) unlocked.push('honda');
      if (gameId === 'kiteretsu' && !unlocked.includes('butagorilla')) unlocked.push('butagorilla');

      return {
        ...prev,
        fragments: updatedFragments,
        highScores: updatedScores,
        unlockedCharacters: unlocked
      };
    });

    handleBackToHub();
  };

  const currentThemeKey = appMode === 'cinematic_episode' ? 'shinchan' : (activeGame === 'hub' ? 'doraemon' : activeGame);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-pink-500 selection:text-white items-center">
      {/* Real Hindi Cartoon Theme Song Banner with Synchronized Lyrics */}
      <HindiSongBanner currentTrackKey={currentThemeKey} />

      {/* Primary Experience Mode Switcher Header */}
      <header className="w-full max-w-6xl px-6 py-2.5 flex items-center justify-between border-b border-slate-800 bg-slate-900/60 backdrop-blur-sm z-30 text-xs">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              sound.playSelect();
              setAppMode('cinematic_episode');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold flex items-center space-x-2 transition-all ${
              appMode === 'cinematic_episode'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Tv className="w-4 h-4" />
            <span>THE LOST EPISODE (3D CINEMATIC)</span>
          </button>

          <button
            onClick={() => {
              sound.playSelect();
              setAppMode('arcade_games');
              setActiveGame('hub');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold flex items-center space-x-2 transition-all ${
              appMode === 'arcade_games'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>ARCADE SPEED-RUN SUITE</span>
          </button>
        </div>

        <div className="flex items-center space-x-3">
          {appMode === 'cinematic_episode' && (
            <button
              onClick={() => {
                sound.playSelect();
                setCurrentEpisodeScene(prev => prev === 'nexus_crossover' ? 'shinchan_episode' : 'nexus_crossover');
              }}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg border border-slate-700 transition-all font-mono"
            >
              {currentEpisodeScene === 'nexus_crossover' ? 'PLAY SHINCHAN 3D' : 'TV GUIDE & CHAPTERS'}
            </button>
          )}

          <button
            onClick={() => setUseCrtBezel(b => !b)}
            className={`px-2.5 py-1 rounded-lg border flex items-center space-x-1.5 transition-all ${
              useCrtBezel 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>CRT SCANLINES {useCrtBezel ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </header>

      {/* Main Body Content Container */}
      <main className="w-full flex-1 flex flex-col items-center justify-center p-2 sm:p-4">
        {/* MODE 1: CINEMATIC 3D EPISODE EXPERIENCE */}
        {appMode === 'cinematic_episode' && (
          <div className="w-full max-w-[1200px] h-[780px] flex flex-col items-center justify-center">
            {useCrtBezel ? (
              <CrtTvOverlay 
                showScanlines={useCrtBezel}
                channelName={
                  currentEpisodeScene === 'prologue' 
                    ? 'CARTOON NETWORK (2004) - 5:29 PM' 
                    : (currentEpisodeScene === 'shinchan_episode' ? 'KASUKABE CH 05' : 'DIMENSIONAL TV GUIDE')
                }
                isGlitching={currentEpisodeScene === 'prologue' ? false : false}
              >
                {renderCinematicScene()}
              </CrtTvOverlay>
            ) : (
              <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950">
                {renderCinematicScene()}
              </div>
            )}
          </div>
        )}

        {/* MODE 2: CLASSIC ARCADE SUITE */}
        {appMode === 'arcade_games' && (
          <div className="w-full flex flex-col items-center">
            {activeGame === 'hub' && (
              <ArcadeHub
                progress={progress}
                onSelectGame={handleSelectGame}
                onToggleSound={handleToggleSound}
                onToggleMusic={handleToggleMusic}
                onUpdateSettings={handleUpdateSettings}
              />
            )}

            {activeGame === 'shinchan' && (
              <ShinchanRunner
                onBackToHub={handleBackToHub}
                onMissionComplete={(score) => handleMissionComplete('shinchan', score)}
              />
            )}

            {activeGame === 'doraemon' && (
              <DoraemonGadgets
                onBackToHub={handleBackToHub}
                onMissionComplete={(score) => handleMissionComplete('doraemon', score)}
              />
            )}

            {activeGame === 'kochikame' && (
              <KochikamePursuit
                onBackToHub={handleBackToHub}
                onMissionComplete={(score) => handleMissionComplete('kochikame', score)}
              />
            )}

            {activeGame === 'kiteretsu' && (
              <KiteretsuDefense
                onBackToHub={handleBackToHub}
                onMissionComplete={(score) => handleMissionComplete('kiteretsu', score)}
              />
            )}

            {activeGame === 'multiverse' && (
              <NexusTournament
                onBackToHub={handleBackToHub}
                onTournamentVictory={() => {
                  sound.playVictory();
                  handleBackToHub();
                }}
                unlockedRoster={progress.unlockedCharacters}
                reducedMotion={progress.settings.reducedMotion}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );

  function renderCinematicScene() {
    if (currentEpisodeScene === 'prologue') {
      return (
        <Prologue2000sRoom
          onEnterCartoonWorld={() => {
            setCurrentEpisodeScene('shinchan_episode');
          }}
        />
      );
    }
    if (currentEpisodeScene === 'shinchan_episode') {
      return (
        <ShinchanEpisodeAdventure
          onBackToHub={() => setCurrentEpisodeScene('nexus_crossover')}
          onEpisodeComplete={() => setCurrentEpisodeScene('nexus_crossover')}
        />
      );
    }
    return (
      <EpisodeSelector
        onSelectEpisode={(epId) => setCurrentEpisodeScene(epId)}
        unlockedEpisodes={['prologue', 'shinchan_episode', 'nexus_crossover']}
      />
    );
  }
};
