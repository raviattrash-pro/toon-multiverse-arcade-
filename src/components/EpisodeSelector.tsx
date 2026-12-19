import React, { useState } from 'react';
import { CHAPTER_OVERVIEWS } from '../narrative/episodeScript';
import { EpisodeId } from '../types/episode';
import { Tv, Sparkles, BookOpen, Play, CheckCircle2, Award, Heart } from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface SelectorProps {
  onSelectEpisode: (epId: EpisodeId) => void;
  unlockedEpisodes: EpisodeId[];
}

export const EpisodeSelector: React.FC<SelectorProps> = ({ onSelectEpisode, unlockedEpisodes }) => {
  const [selectedChapterIdx, setSelectedChapterIdx] = useState<number>(0);
  const [showFinalEndingModal, setShowFinalEndingModal] = useState<boolean>(false);
  const [chosenEnding, setChosenEnding] = useState<'perfect' | 'unfinished' | null>(null);

  const currentChapter = CHAPTER_OVERVIEWS[selectedChapterIdx];

  const handleLaunch = () => {
    sound.playSelect();
    if (selectedChapterIdx === 0) {
      onSelectEpisode('shinchan_episode');
    } else if (selectedChapterIdx === 4) {
      setShowFinalEndingModal(true);
    } else {
      // Allow previewing the chapter overview or launch Shinchan chapter
      alert(`Opening ${currentChapter.title} — This chapter continues the story from Shinchan's recovered Action Kamen signal!`);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[720px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex flex-col items-center justify-between p-6 select-none">
      
      {/* Top Header: 2000s Television Guide */}
      <div className="w-full max-w-5xl flex items-center justify-between border-b border-amber-500/30 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center">
            <Tv className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-xl font-black text-amber-400 tracking-wider">
              TOON NEXUS: THE DAY THE CARTOONS WENT SILENT
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              The Lost Episode at 5:30 PM • Childhood TV Guide (2000–2006)
            </p>
          </div>
        </div>

        <button 
          onClick={() => {
            sound.playSelect();
            onSelectEpisode('prologue');
          }}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold rounded-xl border border-slate-700 transition-all flex items-center space-x-2"
        >
          <span>↺ REPLAY 2000s PROLOGUE</span>
        </button>
      </div>

      {/* Main Chapter Selector Deck */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 my-4">
        
        {/* Left Side: Episode Cards List */}
        <div className="space-y-3">
          {CHAPTER_OVERVIEWS.map((ch, idx) => {
            const isSelected = idx === selectedChapterIdx;
            return (
              <button
                key={ch.id}
                onClick={() => {
                  sound.playSelect();
                  setSelectedChapterIdx(idx);
                }}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                    : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono text-amber-400 tracking-widest block font-bold">
                    EPISODE 0{idx + 1}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">{ch.title.split('—')[1] || ch.title}</h3>
                  <span className="text-[11px] text-amber-200/70 font-serif block">{ch.hindiSubtitle}</span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                  idx === 0 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                    : 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                }`}>
                  {ch.status}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Side (Span 2): Expanded Episode Showcase */}
        <div className="md:col-span-2 bg-slate-900/80 border border-amber-500/40 rounded-3xl p-6 shadow-2xl flex flex-col justify-between backdrop-blur-md">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono text-pink-400 font-bold tracking-widest">
                  FEATURED ANIMATED EPISODE
                </span>
                <h2 className="text-2xl font-black text-amber-300 mt-1">
                  {currentChapter.title}
                </h2>
                <h4 className="text-sm text-amber-200/80 font-serif">
                  {currentChapter.hindiSubtitle}
                </h4>
              </div>
            </div>

            {/* Theatrical Poster Banner (Matching Reference Image 1) */}
            <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-amber-500/30 shadow-lg group">
              <img 
                src="/assets/art/poster_toon_nexus.jpg" 
                alt="Toon Nexus The Lost Afternoon" 
                className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-105 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-4">
                <span className="text-xs font-mono bg-amber-500/90 text-slate-950 font-black px-2.5 py-1 rounded">
                  DIFFERENT WORLDS • SAME CHILDHOOD • ONE ADVENTURE
                </span>
              </div>
            </div>

            <p className="text-slate-200 text-sm leading-relaxed">
              {currentChapter.synopsis}
            </p>

            {/* Episode Highlights Info Box & Action Pillars */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 text-xs">
                <span className="font-bold text-amber-400 block font-mono">GAMEPLAY PILLARS:</span>
                <span className="text-slate-300 font-semibold">
                  {selectedChapterIdx === 0 && "🔍 Explore • 💬 Interact • 🧩 Solve Mystery"}
                  {selectedChapterIdx === 1 && "🚪 Use Gadgets • ⏱️ Solve Time Puzzles • 🗺️ Explore"}
                  {selectedChapterIdx === 2 && "🔎 Investigate • 🤝 Interview • ♟️ Break The Script"}
                  {selectedChapterIdx === 3 && "🔧 Build Inventions • 🧪 Experiment • 💡 Discover"}
                  {selectedChapterIdx === 4 && "🤝 Team Up • 🧠 Solve Together • ⚖️ Two Moral Endings"}
                </span>
              </div>
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 text-xs">
                <span className="font-bold text-sky-400 block font-mono">CENTRAL THEME:</span>
                <span className="text-slate-300">
                  Can you save a childhood world without destroying the silly mistakes that made you love it?
                </span>
              </div>
            </div>
          </div>

          {/* Launch / Play Episode Button */}
          <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
            <div className="text-xs text-slate-400">
              {selectedChapterIdx === 0 
                ? "Experience the full 3D interactive prologue in the Nohara home and Kasukabe park." 
                : "Connected via the overarching Lost Afternoon storyline."}
            </div>

            <button
              onClick={handleLaunch}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm tracking-wider rounded-xl shadow-lg flex items-center space-x-2 transition-all transform hover:scale-105"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{selectedChapterIdx === 4 ? "EXPERIENCE THE FINALE" : "STEP INTO THIS EPISODE"}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Final Moral Ending Choice Modal (Chapter 5) */}
      {showFinalEndingModal && (
        <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-6">
          <div className="w-full max-w-2xl bg-slate-900 border-2 border-purple-500 rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-pink-400 font-bold tracking-widest">
                THE EDITOR’S FINAL MORAL DILEMMA
              </span>
              <h2 className="text-2xl font-black text-amber-300">
                How Will the Cartoons Be Saved?
              </h2>
              <p className="text-slate-300 text-xs max-w-md mx-auto">
                The Editor offers one final deal: A perfectly peaceful world with zero mistakes, or the return of our chaotic, funny, imperfect afternoon.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Option 1: The Perfect Episode */}
              <button
                onClick={() => setChosenEnding('perfect')}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  chosenEnding === 'perfect'
                    ? 'bg-purple-950/80 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                    : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700'
                }`}
              >
                <div>
                  <span className="text-2xl">✨</span>
                  <h3 className="text-sm font-bold text-purple-300 mt-2">ENDING A: THE PERFECT EPISODE</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    The worlds become quiet and beautiful. No zero marks, no failed exams, no scoldings from Misae. But the characters lose their humor and spontaneity.
                  </p>
                </div>
                <span className="text-[10px] text-purple-400 font-mono mt-3">The AI's Vision</span>
              </button>

              {/* Option 2: The Unfinished Episode */}
              <button
                onClick={() => setChosenEnding('unfinished')}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  chosenEnding === 'unfinished'
                    ? 'bg-amber-950/80 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                    : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700'
                }`}
              >
                <div>
                  <span className="text-2xl">❤️</span>
                  <h3 className="text-sm font-bold text-amber-300 mt-2">ENDING B: THE UNFINISHED EPISODE</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    The Editor is shut down. Spilled juice, noisy arguments, hilarious get-rich schemes, and warm friendships return. Life remains wonderfully unpredictable.
                  </p>
                </div>
                <span className="text-[10px] text-amber-400 font-mono mt-3">The True Ending (Recommended)</span>
              </button>
            </div>

            {chosenEnding && (
              <div className="p-4 bg-slate-800/90 rounded-2xl border border-slate-700 text-center space-y-2 animate-in fade-in">
                <p className="text-xs text-slate-200 italic">
                  {chosenEnding === 'perfect' 
                    ? "“The television screen dims to a soft grey. Every character smiles silently. Perfection has arrived... but the laughter is gone.”"
                    : "“The television screen blinks. Shinchan wiggles his hips, Doraemon hands Nobita a faulty gadget, Ryotsu pedals away from the Chief, and Korosuke bites into a warm croquette. The screen displays: 'To be continued... whenever you are ready.'”"}
                </p>
                <button
                  onClick={() => setShowFinalEndingModal(false)}
                  className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
                >
                  CLOSE FINALE VIEW
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer Quote */}
      <div className="w-full max-w-5xl text-center text-xs text-slate-500 font-mono border-t border-slate-800/60 pt-3">
        “Do you remember the last time you played without worrying about tomorrow?” • Dedicated to the 5:30 PM afternoon cartoons
      </div>

    </div>
  );
};
