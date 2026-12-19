import React, { useRef, useEffect, useState } from 'react';
import { initCartoonWorld3D, World3DController } from '../three/cartoonWorld3D';
import { SHINCHAN_CLUES, MEMORY_MOMENTS } from '../narrative/episodeScript';
import { ClueItem, GameScene } from '../types/episode';
import { sound } from '../audio/soundEngine';
import { CartoonAvatar } from './CartoonSprites';
import { 
  Sparkles, 
  Search, 
  BookOpen, 
  Clock, 
  MapPin, 
  CheckCircle, 
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Volume2
} from 'lucide-react';

interface EpisodeProps {
  onBackToHub: () => void;
  onEpisodeComplete: () => void;
}

export const ShinchanEpisodeAdventure: React.FC<EpisodeProps> = ({ onBackToHub, onEpisodeComplete }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<World3DController | null>(null);

  // Game States
  const [currentScene, setCurrentScene] = useState<GameScene>('nohara_living_room');
  const [clues, setClues] = useState<ClueItem[]>([]);
  const [activeDialogue, setActiveDialogue] = useState<{ speaker: string; hindiPhrase?: string; text: string } | null>({
    speaker: "Shinchan Nohara",
    hindiPhrase: "अरे बाप रे! मम्मी 5 मिनट में आने वाली हैं!",
    text: "Mummy is coming home soon! But where did all my Chocobi boxes go? And why is my Action Kamen toy talking about a 'missing afternoon'?"
  });
  const [isDancing, setIsDancing] = useState<boolean>(false);
  const [showClueNotebook, setShowClueNotebook] = useState<boolean>(false);
  const [showMemoryPuzzle, setShowMemoryPuzzle] = useState<boolean>(false);
  const [misaeTimer, setMisaeTimer] = useState<number>(300); // 5 minute countdown
  const [interactionPrompt, setInteractionPrompt] = useState<string | null>("Press [E] to Inspect Toy Box");
  const [puzzleSolved, setPuzzleSolved] = useState<boolean>(false);
  const [selectedMoments, setSelectedMoments] = useState<string[]>([]);
  const [episodeEndingCinematic, setEpisodeEndingCinematic] = useState<boolean>(false);

  // Key tracking
  const keysRef = useRef({ w: false, a: false, s: false, d: false, isDancing: false });

  // Initialize 3D Engine
  useEffect(() => {
    if (!mountRef.current) return;

    const controller = initCartoonWorld3D(mountRef.current);
    worldRef.current = controller;
    controller.switchScene(currentScene);

    sound.startBgm('shinchan');

    // Misae Countdown
    const timer = setInterval(() => {
      setMisaeTimer(t => Math.max(0, t - 1));
    }, 1000);

    // Keyboard Listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['KeyW', 'ArrowUp'].includes(e.code)) keysRef.current.w = true;
      if (['KeyS', 'ArrowDown'].includes(e.code)) keysRef.current.s = true;
      if (['KeyA', 'ArrowLeft'].includes(e.code)) keysRef.current.a = true;
      if (['KeyD', 'ArrowRight'].includes(e.code)) keysRef.current.d = true;

      // [E] Inspect
      if (e.code === 'KeyE') {
        handleInspectAction();
      }
      // [B] Buri Buri Dance
      if (e.code === 'KeyB') {
        triggerBuriBuriDance();
      }
      // [Q] Clue Notebook
      if (e.code === 'KeyQ') {
        setShowClueNotebook(prev => !prev);
        sound.playSelect();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['KeyW', 'ArrowUp'].includes(e.code)) keysRef.current.w = false;
      if (['KeyS', 'ArrowDown'].includes(e.code)) keysRef.current.s = false;
      if (['KeyA', 'ArrowLeft'].includes(e.code)) keysRef.current.a = false;
      if (['KeyD', 'ArrowRight'].includes(e.code)) keysRef.current.d = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // 60FPS Game Loop
    let animId: number;
    let lastTime = performance.now();

    const loop = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const keys = keysRef.current;
      let moveX = 0;
      let moveZ = 0;
      if (keys.w) moveZ -= 1;
      if (keys.s) moveZ += 1;
      if (keys.a) moveX -= 1;
      if (keys.d) moveX += 1;

      const len = Math.hypot(moveX, moveZ);
      const isMoving = len > 0;
      if (isMoving) {
        moveX /= len;
        moveZ /= len;
      }

      controller.update(delta, {
        x: moveX,
        z: moveZ,
        isMoving,
        isDancing: keysRef.current.isDancing,
        isJumping: false
      });

      // Update interaction prompt based on player position
      const pos = controller.getPlayerPosition();
      updatePromptByPosition(pos.x, pos.z);

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(timer);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      controller.cleanup();
      sound.stopBgm();
    };
  }, []);

  const updatePromptByPosition = (x: number, z: number) => {
    if (currentScene === 'nohara_living_room') {
      if (Math.hypot(x - 5.5, z - (-6.5)) < 2.5) {
        setInteractionPrompt("Press [E] to Inspect Action Kamen in Toy Box");
      } else if (Math.hypot(x - (-4.5), z - (-7.5)) < 2.8) {
        setInteractionPrompt("Press [E] to Slide Open Bedroom Closet");
      } else if (z > 2.5) {
        setInteractionPrompt("Press [E] to Walk Out to Kasukabe Park");
      } else {
        setInteractionPrompt("Walk with [WASD] • Press [B] for Buri Buri Dance • [Q] for Notebook");
      }
    } else if (currentScene === 'kasukabe_street_park') {
      if (Math.hypot(x - 0, z - (-11.5)) < 2.8) {
        setInteractionPrompt("Press [E] to Interrogate Kazama on the Bench");
      } else if (Math.hypot(x - (-4.5), z - (-8.5)) < 3.0) {
        setInteractionPrompt("Press [E] to Use Shiro's Sniffer at the Sandbox");
      } else if (Math.hypot(x - 0, z - (-9.0)) < 4.0 && clues.length >= 3) {
        setInteractionPrompt("Press [E] to Enter the Dimensional Memory Rift");
      } else {
        setInteractionPrompt("Explore Kasukabe • Press [B] to Annoy Kazama • [Q] Notebook");
      }
    }
  };

  const handleInspectAction = () => {
    sound.playSelect();
    const pos = worldRef.current?.getPlayerPosition();
    if (!pos) return;

    if (currentScene === 'nohara_living_room') {
      // Check Toy Box
      if (Math.hypot(pos.x - 5.5, pos.z - (-6.5)) < 2.8) {
        addClue(SHINCHAN_CLUES[0]);
        setActiveDialogue({
          speaker: "Glitched Action Kamen Toy",
          hindiPhrase: "दोपहर गायब हो गई है... उस आखिरी इंसान को ढूंढो जिसे सब याद है!",
          text: "“The afternoon is missing. Find the last person who remembers.” The toy button glows with purple energy!"
        });
      }
      // Check Closet
      else if (Math.hypot(pos.x - (-4.5), pos.z - (-7.5)) < 3.0) {
        worldRef.current?.openCloset();
        addClue(SHINCHAN_CLUES[2]);
        setActiveDialogue({
          speaker: "Shinchan Nohara",
          hindiPhrase: "छि! पापा का बदबूदार मोज़ा! पर इसके अंदर बॉलिंग टिकट है!",
          text: "Phew! Papa's legendary smelly sock! Wait... inside is a bowling ticket dated Tuesday 5:15 PM! Papa was supposed to be at work!"
        });
      }
      // Exit to Park
      else if (pos.z > 2.5) {
        setCurrentScene('kasukabe_street_park');
        worldRef.current?.switchScene('kasukabe_street_park');
        setActiveDialogue({
          speaker: "Shinchan Nohara",
          hindiPhrase: "चलो पार्क चलते हैं! कज़ामा और मसाओ ज़रूर कुछ जानते होंगे!",
          text: "Let's head to the park! Kazama and Masao are always hanging out near the slide after cram school."
        });
      }
    } else if (currentScene === 'kasukabe_street_park') {
      // Talk to Kazama
      if (Math.hypot(pos.x - 0, pos.z - (-11.5)) < 3.0) {
        addClue(SHINCHAN_CLUES[1]);
        setActiveDialogue({
          speaker: "Tooru Kazama",
          hindiPhrase: "शिनचैन! मुझसे बेतुके सवाल मत पूछो! मेरी नोटबुक... अरे? ये खाली क्यों है?!",
          text: "Shinchan! Stop disturbing my elite English study! Today is a completely normal afternoon and... wait! Why are all the pages in my workbook blank?!"
        });
      }
      // Shiro Sandbox Sniff
      else if (Math.hypot(pos.x - (-4.5), pos.z - (-8.5)) < 3.2) {
        addClue(SHINCHAN_CLUES[3]);
        addClue(SHINCHAN_CLUES[4]);
        sound.playPowerup();
        setActiveDialogue({
          speaker: "Shiro (Loyal Dog)",
          hindiPhrase: "*भौंकता है और रेत खोदता है*",
          text: "Woof! Woof! Shiro frantically digs up the sandbox, uncovering a buried Golden Chocobi box containing scattered memory fragments!"
        });
      }
      // Enter Memory Rift
      else if (Math.hypot(pos.x - 0, pos.z - (-9.0)) < 4.2 && clues.length >= 3) {
        setShowMemoryPuzzle(true);
      }
    }
  };

  const addClue = (clue: ClueItem) => {
    setClues(prev => {
      if (prev.some(c => c.id === clue.id)) return prev;
      sound.playPowerup();
      return [...prev, clue];
    });
  };

  const triggerBuriBuriDance = () => {
    setIsDancing(true);
    keysRef.current.isDancing = true;
    sound.playJump();

    setActiveDialogue({
      speaker: "Shinchan (Dancing)",
      hindiPhrase: "बुरी बुरी बुरी बुरी~!",
      text: "“Buri Buri Buri Buri~! Look at my majestic wiggle dance!”"
    });

    setTimeout(() => {
      setIsDancing(false);
      keysRef.current.isDancing = false;
    }, 2400);
  };

  const handleSelectMemoryMoment = (id: string) => {
    sound.playSelect();
    setSelectedMoments(prev => {
      if (prev.includes(id)) return prev.filter(m => m !== id);
      const next = [...prev, id];
      if (next.length === 4) {
        checkMemoryOrder(next);
      }
      return next;
    });
  };

  const checkMemoryOrder = (moments: string[]) => {
    const isCorrect = 
      moments[0] === 'moment_1' &&
      moments[1] === 'moment_2' &&
      moments[2] === 'moment_3' &&
      moments[3] === 'moment_4';

    if (isCorrect) {
      sound.playVictory();
      setPuzzleSolved(true);
      setTimeout(() => {
        setShowMemoryPuzzle(false);
        setEpisodeEndingCinematic(true);
      }, 2500);
    } else {
      sound.playHit();
      alert("The memory sequence is slightly out of order! Remember: Juice spilled first, then Masao fell, then Misae brought hot snacks, then they promised to meet tomorrow!");
      setSelectedMoments([]);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[720px] bg-slate-950 flex flex-col select-none overflow-hidden text-white">
      
      {/* 3D Viewport Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Top HUD: Episode Title & Misae Countdown */}
      <div className="relative z-10 w-full px-6 py-4 flex items-center justify-between bg-gradient-to-b from-slate-950/90 to-transparent">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBackToHub}
            className="px-3.5 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-xs font-bold rounded-lg border border-slate-600 flex items-center space-x-1.5 transition-all"
          >
            <span>← TV GUIDE</span>
          </button>
          <div>
            <h1 className="text-lg font-black text-amber-400 tracking-wide font-sans flex items-center space-x-2">
              <span>EPISODE 1: THE CASE OF THE MISSING AFTERNOON</span>
              <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono border border-amber-400/30">
                {currentScene === 'nohara_living_room' ? 'NOHARA RESIDENCE' : 'KASUKABE PARK'}
              </span>
            </h1>
            <p className="text-xs text-slate-300">
              Find the lost memories before Mummy returns!
            </p>
          </div>
        </div>

        {/* Right HUD: Countdown & Notebook Button */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-slate-900/80 border border-red-500/40 px-3.5 py-1.5 rounded-xl">
            <Clock className="w-4 h-4 text-red-400 animate-pulse" />
            <span className="text-xs text-slate-300">MUMMY RETURNS IN:</span>
            <span className="font-mono font-bold text-red-400 text-sm">
              {Math.floor(misaeTimer / 60)}:{String(misaeTimer % 60).padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={() => setShowClueNotebook(prev => !prev)}
            className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs rounded-xl shadow-lg flex items-center space-x-2 border border-amber-300/40 transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>CLUES ({clues.length}/5)</span>
          </button>
        </div>
      </div>

      {/* Floating Center Prompt Banner */}
      {interactionPrompt && !showClueNotebook && !showMemoryPuzzle && !episodeEndingCinematic && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10 bg-slate-900/85 backdrop-blur-md px-6 py-2 rounded-full border border-amber-400/40 shadow-xl text-xs font-mono text-amber-300 flex items-center space-x-2 animate-bounce">
          <Search className="w-3.5 h-3.5 text-amber-400" />
          <span>{interactionPrompt}</span>
        </div>
      )}

      {/* Bottom Subtitle / Dialogue Cinematic Box with Animated Avatar */}
      {activeDialogue && !showMemoryPuzzle && !episodeEndingCinematic && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 w-full max-w-3xl bg-slate-900/95 backdrop-blur-md border border-amber-500/60 rounded-3xl p-4 shadow-2xl flex items-start space-x-4">
          <CartoonAvatar 
            character={
              activeDialogue.speaker.includes('Kazama') ? 'kazama' :
              activeDialogue.speaker.includes('Shiro') ? 'shiro' :
              activeDialogue.speaker.includes('Misae') || activeDialogue.speaker.includes('Mummy') ? 'misae' :
              activeDialogue.speaker.includes('Masao') ? 'masao' :
              activeDialogue.speaker.includes('Doraemon') ? 'doraemon' :
              'shinchan'
            } 
            size={68} 
            className="border-2 border-amber-400 shadow-lg shrink-0 rounded-2xl" 
          />
          <div className="flex-1 flex flex-col space-y-1.5">
            <div className="flex items-center justify-between border-b border-slate-700/60 pb-1">
              <span className="font-bold text-amber-400 text-sm tracking-wide">
                {activeDialogue.speaker}
              </span>
              {activeDialogue.hindiPhrase && (
                <span className="text-xs text-amber-200/90 font-serif bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                  {activeDialogue.hindiPhrase}
                </span>
              )}
            </div>
            <p className="text-slate-100 text-sm leading-relaxed">
              {activeDialogue.text}
            </p>
          </div>
        </div>
      )}

      {/* Detective Investigation Corkboard Modal (Matching Reference Image 4) */}
      {showClueNotebook && (
        <div className="absolute inset-0 z-30 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-amber-950/90 border-[10px] border-amber-900 rounded-[28px] p-6 shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col space-y-4 overflow-hidden">
            
            {/* Corkboard Background Texture */}
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)',
                backgroundSize: '16px 16px'
              }}
            />

            {/* Board Header with Detective Hat & Title */}
            <div className="relative z-10 flex items-center justify-between border-b-2 border-amber-800/80 pb-3">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">🕵️‍♂️</span>
                <div>
                  <h2 className="text-xl font-black text-amber-300 font-sans tracking-wide">
                    CASE FILE #530: THE MISSING AFTERNOON
                  </h2>
                  <p className="text-xs text-amber-200/80 font-serif">
                    Kasukabe Defense Force Evidence Board • Connecting the Red Threads
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setShowClueNotebook(false)}
                className="px-4 py-1.5 bg-amber-900/80 hover:bg-amber-800 text-xs font-bold rounded-xl text-amber-200 border border-amber-600 transition-all"
              >
                CLOSE BOARD [Q]
              </button>
            </div>

            {/* Red Yarn Thread Connection SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
              <line x1="220" y1="200" x2="480" y2="240" stroke="#ef4444" strokeWidth="3" strokeDasharray="6,4" />
              <line x1="480" y1="240" x2="720" y2="190" stroke="#ef4444" strokeWidth="3" strokeDasharray="6,4" />
              <line x1="480" y1="240" x2="380" y2="340" stroke="#ef4444" strokeWidth="3" strokeDasharray="6,4" />
            </svg>

            {/* Pinned Polaroids & Clue Notes Grid */}
            <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-4 max-h-[460px] overflow-y-auto p-2">
              {clues.map((c, i) => (
                <div 
                  key={i} 
                  className="relative p-4 bg-amber-100 text-slate-900 rounded-xl shadow-xl transform hover:-rotate-1 hover:scale-105 transition-all border-2 border-amber-200 flex flex-col justify-between"
                  style={{ transform: `rotate(${(i % 2 === 0 ? 1 : -1) * (i + 1) * 1.5}deg)` }}
                >
                  {/* Pushpin at Top */}
                  <div className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 border border-red-800 shadow-md flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white opacity-80" />
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 border-b border-amber-300/80 pb-1.5 mb-2">
                      <span className="text-2xl">{c.icon}</span>
                      <div>
                        <h3 className="text-xs font-black text-amber-950 font-sans">{c.name}</h3>
                        {c.hindiName && <span className="text-[10px] text-amber-800 font-serif block">{c.hindiName}</span>}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-800 leading-snug font-mono">{c.description}</p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-amber-200 flex items-center justify-between text-[10px] text-amber-900 font-bold">
                    <span>📍 {c.foundIn}</span>
                    <span className="text-red-700">VERIFIED CLUE</span>
                  </div>
                </div>
              ))}

              {clues.length === 0 && (
                <div className="col-span-3 text-center py-16 bg-amber-950/40 border border-amber-800/60 rounded-2xl text-amber-300 text-sm">
                  <span className="text-3xl block mb-2">🔍</span>
                  The investigation board is currently empty!
                  <p className="text-xs text-amber-200/70 mt-1">
                    Search the Nohara living room, slide open the closet, and question Kazama in Kasukabe park.
                  </p>
                </div>
              )}
            </div>

            {/* Board Bottom Tape Label */}
            <div className="relative z-20 flex items-center justify-between text-xs text-amber-300 font-mono pt-2 border-t border-amber-800/80">
              <span>EVIDENCE COLLECTED: {clues.length} / 5</span>
              <span>“FIND THE MOMENTS THE EDITOR ERASED”</span>
            </div>

          </div>
        </div>
      )}

      {/* Memory Reconstruction Puzzle Modal */}
      {showMemoryPuzzle && (
        <div className="absolute inset-0 z-30 bg-purple-950/90 backdrop-blur-md flex items-center justify-center p-6">
          <div className="w-full max-w-3xl bg-slate-900 border-2 border-purple-500 rounded-3xl p-6 shadow-2xl flex flex-col space-y-4">
            <div className="text-center space-y-1">
              <span className="text-xs font-mono text-pink-400 tracking-widest font-bold">
                THE DIMENSIONAL MEMORY RECONSTRUCTION
              </span>
              <h2 className="text-2xl font-black text-amber-300">
                Restore the Chaotic Afternoon Sequence
              </h2>
              <p className="text-slate-300 text-xs max-w-lg mx-auto">
                The Editor tried to delete this afternoon because it was full of silly accidents. Click the 4 moments in the exact order they happened to restore reality!
              </p>
            </div>

            {/* Selected Sequence Slots */}
            <div className="grid grid-cols-4 gap-3 py-3">
              {[0, 1, 2, 3].map(slotIdx => {
                const momentId = selectedMoments[slotIdx];
                const moment = MEMORY_MOMENTS.find(m => m.id === momentId);
                return (
                  <div key={slotIdx} className="h-28 border-2 border-dashed border-purple-500/50 rounded-2xl flex flex-col items-center justify-center p-2 bg-purple-950/30 text-center">
                    {moment ? (
                      <>
                        <span className="text-3xl">{moment.icon}</span>
                        <span className="text-xs font-bold text-amber-300 mt-1 line-clamp-1">{moment.title}</span>
                        <span className="text-[10px] text-slate-400">Step {slotIdx + 1}</span>
                      </>
                    ) : (
                      <span className="text-xs text-purple-400 font-mono">Slot {slotIdx + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Available Moments to Click */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-700">
              {MEMORY_MOMENTS.map(moment => {
                const isPicked = selectedMoments.includes(moment.id);
                return (
                  <button
                    key={moment.id}
                    disabled={isPicked}
                    onClick={() => handleSelectMemoryMoment(moment.id)}
                    className={`p-3 rounded-xl border text-left flex items-start space-x-3 transition-all ${
                      isPicked
                        ? 'opacity-40 bg-slate-800 border-slate-700'
                        : 'bg-slate-800/90 hover:bg-slate-700 border-purple-500/40 hover:border-purple-400'
                    }`}
                  >
                    <span className="text-2xl">{moment.icon}</span>
                    <div>
                      <h4 className="text-xs font-bold text-amber-400">{moment.title}</h4>
                      <p className="text-[11px] text-slate-300 leading-snug mt-0.5">{moment.description}</p>
                      <span className="text-[10px] text-pink-300 italic block mt-1">{moment.quote}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {puzzleSolved && (
              <div className="p-3 bg-emerald-950/80 border border-emerald-500 text-emerald-200 text-center rounded-xl font-bold animate-bounce text-sm">
                ✓ REALITY RESTORED! The Editor's perfect filter has shattered!
              </div>
            )}
          </div>
        </div>
      )}

      {/* Episode Ending Cinematic / Cliffhanger */}
      {episodeEndingCinematic && (
        <div className="absolute inset-0 z-40 bg-slate-950/95 flex flex-col items-center justify-center p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-4xl animate-bounce">
            🌅
          </div>

          <div className="space-y-2 max-w-xl">
            <h2 className="text-3xl font-black text-amber-300 font-sans tracking-wide">
              CHAPTER 1 COMPLETE: THE AFTERNOON RESTORED
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Misae returns and sees the juice-stained living room. She roars <span className="text-red-400 font-bold">“SHINCHAAAN!”</span> with her wooden spoon—then laughs, pulls out a plate of warm croquettes, and hands them to the kids.
            </p>
            <p className="text-purple-300 text-sm italic font-serif mt-2">
              The afternoon was messy, imperfect, and loud. And that is exactly what made it unforgettable.
            </p>
          </div>

          {/* Cliffhanger Signal */}
          <div className="p-4 bg-blue-950/60 border border-blue-500/50 rounded-2xl max-w-md text-left flex items-start space-x-3">
            <span className="text-3xl">📡</span>
            <div className="text-xs text-blue-200">
              <span className="font-bold text-sky-400 block font-mono">DORAEMON's 22nd-CENTURY SIGNAL INTERCEPT:</span>
              “If you can hear this... thank you for saving Kasukabe. But the Editor has moved to our universe. Our school day is trapped in an infinite loop... please hurry to Chapter 2!”
            </div>
          </div>

          <div className="flex items-center space-x-4 pt-4">
            <button
              onClick={onEpisodeComplete}
              className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm tracking-wider rounded-xl shadow-lg flex items-center space-x-2 transition-all transform hover:scale-105"
            >
              <span>RETURN TO TV GUIDE / NEXT CHAPTER</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
