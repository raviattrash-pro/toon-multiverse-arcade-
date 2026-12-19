import React, { useRef, useEffect, useState } from 'react';
import { sound } from '../audio/soundEngine';
import { TouchGamepad } from '../components/TouchGamepad';
import { CutsceneModal } from '../components/CutsceneModal';
import { STORY_CUTSCENES } from '../data/storyData';
import { drawKorosuke, drawKiteretsu, drawKarakuriTitan } from '../graphics/characterRenderer';
import { drawAnimeKiteretsuWorkshop } from '../graphics/backgroundRenderer';
import { Heart, Award, ArrowLeft, RotateCcw, Shield, Wind, Sparkles } from 'lucide-react';

interface GameProps {
  onBackToHub: () => void;
  onMissionComplete: (score: number) => void;
}

export const KiteretsuDefense: React.FC<GameProps> = ({ onBackToHub, onMissionComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [level, setLevel] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [bakeryHealth, setBakeryHealth] = useState<number>(100);
  const [gears, setGears] = useState<number>(40);
  const [croquettes, setCroquettes] = useState<number>(3);
  const [korosukeHp, setKorosukeHp] = useState<number>(100);
  const [gameState, setGameState] = useState<'cutscene_intro' | 'playing' | 'boss' | 'level_clear' | 'gameover' | 'cutscene_ending'>('cutscene_intro');
  const [bossHp, setBossHp] = useState<number>(100);
  const [notification, setNotification] = useState<string>('Press SPACE / J to Slash! Protect the Croquette Shop!');

  const stateRef = useRef({
    player: {
      x: 380,
      y: 280,
      width: 44,
      height: 50,
      vx: 0,
      facing: 'right' as 'left' | 'right',
      isSlashing: false,
      slashTimer: 0,
      isWhirlwind: false,
      whirlwindTimer: 0,
      invuln: 0,
      frame: 0
    },
    enemies: [] as Array<{ x: number; y: number; vx: number; hp: number; maxHp: number; type: 'toy_robot' | 'statue' | 'lantern'; hitTimer?: number }>,
    traps: [] as Array<{ x: number; y: number; type: 'wind' | 'spring' | 'lantern'; timer: number }>,
    slashes: [] as Array<{ x: number; y: number; width: number; height: number; life: number }>,
    particles: [] as Array<{ x: number; y: number; vx: number; vy: number; color: string; life: number }>,
    waveTimer: 0,
    waveTarget: 800,
    boss: {
      x: 620,
      y: 180,
      width: 110,
      height: 130,
      hp: 100,
      vy: 1.5,
      attackCooldown: 60
    },
    keys: { left: false, right: false, slash: false, spin: false }
  });

  const levelNames = [
    'Laboratory Lockdown',
    'Save the Croquette Shop',
    'Butagorilla\'s Prank Fortress',
    'The Ancient Scroll\'s Secret',
    'The Perfect Machine & Dimensional Core'
  ];

  const setupLevel = (lvl: number) => {
    const s = stateRef.current;
    s.player.x = 380;
    s.enemies = [];
    s.traps = [];
    s.slashes = [];
    s.particles = [];
    s.waveTimer = 0;
    s.waveTarget = 800 + lvl * 150;
    setBakeryHealth(100);
    setKorosukeHp(100);

    if (lvl === 5) {
      s.boss.hp = 100;
      setBossHp(100);
    }
  };

  useEffect(() => {
    sound.startBgm('kiteretsu');
    return () => sound.stopBgm();
  }, []);

  // Controls Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = true;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = true;
      if (['Space', 'KeyJ'].includes(e.code)) triggerKatanaSlash();
      if (e.code === 'KeyK') triggerWhirlwind();
      if (e.code === 'KeyL') triggerEatCroquette();
      if (e.code === 'Digit1') placeTrap('wind');
      if (e.code === 'Digit2') placeTrap('spring');
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = false;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gears, croquettes]);

  const triggerKatanaSlash = () => {
    const p = stateRef.current.player;
    if (p.slashTimer <= 0) {
      p.isSlashing = true;
      p.slashTimer = 18;
      sound.playSlice();

      const slashX = p.facing === 'right' ? p.x + 36 : p.x - 30;
      stateRef.current.slashes.push({
        x: slashX,
        y: p.y + 10,
        width: 36,
        height: 36,
        life: 14
      });
      setNotification('KATANA SLASH! “Koraaaa!”');
    }
  };

  const triggerWhirlwind = () => {
    const p = stateRef.current.player;
    if (p.whirlwindTimer <= 0) {
      p.isWhirlwind = true;
      p.whirlwindTimer = 40;
      sound.playSlice();
      sound.playBuriBuri();

      stateRef.current.slashes.push({
        x: p.x - 40,
        y: p.y - 10,
        width: 120,
        height: 60,
        life: 30
      });
      setNotification('SAMURAI TOPKNOT WHIRLWIND SPIN!');
    }
  };

  const triggerEatCroquette = () => {
    if (croquettes > 0) {
      setCroquettes(c => c - 1);
      setKorosukeHp(100);
      sound.playCroquetteChomp();
      setNotification('Ate piping hot croquette! Full health restored!');
    } else {
      setNotification('Out of croquettes! Defeat enemies to earn more!');
    }
  };

  const placeTrap = (type: 'wind' | 'spring') => {
    const cost = type === 'wind' ? 20 : 30;
    if (gears >= cost) {
      setGears(g => g - cost);
      sound.playCoin();
      stateRef.current.traps.push({
        x: stateRef.current.player.x,
        y: 290,
        type,
        timer: 300
      });
      setNotification(type === 'wind' ? 'Tengu Wind Blower deployed!' : 'Spring Trap deployed!');
    } else {
      setNotification(`Need ${cost} gears for this invention!`);
    }
  };

  // 60 FPS Game Loop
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
      p.frame++;

      // Player Movement
      if (s.keys.left) {
        p.vx = -5;
        p.facing = 'left';
      } else if (s.keys.right) {
        p.vx = 5;
        p.facing = 'right';
      } else {
        p.vx *= 0.7;
      }

      p.x += p.vx;
      if (p.x < 120) p.x = 120; // Bakery shop boundary
      if (p.x > 720) p.x = 720;

      if (p.slashTimer > 0) p.slashTimer--;
      else p.isSlashing = false;

      if (p.whirlwindTimer > 0) p.whirlwindTimer--;
      else p.isWhirlwind = false;

      if (p.invuln > 0) p.invuln--;

      // Spawn Enemies during wave
      s.waveTimer++;
      if (gameState !== 'boss' && s.waveTimer < s.waveTarget && s.waveTimer % 70 === 0) {
        const type = Math.random() > 0.6 ? 'statue' : 'toy_robot';
        s.enemies.push({
          x: 780,
          y: 285,
          vx: type === 'statue' ? -1.8 : -2.8,
          hp: type === 'statue' ? 45 : 20,
          maxHp: type === 'statue' ? 45 : 20,
          type
        });
      }

      // Update Slashes
      s.slashes.forEach(sl => {
        sl.life--;
        // Hit enemies
        s.enemies.forEach(e => {
          if (Math.abs(sl.x - e.x) < 40 && Math.abs(sl.y - e.y) < 40) {
            e.hp -= 15;
            sound.playHit();
            e.vx = 4; // knockback
            if (e.hp <= 0) {
              setScore(sc => sc + 100);
              setGears(g => g + 10);
            }
          }
        });

        // Hit Boss
        if (gameState === 'boss') {
          if (Math.abs(sl.x - s.boss.x) < 60 && Math.abs(sl.y - s.boss.y) < 70) {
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
      s.slashes = s.slashes.filter(sl => sl.life > 0);

      // Update Traps
      s.traps.forEach(tr => {
        tr.timer--;
        s.enemies.forEach(e => {
          if (Math.abs(tr.x - e.x) < 40) {
            if (tr.type === 'wind') {
              e.x += 8; // blow away
            } else if (tr.type === 'spring') {
              e.y -= 12; // bounce into sky
              e.hp -= 10;
            }
          }
        });
      });
      s.traps = s.traps.filter(tr => tr.timer > 0);

      // Update Enemies
      s.enemies.forEach(e => {
        e.x += e.vx;
        if (e.vx > (e.type === 'statue' ? -1.8 : -2.8)) {
          e.vx -= 0.2; // restore forward velocity after knockback
        }

        // Hit Bakery Shop
        if (e.x <= 130) {
          e.x = -100; // consumed
          sound.playHit();
          setBakeryHealth(bh => {
            if (bh <= 15) {
              setGameState('gameover');
              sound.playGameOver();
              return 0;
            }
            return bh - 15;
          });
          setNotification('Bakery attacked! Stop the robots!');
        }

        // Hit Korosuke
        if (Math.abs(e.x - p.x) < 30 && p.invuln === 0) {
          p.invuln = 50;
          sound.playHit();
          setKorosukeHp(hp => {
            if (hp <= 20) {
              setGameState('gameover');
              sound.playGameOver();
              return 0;
            }
            return hp - 20;
          });
        }
      });
      s.enemies = s.enemies.filter(e => e.hp > 0 && e.x > 0);

      // Boss logic (Stage 5)
      if (gameState === 'boss') {
        const b = s.boss;
        b.y += Math.sin(p.frame * 0.05) * 1.5;
        b.attackCooldown--;
        if (b.attackCooldown <= 0) {
          b.attackCooldown = 80;
          // Spawn minion
          s.enemies.push({
            x: b.x,
            y: 285,
            vx: -3.5,
            hp: 25,
            maxHp: 25,
            type: 'toy_robot'
          });
        }
      }

      // Check level clear
      if (gameState !== 'boss' && s.waveTimer >= s.waveTarget && s.enemies.length === 0) {
        if (level === 5) {
          setGameState('boss');
          setNotification('BOSS FIGHT: The Perfect Machine awakens!');
        } else {
          sound.playVictory();
          setGameState('level_clear');
          return;
        }
      }

      // --- RENDER CANVAS ---
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Traditional Edo/Modern Japanese Neighborhood Anime Courtyard & Mt Fuji
      drawAnimeKiteretsuWorkshop(ctx, canvas.width, canvas.height, {
        frame: p.frame
      });

      // Kiteretsu standing on roof of workshop cheering Korosuke with inventor scroll
      drawKiteretsu(ctx, 40, 115, p.frame);

      // Render Traps
      s.traps.forEach(tr => {
        if (tr.type === 'wind') {
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(tr.x - 10, tr.y, 20, 35);
          ctx.fillText('💨', tr.x - 8, tr.y + 20);
        } else {
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(tr.x - 12, tr.y + 10, 24, 20);
          ctx.fillText('🌀', tr.x - 10, tr.y + 24);
        }
      });

      // Render Enemies
      s.enemies.forEach(e => {
        if (e.type === 'statue') {
          // Giant Prank Statue
          ctx.fillStyle = '#15803d';
          ctx.fillRect(e.x, e.y - 20, 36, 60);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(e.x + 6, e.y - 12, 24, 10);
        } else {
          // Toy robot
          ctx.fillStyle = '#64748b';
          ctx.fillRect(e.x, e.y, 28, 42);
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(e.x + 14, e.y + 12, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        // Enemy HP bar
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(e.x, e.y - 10, 28, 4);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(e.x, e.y - 10, (e.hp / e.maxHp) * 28, 4);
      });

      // Render Slashes
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 10;
      s.slashes.forEach(sl => {
        ctx.beginPath();
        ctx.arc(sl.x + sl.width / 2, sl.y + sl.height / 2, sl.width / 2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // Render Boss (Ancient Karakuri Titan Clockwork Automaton)
      if (gameState === 'boss') {
        const b = s.boss;
        drawKarakuriTitan(ctx, b.x, b.y - 20, p.frame, b.hp / 100);
      }

      // Render Korosuke (Authentic Anime Vector)
      if (p.invuln % 6 < 3) {
        drawKorosuke(ctx, p.x, p.y, {
          frame: p.frame,
          isRunning: Math.abs(p.vx) > 0.5,
          isSlashing: p.isSlashing,
          isWhirlwind: p.isWhirlwind,
          facing: p.facing
        });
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
    setLevel(1);
    setScore(0);
    setGears(40);
    setCroquettes(3);
    setGameState('playing');
    sound.startBgm('kiteretsu');
  };

  return (
    <div className="w-full flex flex-col items-center select-none bg-slate-950 min-h-screen">
      {/* Intro Story Cutscene Modal */}
      {gameState === 'cutscene_intro' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['kiteretsu_intro']}
          onComplete={() => setGameState('playing')}
        />
      )}

      {/* Ending Story Cutscene Modal */}
      {gameState === 'cutscene_ending' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['kiteretsu_ending']}
          onComplete={() => onMissionComplete(score + 1000)}
        />
      )}

      {/* Top Header HUD */}
      <div className="w-full max-w-4xl px-4 py-3 bg-slate-900 border-b-2 border-slate-800 flex items-center justify-between">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-arcade text-xs transition"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" />
          HUB
        </button>

        <div className="flex items-center gap-5">
          {/* Korosuke HP */}
          <div className="flex items-center gap-1.5 text-xs font-arcade">
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span className="text-red-400">{korosukeHp}%</span>
          </div>

          {/* Bakery Shop Defense */}
          <div className="flex items-center gap-1.5 text-xs font-arcade">
            <Shield className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300">BAKERY {bakeryHealth}%</span>
          </div>

          {/* Gears */}
          <div className="flex items-center gap-1.5 text-xs font-arcade text-sky-400">
            <span>⚙️ {gears}</span>
          </div>

          {/* Croquettes Available */}
          <div className="flex items-center gap-1.5 text-xs font-arcade text-yellow-400">
            <span>🥟 {croquettes}</span>
          </div>

          {/* Score */}
          <div className="hidden sm:flex items-center gap-1.5 font-arcade text-xs text-amber-400">
            <Award className="w-4 h-4" />
            <span>{score} PTS</span>
          </div>
        </div>

        <div className="text-right">
          <span className="font-arcade text-[10px] text-slate-400 uppercase">STAGE {level}/5</span>
          <p className="font-cartoon text-sm text-amber-300">{levelNames[level - 1]}</p>
        </div>
      </div>

      {/* Quick Inventions Bar */}
      <div className="w-full max-w-4xl px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-center gap-3">
        <button
          onClick={() => placeTrap('wind')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 rounded-xl text-xs font-arcade transition"
        >
          <Wind className="w-4 h-4 text-sky-400" />
          <span>Tengu Blower [1] (20⚙️)</span>
        </button>
        <button
          onClick={() => placeTrap('spring')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 rounded-xl text-xs font-arcade transition"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Spring Trap [2] (30⚙️)</span>
        </button>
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

        {/* Boss Health Bar */}
        {gameState === 'boss' && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-64 bg-slate-950/90 p-2 rounded-xl border border-purple-500 shadow-xl text-center">
            <span className="font-arcade text-[10px] text-purple-400">THE PERFECT MACHINE</span>
            <div className="w-full h-3 bg-slate-800 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-purple-600 transition-all"
                style={{ width: `${bossHp}%` }}
              />
            </div>
          </div>
        )}

        {/* Level Clear Overlay */}
        {gameState === 'level_clear' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
            <h2 className="font-arcade text-2xl text-amber-400 mb-2">STAGE {level} DEFENDED!</h2>
            <p className="font-cartoon text-xl text-yellow-300 mb-6">“Samurai honor upheld! Bakery is safe!”</p>
            <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 mb-6 w-64">
              <div className="flex justify-between text-xs font-arcade text-slate-300 mb-2">
                <span>Gears Gathered:</span>
                <span className="text-sky-400">{gears}</span>
              </div>
              <div className="flex justify-between text-xs font-arcade text-slate-300">
                <span>Total Score:</span>
                <span className="text-amber-400">{score}</span>
              </div>
            </div>
            <button
              onClick={handleNextLevel}
              className="px-8 py-3 bg-gradient-to-r from-amber-500 to-red-500 hover:from-amber-400 hover:to-red-400 text-slate-950 font-arcade text-sm font-bold rounded-xl shadow-lg transition active:scale-95"
            >
              NEXT STAGE ({level + 1}/5)
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
            <h2 className="font-arcade text-3xl text-red-500 mb-2">BAKERY DESTROYED!</h2>
            <p className="font-cartoon text-xl text-amber-300 mb-6">“Korosuke ke saare croquettes chori ho gaye!”</p>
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

      {/* On-Screen Touch Controls */}
      <div className="w-full max-w-4xl">
        <TouchGamepad
          onPress={(act) => {
            const keys = stateRef.current.keys;
            if (act === 'left') keys.left = true;
            if (act === 'right') keys.right = true;
            if (act === 'action1') triggerKatanaSlash();
            if (act === 'action2') triggerWhirlwind();
            if (act === 'action3') triggerEatCroquette();
          }}
          onRelease={(act) => {
            const keys = stateRef.current.keys;
            if (act === 'left') keys.left = false;
            if (act === 'right') keys.right = false;
          }}
          button1Label="KATANA"
          button2Label="WHIRLWIND"
          button3Label="EAT CROQUETTE"
        />

        <div className="p-3 bg-slate-950 text-slate-400 text-[11px] font-sans flex flex-wrap justify-between items-center border-t border-slate-800">
          <span>🎮 <b>Controls:</b> [A/D] Move • [SPACE / J] Katana Slash • [K] Whirlwind Spin • [L] Eat Croquette</span>
          <span className="text-amber-400 font-cartoon text-base">“Koraaaa! Croquettes ko haath mat lagao!”</span>
        </div>
      </div>
    </div>
  );
};
