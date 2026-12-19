import React, { useState } from 'react';
import { GameId, GameProgress } from '../types/game';
import { sound } from '../audio/soundEngine';
import { Play, Volume2, VolumeX, Music, Trophy, BookOpen, Sparkles, CheckCircle2, Lock, Settings2, Key, Heart, Tv } from 'lucide-react';
import { CartoonAvatar } from './CartoonSprites';

interface ArcadeHubProps {
  progress: GameProgress;
  onSelectGame: (gameId: GameId) => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onUpdateSettings: (settings: Partial<GameProgress['settings']>) => void;
}

export const ArcadeHub: React.FC<ArcadeHubProps> = ({
  progress,
  onSelectGame,
  onToggleSound,
  onToggleMusic,
  onUpdateSettings,
}) => {
  const [showStoryModal, setShowStoryModal] = useState<boolean>(false);
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [showScrapbookModal, setShowScrapbookModal] = useState<boolean>(false);

  const fragmentsCount = Object.values(progress.fragments).filter(Boolean).length;
  const isMultiverseUnlocked = fragmentsCount === 4 || progress.settings.devUnlockAll;
  const hasWonMultiverse = (progress.highScores['multiverse'] || 0) > 0;

  const gamesList: Array<{
    id: GameId;
    title: string;
    hindiTitle: string;
    series: string;
    avatar: string;
    description: string;
    nostalgiaHook: string;
    controlsText: string;
    badge: string;
    color: string;
    borderColor: string;
    fragmentAcquired: boolean;
    highScoreKey: string;
  }> = [
    {
      id: 'shinchan',
      title: 'Kasukabe Chocobi Dash',
      hindiTitle: 'Shinchan: The Golden Afternoon',
      series: 'Crayon Shin-chan',
      avatar: 'shinchan',
      description: 'The smell of evening snacks, Misae\'s wooden spoon, Shiro wagging his tail in the rain, and recovering the lost Golden Chocobi!',
      nostalgiaHook: '“School bag phainko, Chocobi khao, aur TV on karo!”',
      controlsText: 'W/Up: Jump • S/Down: Slide • J: Action Beam • K: Buri Buri Stun • L: Shiro',
      badge: 'EPISODE 1',
      color: 'from-amber-600/20 via-pink-600/10 to-transparent',
      borderColor: 'border-red-500/60 hover:border-red-400',
      fragmentAcquired: progress.fragments.shinchan,
      highScoreKey: 'shinchan'
    },
    {
      id: 'doraemon',
      title: '22nd-Century Gadget Escape',
      hindiTitle: 'Doraemon: The Impossible Wish',
      series: 'Doraemon',
      avatar: 'doraemon',
      description: 'The open ground with three concrete pipes, sharing a dorayaki after school, and saving Gian\'s concert from the memory void!',
      nostalgiaHook: '“Gadgets can fix problems, but true friendship is made by hand.”',
      controlsText: 'A/D: Move • Space/W: Fly • 1-4: Switch Gadget • J/E: Use Gadget',
      badge: 'EPISODE 2',
      color: 'from-sky-600/20 via-blue-600/10 to-transparent',
      borderColor: 'border-sky-500/60 hover:border-sky-400',
      fragmentAcquired: progress.fragments.doraemon,
      highScoreKey: 'doraemon'
    },
    {
      id: 'kochikame',
      title: 'Ryotsu\'s Get-Rich Bicycle Pursuit',
      hindiTitle: 'Kochikame: The Ridiculous Old Dream',
      series: 'Kochikame',
      avatar: 'ryotsu',
      description: 'An old police box photo, evening chai, cycle bells, and realizing friends and laughter are worth infinite billions!',
      nostalgiaHook: '“Paisa toh chala jayega, par dosto ki hansi kahan milegi!”',
      controlsText: 'A/D: Steer • Mash Space/W: Turbo Pedal • K: Honda Berserk Motorbike',
      badge: 'EPISODE 3',
      color: 'from-emerald-600/20 via-green-600/10 to-transparent',
      borderColor: 'border-emerald-500/60 hover:border-emerald-400',
      fragmentAcquired: progress.fragments.kochikame,
      highScoreKey: 'kochikame'
    },
    {
      id: 'kiteretsu',
      title: 'Korosuke\'s Samurai Croquette Defense',
      hindiTitle: 'Kiteretsu: The Forgotten Blueprint',
      series: 'Kiteretsu Daihyakka',
      avatar: 'korosuke',
      description: 'Kiteretsu\'s very first childhood sketch of a wooden samurai friend, defending the bakery, and eating steaming hot croquettes!',
      nostalgiaHook: '“The greatest invention isn\'t a machine—it\'s pure childhood curiosity.”',
      controlsText: 'A/D: Move • J/Space: Katana Slash • K: Whirlwind Spin • L: Eat Croquette • 1-2: Traps',
      badge: 'EPISODE 4',
      color: 'from-amber-600/20 via-yellow-600/10 to-transparent',
      borderColor: 'border-amber-500/60 hover:border-amber-400',
      fragmentAcquired: progress.fragments.kiteretsu,
      highScoreKey: 'kiteretsu'
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col items-center select-none">
      {/* Header Bar */}
      <div className="w-full flex items-center justify-between pb-6 border-b border-amber-900/30 mb-8">
        <div className="flex items-center gap-2">
          <span className="text-2xl animate-pulse">🌅</span>
          <span className="font-arcade text-xs text-amber-400 uppercase tracking-widest">NOSTALGIA ARCADE CLASH</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Dev Quick Unlock Toggle */}
          <button
            onClick={() => {
              sound.playCoin();
              onUpdateSettings({ devUnlockAll: !progress.settings.devUnlockAll });
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-arcade border transition ${
              progress.settings.devUnlockAll
                ? 'bg-amber-950 border-amber-500 text-amber-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Development setting to test crossover immediately without completing 4 episodes"
          >
            <Key className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">DEV UNLOCK:</span>
            <span>{progress.settings.devUnlockAll ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setShowScrapbookModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-arcade transition"
          >
            <Heart className="w-4 h-4 text-pink-400" />
            <span className="hidden sm:inline">MEMORIES</span>
          </button>

          <button
            onClick={() => setShowSettingsModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-arcade transition"
            title="Settings & Accessibility"
          >
            <Settings2 className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">SETTINGS</span>
          </button>

          <button
            onClick={() => setShowStoryModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-arcade transition"
          >
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span className="hidden sm:inline">STORY SCRIPT</span>
          </button>

          <button
            onClick={onToggleSound}
            className={`p-2 rounded-xl border transition ${
              progress.settings.soundEnabled ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-red-950 border-red-700 text-red-400'
            }`}
            title="Toggle SFX"
          >
            {progress.settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
          <button
            onClick={onToggleMusic}
            className={`p-2 rounded-xl border transition ${
              progress.settings.musicEnabled ? 'bg-slate-800 border-slate-700 text-emerald-400' : 'bg-red-950 border-red-700 text-red-400'
            }`}
            title="Toggle Chiptune Music"
          >
            <Music className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Arcade Title with Golden Afternoon Theme */}
      <div className="text-center mb-8 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full mb-3 text-xs font-arcade text-amber-300">
          <Tv className="w-3.5 h-3.5" />
          <span>90s & 2000s AFTERNOON NOSTALGIA</span>
        </div>
        <h1 className="font-arcade text-3xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-pink-500 arcade-glow mb-2">
          TOON NEXUS ARCADE
        </h1>
        <p className="font-cartoon text-2xl sm:text-3xl text-amber-200 tracking-wide">
          The Lost Afternoon • “Do you remember playing without worrying about tomorrow?”
        </p>
        <p className="text-xs text-slate-300 font-sans mt-2 max-w-2xl mx-auto leading-relaxed">
          Relive those 4:00 PM school afternoons: bags dropped on the carpet, the living room TV humming, mom’s voice from the kitchen, and four unforgettable worlds waiting to be saved.
        </p>
      </div>

      {/* Epilogue Banner if Player has saved the Multiverse */}
      {hasWonMultiverse && (
        <div className="w-full max-w-4xl p-5 mb-8 rounded-3xl bg-gradient-to-r from-amber-950/80 via-purple-950/80 to-slate-900 border-2 border-amber-400 shadow-2xl flex items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📺</span>
            <div>
              <span className="font-arcade text-[10px] text-amber-400 uppercase tracking-wider">THE 5TH SCREEN IS GLOWING</span>
              <p className="font-cartoon text-lg text-yellow-200">“Some adventures end. The memories stay forever.”</p>
            </div>
          </div>
          <button
            onClick={() => onSelectGame('multiverse')}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-arcade text-xs font-bold rounded-xl transition"
          >
            RELIVE ADVENTURE
          </button>
        </div>
      )}

      {/* Nexus Fragments Progress Banner */}
      <div className="w-full max-w-4xl bg-slate-900/90 border-2 border-amber-500/30 rounded-3xl p-5 mb-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-arcade text-[10px] text-amber-400 uppercase tracking-wider">CHILDHOOD MEMORY CRYSTALS</span>
          <h3 className="font-cartoon text-xl text-slate-100 mt-0.5">Memories Recovered: {fragmentsCount}/4</h3>
        </div>

        <div className="flex items-center gap-4">
          {[
            { id: 'shinchan', name: 'Shinchan (Carefree Days)', icon: '🍫', collected: progress.fragments.shinchan },
            { id: 'doraemon', name: 'Doraemon (True Friendship)', icon: '🔔', collected: progress.fragments.doraemon },
            { id: 'kochikame', name: 'Kochikame (Priceless Laughter)', icon: '🚲', collected: progress.fragments.kochikame },
            { id: 'kiteretsu', name: 'Kiteretsu (Pure Curiosity)', icon: '⚔️', collected: progress.fragments.kiteretsu },
          ].map(f => (
            <div
              key={f.id}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl border-2 transition-all ${
                f.collected
                  ? 'bg-amber-500/20 border-amber-400 shadow-md scale-105'
                  : 'bg-slate-950 border-slate-800 opacity-40 grayscale'
              }`}
              title={`${f.name} Fragment`}
            >
              <span>{f.icon}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grand Multiverse Tournament Featured Banner */}
      <div
        onClick={() => {
          if (isMultiverseUnlocked) {
            sound.playVictory();
            onSelectGame('multiverse');
          } else {
            sound.playHit();
            alert('The Multiverse Tournament is locked! Complete Episodes 1 to 4 to assemble all 4 Memory Crystals, or toggle "DEV UNLOCK: ON" in the top bar to test immediately!');
          }
        }}
        className={`w-full max-w-4xl p-6 rounded-3xl border-4 cursor-pointer transition-all duration-300 relative overflow-hidden mb-10 shadow-2xl group ${
          isMultiverseUnlocked
            ? 'bg-gradient-to-r from-amber-950/60 via-purple-950/80 to-pink-950/60 border-amber-400 hover:scale-[1.01] hover:border-pink-400'
            : 'bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-slate-700 opacity-80 hover:border-slate-600'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5 text-center sm:text-left">
            <div className="relative">
              <CartoonAvatar character="nexus" size={88} className={`border-amber-400 shadow-lg ${isMultiverseUnlocked ? 'animate-pulse' : 'grayscale'}`} />
              {isMultiverseUnlocked ? (
                <Sparkles className="w-6 h-6 text-yellow-300 absolute -top-2 -right-2 animate-bounce" />
              ) : (
                <Lock className="w-6 h-6 text-amber-400 absolute -top-2 -right-2" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="px-2.5 py-0.5 bg-gradient-to-r from-amber-500 to-pink-500 text-slate-950 font-arcade text-[10px] font-bold rounded-full">
                  THE CROSSOVER FINALE
                </span>
                {isMultiverseUnlocked ? (
                  <span className="flex items-center gap-1 text-emerald-400 font-arcade text-[10px]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> MEMORIES ALIGNED
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-amber-400 font-arcade text-[10px]">
                    <Lock className="w-3.5 h-3.5" /> LOCKED ({fragmentsCount}/4 MEMORIES)
                  </span>
                )}
              </div>
              <h2 className="font-arcade text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-purple-300 mt-1">
                DIMENSIONAL NEXUS: THE LOST AFTERNOON
              </h2>
              <p className="font-cartoon text-lg text-yellow-200 mt-1">
                When all colors fade, four childhood heroes stand together to protect what truly matters!
              </p>
              <p className="text-[11px] text-slate-400 font-mono mt-1">
                Controls: A/D (Move) • W (Jump) • J (Attack) • K (Super Combo) • T (Tag Swap) • 2P Local Mode Supported
              </p>
            </div>
          </div>

          <button className={`px-6 py-3.5 font-arcade text-xs font-bold rounded-2xl shadow-xl transition active:scale-95 flex items-center gap-2 shrink-0 ${
            isMultiverseUnlocked
              ? 'bg-gradient-to-r from-amber-500 via-pink-500 to-purple-500 group-hover:from-amber-400 group-hover:to-pink-400 text-slate-950'
              : 'bg-slate-800 text-slate-400 border border-slate-700'
          }`}>
            {isMultiverseUnlocked ? <Play className="w-4 h-4 fill-current" /> : <Lock className="w-4 h-4" />}
            <span>{isMultiverseUnlocked ? 'ENTER ARENA' : 'LOCKED'}</span>
          </button>
        </div>
      </div>

      {/* 4 Dedicated Cartoon Games Grid */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {gamesList.map(game => (
          <div
            key={game.id}
            onClick={() => {
              sound.playJump();
              onSelectGame(game.id);
            }}
            className={`p-6 rounded-3xl border-2 bg-gradient-to-b ${game.color} bg-slate-900 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${game.borderColor}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-slate-800 text-amber-300 rounded-full font-arcade text-[10px] border border-slate-700">
                  {game.badge}
                </span>
                {game.fragmentAcquired && (
                  <span className="flex items-center gap-1 font-arcade text-[10px] text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/40">
                    <CheckCircle2 className="w-3.5 h-3.5" /> MEMORY SAVED
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 mb-4">
                <CartoonAvatar character={game.avatar} size={70} className="shadow-md" />
                <div>
                  <span className="font-arcade text-[10px] text-slate-400">{game.series}</span>
                  <h3 className="font-cartoon text-2xl text-slate-100">{game.title}</h3>
                  <p className="font-cartoon text-sm text-amber-300">{game.hindiTitle}</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed mb-2">
                {game.description}
              </p>

              <p className="text-[11px] text-pink-300 italic mb-4">
                {game.nostalgiaHook}
              </p>

              <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 text-[10px] font-mono text-slate-400 mb-5">
                🎮 {game.controlsText}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-1.5 text-xs font-arcade text-amber-400">
                <Trophy className="w-4 h-4" />
                <span>HIGH: {progress.highScores[game.highScoreKey] || 0}</span>
              </div>

              <div className="flex items-center gap-1 text-xs font-arcade text-slate-200 group-hover:text-amber-400">
                <span>START</span>
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Memories Scrapbook Modal */}
      {showScrapbookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-slate-900 border-4 border-amber-500 rounded-3xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-4">
              <h3 className="font-arcade text-lg text-amber-400 flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
                THE LOST AFTERNOON SCRAPBOOK
              </h3>
              <button
                onClick={() => setShowScrapbookModal(false)}
                className="px-3 py-1 bg-slate-800 text-slate-300 rounded-xl text-xs font-arcade"
              >
                CLOSE
              </button>
            </div>

            <div className="space-y-4 text-xs font-sans text-slate-300 leading-relaxed">
              <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30">
                <h4 className="font-cartoon text-base text-amber-300 mb-1">Shinchan — The Innocence of Ordinary Chaos</h4>
                <p>
                  Running in the rain with Shiro, stealing Chocobi before dinner, dancing the Buri Buri dance to make Mummy smile even when she’s angry, and knowing home is where family is.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-sky-500/30">
                <h4 className="font-cartoon text-base text-sky-300 mb-1">Doraemon — The True Magic of Friendship</h4>
                <p>
                  The open ground after school, crying into Doraemon’s pocket after a test, and realizing that no 22nd-century gadget can ever replace the warmth of true friends who stand by you.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-emerald-500/30">
                <h4 className="font-cartoon text-base text-emerald-300 mb-1">Kochikame — The Wealth of Shared Laughter</h4>
                <p>
                  Pedaling down the bustling alleys of Tokyo, cooking up crazy get-rich schemes, dodging Chief Ohara\'s lectures, and knowing that friends and honest sweat are worth infinite yen.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-orange-500/30">
                <h4 className="font-cartoon text-base text-orange-300 mb-1">Kiteretsu — The Spark of Childhood Curiosity</h4>
                <p>
                  Building a little samurai robot out of copper and wooden scraps so that you\'d never be lonely, sharing hot croquettes from the corner bakery, and believing you can build tomorrow with your own hands.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border-4 border-sky-500 rounded-3xl p-6 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-6">
              <h3 className="font-arcade text-sm text-sky-400 flex items-center gap-2">
                <Settings2 className="w-4 h-4" />
                GAME SETTINGS & ACCESSIBILITY
              </h3>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="px-3 py-1 bg-slate-800 text-slate-300 rounded-xl text-xs font-arcade"
              >
                CLOSE
              </button>
            </div>

            <div className="space-y-5 text-xs font-sans text-slate-300">
              {/* Difficulty Setting */}
              <div>
                <label className="font-arcade text-[10px] text-amber-400 block mb-2">DIFFICULTY PRESET</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['normal', 'hard', 'arcade'] as const).map(diff => (
                    <button
                      key={diff}
                      onClick={() => onUpdateSettings({ difficulty: diff })}
                      className={`py-2 rounded-xl border font-arcade text-[10px] uppercase transition ${
                        progress.settings.difficulty === diff
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reduced Motion Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <div>
                  <span className="font-bold text-slate-200 block">Reduced Motion</span>
                  <span className="text-[11px] text-slate-400">Reduces screen-shake during super moves</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ reducedMotion: !progress.settings.reducedMotion })}
                  className={`px-3 py-1.5 rounded-xl font-arcade text-[10px] border transition ${
                    progress.settings.reducedMotion
                      ? 'bg-purple-950 border-purple-500 text-purple-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {progress.settings.reducedMotion ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Dev Quick Unlock Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <div>
                  <span className="font-bold text-slate-200 block">Dev Unlock All Episodes</span>
                  <span className="text-[11px] text-slate-400">Unlock all characters and Multiverse Tournament immediately</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ devUnlockAll: !progress.settings.devUnlockAll })}
                  className={`px-3 py-1.5 rounded-xl font-arcade text-[10px] border transition ${
                    progress.settings.devUnlockAll
                      ? 'bg-amber-950 border-amber-500 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {progress.settings.devUnlockAll ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Story Script & Lore Modal */}
      {showStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-slate-900 border-4 border-purple-500 rounded-3xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-4">
              <h3 className="font-arcade text-lg text-purple-400">THE LOST AFTERNOON SCRIPT</h3>
              <button
                onClick={() => setShowStoryModal(false)}
                className="px-3 py-1 bg-slate-800 text-slate-300 rounded-xl text-xs font-arcade"
              >
                CLOSE
              </button>
            </div>

            <div className="space-y-4 text-xs font-sans text-slate-300 leading-relaxed">
              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <h4 className="font-arcade text-xs text-amber-400 mb-1">THE EMOTIONAL CORE</h4>
                <p>
                  Every television in every universe suddenly asks: “Do you remember the last time you played without worrying about tomorrow?”
                  The worlds begin losing their vibrant colors into faded sketches as memories are siphoned away. The heroes must recover those memories before childhood becomes an empty, silent place.
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <h4 className="font-arcade text-xs text-red-400 mb-1">SHINCHAN — THE CARE-FREE DAYS</h4>
                <p>
                  Shinchan sneaks out to buy Chocobi, Shiro follows him, Misae shouts, and Hiroshi arrives home exhausted. Even after saving the universe, Misae still hands him the broom: “Now clean your room!”
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <h4 className="font-arcade text-xs text-sky-400 mb-1">DORAEMON — THE IMPOSSIBLE WISH</h4>
                <p>
                  Nobita gets into trouble at school and runs home to Doraemon. The gadget shows him an old afternoon in the open ground. Doraemon explains: “Gadgets can solve problems, but friendship is something you must build yourself.”
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <h4 className="font-arcade text-xs text-emerald-400 mb-1">KOCHIKAME — THE RIDICULOUS OLD DREAM</h4>
                <p>
                  Ryotsu finds an old photograph of the Kameari police box. Beneath the greed and chaos, he discovers that Chief Ohara’s scoldings, the noisy streets, and his loyal friends are worth infinite billions.
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <h4 className="font-arcade text-xs text-amber-400 mb-1">KITERETSU — THE FORGOTTEN BLUEPRINT</h4>
                <p>
                  Kiteretsu finds his very first childhood drawing of Korosuke from when he was lonely. The greatest invention isn’t metal or circuits—it’s the pure childhood curiosity that built it.
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-purple-400 mb-1">
                <h4 className="font-arcade text-xs text-purple-400 mb-1">THE NEXUS REVELATION & EPILOGUE</h4>
                <p>
                  The four heroes meet in the silent, monochrome Nexus. Shinchan remembers eating Chocobi with Shiro; Doraemon remembers the open ground; Ryotsu remembers laughing with Nakagawa and Honda; Korosuke remembers his brother Kiteretsu. Color floods back as they execute the Toon Nexus Memory Combo!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
