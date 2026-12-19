import React, { useRef, useEffect, useState } from 'react';
import { sound } from '../audio/soundEngine';
import { TouchGamepad } from '../components/TouchGamepad';
import { CutsceneModal } from '../components/CutsceneModal';
import { STORY_CUTSCENES } from '../data/storyData';
import { drawShinchan, drawShiro, drawMisae, drawActionKamen, drawComicImpact } from '../graphics/characterRenderer';
import { drawAnimeKasukabe } from '../graphics/backgroundRenderer';
import { Heart, Zap, Award, ArrowLeft, RotateCcw } from 'lucide-react';

interface GameProps {
  onBackToHub: () => void;
  onMissionComplete: (score: number) => void;
}

export const ShinchanRunner: React.FC<GameProps> = ({ onBackToHub, onMissionComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [level, setLevel] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [chocobiCount, setChocobiCount] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [actionKamenMeter, setActionKamenMeter] = useState<number>(0);
  const [gameState, setGameState] = useState<'cutscene_intro' | 'playing' | 'boss' | 'gameover' | 'level_clear' | 'cutscene_ending'>('cutscene_intro');
  const [bossHp, setBossHp] = useState<number>(100);
  const [notification, setNotification] = useState<string>('Press UP to Jump, DOWN to Slide!');

  // Game internal state ref for high performance 60fps loop
  const stateRef = useRef({
    player: {
      x: 100,
      y: 280,
      width: 44,
      height: 54,
      vy: 0,
      isJumping: false,
      isSliding: false,
      slideTimer: 0,
      isBuriBuri: false,
      buriBuriTimer: 0,
      actionBeamActive: false,
      invulnerableTimer: 0,
      frame: 0,
    },
    cameraX: 0,
    speed: 5,
    obstacles: [] as Array<{ x: number; y: number; width: number; height: number; type: string; hit?: boolean }>,
    collectibles: [] as Array<{ x: number; y: number; width: number; height: number; type: string; collected?: boolean }>,
    particles: [] as Array<{ x: number; y: number; vx: number; vy: number; color: string; life: number }>,
    beams: [] as Array<{ x: number; y: number; width: number; height: number; speed: number }>,
    misaeDistance: 380, // Misae chase meter (closer means danger)
    boss: {
      x: 650,
      y: 180,
      width: 100,
      height: 120,
      hp: 100,
      maxHp: 100,
      vy: 2,
      attackCooldown: 60,
    },
    distanceTravelled: 0,
    levelLength: 2200,
    keys: { up: false, down: false, left: false, right: false, beam: false, buri: false, shiro: false }
  });

  // Level configuration
  const levelNames = [
    'Kasukabe Morning Rush',
    'Shopping Street Mayhem',
    'Action Kamen Training Ground',
    'The Smelly Sock Speedway',
    'Misae\'s Ultimate Chase & The Golden Guardian'
  ];

  // Initialize level obstacles and items
  const setupLevel = (lvl: number) => {
    const s = stateRef.current;
    s.distanceTravelled = 0;
    s.cameraX = 0;
    s.obstacles = [];
    s.collectibles = [];
    s.beams = [];
    s.misaeDistance = 420;
    s.speed = 4.5 + lvl * 0.7;

    // Generate obstacles along track
    const count = 12 + lvl * 4;
    for (let i = 1; i <= count; i++) {
      const x = 400 + i * 260 + Math.random() * 80;
      const type = lvl === 4 ? 'socks' : (Math.random() > 0.5 ? 'barrier' : 'football');
      s.obstacles.push({
        x,
        y: type === 'socks' ? 240 + Math.sin(i) * 30 : 300,
        width: 36,
        height: type === 'socks' ? 36 : 40,
        type
      });

      // Spawn Chocobi and Shiro treats
      s.collectibles.push({
        x: x - 100,
        y: Math.random() > 0.5 ? 250 : 190,
        width: 28,
        height: 28,
        type: Math.random() > 0.8 ? 'kamen_card' : 'chocobi'
      });
    }

    if (lvl === 5) {
      s.levelLength = 2600;
      s.boss.hp = 100;
      setBossHp(100);
    } else {
      s.levelLength = 2000 + lvl * 300;
    }
  };

  useEffect(() => {
    sound.startBgm('shinchan');
    return () => sound.stopBgm();
  }, []);

  // Controls Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) {
        keys.up = true;
        triggerJump();
      }
      if (['ArrowDown', 'KeyS'].includes(e.code)) {
        keys.down = true;
        triggerSlide();
      }
      if (e.code === 'KeyJ') {
        triggerActionBeam();
      }
      if (e.code === 'KeyK') {
        triggerBuriBuri();
      }
      if (e.code === 'KeyL') {
        triggerShiro();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) keys.up = false;
      if (['ArrowDown', 'KeyS'].includes(e.code)) keys.down = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Actions
  const triggerJump = () => {
    const p = stateRef.current.player;
    if (!p.isJumping) {
      p.vy = -13.5;
      p.isJumping = true;
      p.isSliding = false;
      sound.playJump();
    }
  };

  const triggerSlide = () => {
    const p = stateRef.current.player;
    if (!p.isJumping) {
      p.isSliding = true;
      p.slideTimer = 35;
      sound.playJump();
    }
  };

  const triggerActionBeam = () => {
    const s = stateRef.current;
    if (actionKamenMeter >= 25 || s.player.actionBeamActive) {
      sound.playLaser();
      s.beams.push({
        x: s.player.x + 40,
        y: s.player.y + 15,
        width: 32,
        height: 14,
        speed: 12
      });
      setActionKamenMeter(prev => Math.max(0, prev - 25));
      setNotification('ACTION BEAM FIRED!');
    } else {
      setNotification('Collect more Kamen Cards to charge Action Beam!');
    }
  };

  const triggerBuriBuri = () => {
    const p = stateRef.current.player;
    if (!p.isBuriBuri) {
      p.isBuriBuri = true;
      p.buriBuriTimer = 45;
      sound.playBuriBuri();
      setNotification('Buri Buri Dance! Enemies stunned!');
      // Stun all nearby obstacles
      stateRef.current.obstacles.forEach(obs => {
        if (Math.abs(obs.x - p.x) < 220) {
          obs.x += 100; // Knock obstacle away
        }
      });
    }
  };

  const triggerShiro = () => {
    sound.playCoin();
    setNotification('Shiro fetched bonus Chocobi!');
    // Magnet all onscreen collectibles
    stateRef.current.collectibles.forEach(col => {
      col.collected = true;
      setScore(prev => prev + 150);
      setChocobiCount(prev => prev + 1);
    });
  };

  // Main 60 FPS Game Loop
  useEffect(() => {
    if (gameState !== 'playing' && gameState !== 'boss') return;

    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setupLevel(level);

    const loop = () => {
      const s = stateRef.current;
      const p = s.player;

      // Update Player Physics
      p.frame++;
      p.vy += 0.65; // Gravity
      p.y += p.vy;

      const groundY = 280;
      if (p.y >= groundY) {
        p.y = groundY;
        p.vy = 0;
        p.isJumping = false;
      }

      if (p.slideTimer > 0) {
        p.slideTimer--;
        if (p.slideTimer === 0) p.isSliding = false;
      }

      if (p.buriBuriTimer > 0) p.buriBuriTimer--;
      else p.isBuriBuri = false;

      if (p.invulnerableTimer > 0) p.invulnerableTimer--;

      // Move World
      s.distanceTravelled += s.speed;
      s.cameraX += s.speed;

      // Misae Chase logic: Misae creeps closer if player slows down or gets hit
      if (s.misaeDistance < 100) {
        // Misae catch!
        sound.playHit();
        setLives(l => {
          if (l <= 1) {
            setGameState('gameover');
            sound.playGameOver();
            return 0;
          }
          s.misaeDistance = 350;
          return l - 1;
        });
      }

      // Update Beams
      s.beams.forEach(b => {
        b.x += b.speed;
      });
      s.beams = s.beams.filter(b => b.x < 850);

      // Check Beam vs Obstacles / Boss
      s.beams.forEach(b => {
        s.obstacles.forEach(obs => {
          if (!obs.hit && Math.abs(b.x - (obs.x - s.cameraX)) < 40 && Math.abs(b.y - obs.y) < 40) {
            obs.hit = true;
            sound.playExplosion();
            setScore(sc => sc + 200);
            // Spawn particles
            for (let i = 0; i < 8; i++) {
              s.particles.push({
                x: obs.x - s.cameraX,
                y: obs.y,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                color: '#facc15',
                life: 20
              });
            }
          }
        });

        // Boss damage
        if (gameState === 'boss') {
          if (Math.abs(b.x - s.boss.x) < 50 && Math.abs(b.y - s.boss.y) < 60) {
            s.boss.hp -= 12;
            setBossHp(Math.max(0, s.boss.hp));
            sound.playHit();
            if (s.boss.hp <= 0) {
              sound.playVictory();
              setGameState('cutscene_ending');
            }
          }
        }
      });

      // Update Obstacles Collision
      s.obstacles.forEach(obs => {
        const screenX = obs.x - s.cameraX;
        if (!obs.hit && screenX > p.x - 30 && screenX < p.x + p.width) {
          const hitHeight = p.isSliding ? 25 : p.height;
          if (p.y + (p.height - hitHeight) < obs.y + obs.height && p.y + p.height > obs.y) {
            if (p.invulnerableTimer === 0) {
              obs.hit = true;
              p.invulnerableTimer = 60;
              s.misaeDistance -= 140; // Misae catches up!
              sound.playHit();
              setLives(l => {
                if (l <= 1) {
                  setGameState('gameover');
                  sound.playGameOver();
                  return 0;
                }
                return l - 1;
              });
              setNotification('OUCH! Mummy is getting closer!');
            }
          }
        }
      });

      // Update Collectibles
      s.collectibles.forEach(col => {
        const screenX = col.x - s.cameraX;
        if (!col.collected && screenX > p.x - 20 && screenX < p.x + p.width && Math.abs(col.y - p.y) < 50) {
          col.collected = true;
          sound.playCoin();
          if (col.type === 'chocobi') {
            setScore(sc => sc + 100);
            setChocobiCount(c => c + 1);
          } else {
            setActionKamenMeter(m => Math.min(100, m + 40));
            setNotification('Action Kamen Card collected!');
          }
        }
      });

      // Particles
      s.particles.forEach(pt => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life--;
      });
      s.particles = s.particles.filter(pt => pt.life > 0);

      // Level Progress or Boss Trigger
      if (s.distanceTravelled >= s.levelLength) {
        if (level === 5 && gameState !== 'boss') {
          setGameState('boss');
          setNotification('BOSS FIGHT: The Golden Guardian appears!');
        } else if (level < 5) {
          sound.playVictory();
          setGameState('level_clear');
          return;
        }
      }

      // --- RENDER CANVAS ---
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lush Anime Kasukabe Sunset Parallax Background
      drawAnimeKasukabe(ctx, canvas.width, canvas.height, {
        cameraX: s.cameraX,
        frame: p.frame,
        isSpeeding: p.isBuriBuri || s.speed > 7
      });

      // Misae Running with Wooden Spoon on left (Catch-up Danger!)
      const misaeScreenX = Math.max(10, p.x - s.misaeDistance);
      drawMisae(ctx, misaeScreenX, 260, p.frame);

      // Render Obstacles
      s.obstacles.forEach(obs => {
        const sx = obs.x - s.cameraX;
        if (sx > -60 && sx < canvas.width + 60 && !obs.hit) {
          if (obs.type === 'socks') {
            // Smelly bouncing sock
            ctx.fillStyle = '#84cc16';
            ctx.beginPath();
            ctx.arc(sx + 15, obs.y + 15, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#4d7c0f';
            ctx.fillText('🧦', sx + 5, obs.y + 22);
          } else if (obs.type === 'barrier') {
            // Road barrier
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(sx, obs.y, obs.width, obs.height);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(sx + 6, obs.y + 6, obs.width - 12, 10);
          } else {
            // Football
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(sx + 18, obs.y + 18, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        }
      });

      // Render Collectibles (Chocobi Box)
      s.collectibles.forEach(col => {
        const sx = col.x - s.cameraX;
        if (sx > -40 && sx < canvas.width + 40 && !col.collected) {
          if (col.type === 'chocobi') {
            // Pink Chocobi hexagonal box
            ctx.fillStyle = '#ec4899';
            ctx.fillRect(sx, col.y, 26, 26);
            ctx.fillStyle = '#facc15';
            ctx.fillRect(sx + 4, col.y + 4, 18, 18);
            ctx.fillStyle = '#000000';
            ctx.font = 'bold 9px sans-serif';
            ctx.fillText('チョコ', sx + 2, col.y + 16);
          } else {
            // Action Kamen Card
            ctx.fillStyle = '#9333ea';
            ctx.fillRect(sx, col.y, 22, 28);
            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.arc(sx + 11, col.y + 14, 8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Render Beams
      ctx.fillStyle = '#38bdf8';
      ctx.shadowColor = '#0284c7';
      ctx.shadowBlur = 10;
      s.beams.forEach(b => {
        ctx.fillRect(b.x, b.y, b.width, b.height);
      });
      ctx.shadowBlur = 0;

      // Render Boss (Level 5: Dimensional Action Kamen Guardian)
      if (gameState === 'boss') {
        const b = s.boss;
        b.y += Math.sin(p.frame * 0.05) * 1.5;
        drawActionKamen(ctx, b.x, b.y, {
          frame: p.frame,
          facing: 'left',
          isShootingBeam: b.attackCooldown < 20
        });
      }

      // Render Action Kamen companion when Action Beam power-up is active!
      if (p.actionBeamActive) {
        drawActionKamen(ctx, p.x + 38, p.y - 12, {
          frame: p.frame,
          facing: 'right',
          isShootingBeam: true
        });
      }

      // Render Particles
      s.particles.forEach(pt => {
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x, pt.y, 4, 4);
      });

      // Render Shinchan Player & Shiro
      if (p.invulnerableTimer % 6 < 3) {
        drawShinchan(ctx, p.x, p.y, {
          frame: p.frame,
          isJumping: p.isJumping,
          isSliding: p.isSliding,
          isRunning: true,
          isBuriBuri: p.isBuriBuri,
          facing: 'right'
        });
        drawShiro(ctx, p.x - 28, p.y + 24, p.frame);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [gameState, level]);

  const handleNextLevel = () => {
    if (level < 5) {
      setLevel(l => l + 1);
      setGameState('playing');
      sound.playJump();
    } else {
      setGameState('cutscene_ending');
    }
  };

  const restartGame = () => {
    setLives(3);
    setScore(0);
    setChocobiCount(0);
    setActionKamenMeter(0);
    setLevel(1);
    setGameState('playing');
    sound.startBgm('shinchan');
  };

  return (
    <div className="w-full flex flex-col items-center select-none bg-slate-950 min-h-screen">
      {/* Intro Story Cutscene Modal */}
      {gameState === 'cutscene_intro' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['shinchan_intro']}
          onComplete={() => setGameState('playing')}
        />
      )}

      {/* Ending Story Cutscene Modal */}
      {gameState === 'cutscene_ending' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['shinchan_ending']}
          onComplete={() => onMissionComplete(score + 1000)}
        />
      )}

      {/* Top Header HUD */}
      <div className="w-full max-w-4xl px-4 py-3 bg-slate-900 border-b-2 border-slate-800 flex items-center justify-between">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-arcade text-xs transition"
        >
          <ArrowLeft className="w-4 h-4 text-pink-400" />
          HUB
        </button>

        <div className="flex items-center gap-6">
          {/* Hearts */}
          <div className="flex items-center gap-1">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 ${i < lives ? 'text-red-500 fill-red-500' : 'text-slate-600'}`}
              />
            ))}
          </div>

          {/* Chocobi Count */}
          <div className="flex items-center gap-1.5 font-arcade text-xs text-pink-400">
            <span className="text-base">🍫</span>
            <span>{chocobiCount}</span>
          </div>

          {/* Score */}
          <div className="flex items-center gap-1.5 font-arcade text-xs text-amber-400">
            <Award className="w-4 h-4" />
            <span>{score} PTS</span>
          </div>

          {/* Action Kamen Meter */}
          <div className="hidden sm:flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <div className="w-24 h-3 bg-slate-800 rounded-full overflow-hidden border border-purple-500/30">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                style={{ width: `${actionKamenMeter}%` }}
              />
            </div>
          </div>
        </div>

        <div className="text-right">
          <span className="font-arcade text-[10px] text-slate-400 uppercase">LVL {level}/5</span>
          <p className="font-cartoon text-sm text-amber-300">{levelNames[level - 1]}</p>
        </div>
      </div>

      {/* Game Canvas Container */}
      <div className="w-full max-w-4xl relative overflow-hidden bg-slate-900 shadow-2xl border-x-2 border-slate-800 flex flex-col items-center">
        <canvas
          ref={canvasRef}
          width={800}
          height={400}
          className="w-full h-auto max-h-[480px] object-contain crt-overlay"
        />

        {/* Notification Toast */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/75 px-4 py-1.5 rounded-full border border-amber-400/50 text-amber-300 font-arcade text-[11px] pointer-events-none shadow-lg">
          {notification}
        </div>

        {/* Boss Health Bar if in Boss phase */}
        {gameState === 'boss' && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-64 bg-slate-950/90 p-2 rounded-xl border border-red-500 shadow-xl text-center">
            <span className="font-arcade text-[10px] text-red-400">GOLDEN GUARDIAN</span>
            <div className="w-full h-3 bg-slate-800 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-red-600 transition-all"
                style={{ width: `${bossHp}%` }}
              />
            </div>
          </div>
        )}

        {/* Level Clear Overlay */}
        {gameState === 'level_clear' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
            <h2 className="font-arcade text-2xl text-amber-400 mb-2">STAGE {level} CLEARED!</h2>
            <p className="font-cartoon text-xl text-pink-300 mb-6">“Mummy se bach gaye! Ab agla stage!”</p>
            <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 mb-6 w-64">
              <div className="flex justify-between text-xs font-arcade text-slate-300 mb-2">
                <span>Chocobi Collected:</span>
                <span className="text-pink-400">{chocobiCount}</span>
              </div>
              <div className="flex justify-between text-xs font-arcade text-slate-300">
                <span>Total Score:</span>
                <span className="text-amber-400">{score}</span>
              </div>
            </div>
            <button
              onClick={handleNextLevel}
              className="px-8 py-3 bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-slate-950 font-arcade text-sm font-bold rounded-xl shadow-lg transition active:scale-95"
            >
              NEXT STAGE ({level + 1}/5)
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
            <h2 className="font-arcade text-3xl text-red-500 mb-2">MUMMY CAUGHT SHINCHAN!</h2>
            <p className="font-cartoon text-xl text-amber-300 mb-6">“Ab toh kamra saaf karna hi padega!”</p>
            <div className="flex gap-4">
              <button
                onClick={restartGame}
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-arcade text-xs font-bold rounded-xl shadow-lg transition"
              >
                <RotateCcw className="w-4 h-4" />
                TRY AGAIN
              </button>
              <button
                onClick={onBackToHub}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs rounded-xl transition"
              >
                BACK TO HUB
              </button>
            </div>
          </div>
        )}
      </div>

      {/* On-Screen Touch Controls & Keyboard Instructions */}
      <div className="w-full max-w-4xl">
        <TouchGamepad
          onPress={(act) => {
            if (act === 'up') triggerJump();
            if (act === 'down') triggerSlide();
            if (act === 'action1') triggerJump();
            if (act === 'action2') triggerActionBeam();
            if (act === 'action3') triggerBuriBuri();
          }}
          onRelease={() => {}}
          button1Label="JUMP"
          button2Label="BEAM"
          button3Label="BURI"
        />

        <div className="p-3 bg-slate-950 text-slate-400 text-[11px] font-sans flex flex-wrap justify-between items-center border-t border-slate-800">
          <span>🎮 <b>Controls:</b> [W / UP] Jump • [S / DOWN] Slide • [J] Action Beam • [K] Buri Buri Stun • [L] Shiro Fetch</span>
          <span className="text-pink-400 font-cartoon text-base">“Chocobi bachao, duniya jeeto!”</span>
        </div>
      </div>
    </div>
  );
};
