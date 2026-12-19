import React, { useRef, useEffect, useState } from 'react';
import { sound } from '../audio/soundEngine';
import { TouchGamepad } from '../components/TouchGamepad';
import { CutsceneModal } from '../components/CutsceneModal';
import { STORY_CUTSCENES } from '../data/storyData';
import { drawNobita, drawDoraemon, drawGian } from '../graphics/characterRenderer';
import { drawAnimeFutureTokyo } from '../graphics/backgroundRenderer';
import { Heart, Award, ArrowLeft, RotateCcw, Compass, DoorClosed, Minimize2, Radio } from 'lucide-react';

interface GameProps {
  onBackToHub: () => void;
  onMissionComplete: (score: number) => void;
}

type GadgetType = 'bamboo_copter' | 'anywhere_door' | 'small_light' | 'air_cannon';

export const DoraemonGadgets: React.FC<GameProps> = ({ onBackToHub, onMissionComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [level, setLevel] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [fuel, setFuel] = useState<number>(100);
  const [activeGadget, setActiveGadget] = useState<GadgetType>('bamboo_copter');
  const [dorayakiCount, setDorayakiCount] = useState<number>(0);
  const [gameState, setGameState] = useState<'cutscene_intro' | 'playing' | 'boss' | 'level_clear' | 'gameover' | 'cutscene_ending'>('cutscene_intro');
  const [bossHp, setBossHp] = useState<number>(100);
  const [notification, setNotification] = useState<string>('Press 1-4 to switch gadgets! Bamboo Copter lets you fly!');

  const stateRef = useRef({
    player: {
      x: 80,
      y: 280,
      width: 44,
      height: 52,
      vx: 0,
      vy: 0,
      isGrounded: true,
      isFlying: false,
      isShrunk: false,
      fuel: 100,
      invuln: 0,
      frame: 0
    },
    cameraX: 0,
    gadget: 'bamboo_copter' as GadgetType,
    doors: [] as Array<{ x: number; y: number; connectedTo?: { x: number; y: number } }>,
    airBlasts: [] as Array<{ x: number; y: number; vx: number }>,
    obstacles: [] as Array<{ x: number; y: number; width: number; height: number; type: string; shrunk?: boolean; hit?: boolean }>,
    collectibles: [] as Array<{ x: number; y: number; type: 'dorayaki' | 'battery'; collected?: boolean }>,
    soundNotes: [] as Array<{ x: number; y: number; vx: number; vy: number; note: string }>,
    boss: {
      x: 620,
      y: 160,
      width: 120,
      height: 140,
      hp: 100,
      vy: 1.5,
      attackCooldown: 40
    },
    levelExitX: 1800,
    keys: { left: false, right: false, up: false, down: false, action: false }
  });

  const levelNames = [
    'The Gadget Laboratory',
    'The Floating City',
    'The Giant School',
    'Gian\'s Sound Dimension',
    'The Concert That Breaks Time & Mecha-Gian'
  ];

  const setupLevel = (lvl: number) => {
    const s = stateRef.current;
    s.player.x = 80;
    s.player.y = 280;
    s.player.vx = 0;
    s.player.vy = 0;
    s.player.fuel = 100;
    s.cameraX = 0;
    s.doors = [];
    s.airBlasts = [];
    s.soundNotes = [];
    s.obstacles = [];
    s.collectibles = [];
    setFuel(100);

    s.levelExitX = 1600 + lvl * 300;

    // Build obstacles and puzzle switches
    const count = 10 + lvl * 3;
    for (let i = 1; i <= count; i++) {
      const x = 300 + i * 160;
      // Tall barrier, pit, or sound amplifier
      const type = (i % 3 === 0) ? 'giant_block' : (i % 2 === 0 ? 'sound_speaker' : 'pit_gate');
      s.obstacles.push({
        x,
        y: type === 'giant_block' ? 180 : 250,
        width: type === 'giant_block' ? 50 : 36,
        height: type === 'giant_block' ? 120 : 60,
        type,
        shrunk: false
      });

      // Dorayaki or battery
      s.collectibles.push({
        x: x - 60,
        y: 220 - (i % 3) * 40,
        type: (i % 2 === 0) ? 'dorayaki' : 'battery',
        collected: false
      });
    }

    if (lvl === 5) {
      s.boss.hp = 100;
      setBossHp(100);
    }
  };

  useEffect(() => {
    sound.startBgm('doraemon');
    return () => sound.stopBgm();
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = true;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = true;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) {
        keys.up = true;
        triggerJumpOrFly();
      }
      if (['ArrowDown', 'KeyS'].includes(e.code)) keys.down = true;

      // Gadget Select Keys 1-4
      if (e.code === 'Digit1') switchGadget('bamboo_copter');
      if (e.code === 'Digit2') switchGadget('anywhere_door');
      if (e.code === 'Digit3') switchGadget('small_light');
      if (e.code === 'Digit4') switchGadget('air_cannon');

      if (e.code === 'KeyJ' || e.code === 'KeyE') {
        useActiveGadget();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = false;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = false;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) keys.up = false;
      if (['ArrowDown', 'KeyS'].includes(e.code)) keys.down = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [activeGadget]);

  const switchGadget = (g: GadgetType) => {
    stateRef.current.gadget = g;
    setActiveGadget(g);
    sound.playGadgetSwoosh();
    if (g === 'bamboo_copter') setNotification('Bamboo Copter equipped! Hold UP to fly!');
    if (g === 'anywhere_door') setNotification('Anywhere Door equipped! Press ACTION to teleport ahead!');
    if (g === 'small_light') setNotification('Small Light equipped! Press ACTION to shrink obstacles!');
    if (g === 'air_cannon') setNotification('Air Cannon equipped! Press ACTION to fire concussive blasts!');
  };

  const triggerJumpOrFly = () => {
    const p = stateRef.current.player;
    if (stateRef.current.gadget === 'bamboo_copter' && p.fuel > 0) {
      p.vy = -7.5;
      p.fuel = Math.max(0, p.fuel - 4);
      setFuel(p.fuel);
      sound.playJump();
    } else if (p.isGrounded) {
      p.vy = -12;
      p.isGrounded = false;
      sound.playJump();
    }
  };

  const useActiveGadget = () => {
    const s = stateRef.current;
    const p = s.player;

    if (activeGadget === 'anywhere_door') {
      sound.playGadgetSwoosh();
      p.x += 160; // Warp forward through wall
      s.cameraX += 80;
      setNotification('WARPED through the Anywhere Door!');
    } else if (activeGadget === 'small_light') {
      sound.playLaser();
      setNotification('Small Light shrank nearby obstacles!');
      s.obstacles.forEach(obs => {
        if (Math.abs((obs.x - s.cameraX) - p.x) < 200) {
          obs.shrunk = true;
          obs.height = 25;
          obs.y = 280;
        }
      });
      if (gameState === 'boss') {
        s.boss.hp -= 10;
        setBossHp(Math.max(0, s.boss.hp));
      }
    } else if (activeGadget === 'air_cannon') {
      sound.playAirCannon();
      s.airBlasts.push({
        x: p.x + 35,
        y: p.y + 20,
        vx: 14
      });
      setNotification('AIR CANNON BLAST!');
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
      if (s.keys.left) p.vx = -4.5;
      else if (s.keys.right) p.vx = 4.5;
      else p.vx *= 0.8;

      p.x += p.vx;
      if (p.x < 30) p.x = 30;

      // Vertical Physics & Flying
      if (s.keys.up && s.gadget === 'bamboo_copter' && p.fuel > 0) {
        p.vy = -5.5;
        p.fuel = Math.max(0, p.fuel - 0.25);
        setFuel(Math.round(p.fuel));
      } else {
        p.vy += 0.55; // Gravity
      }

      p.y += p.vy;
      if (p.y >= 280) {
        p.y = 280;
        p.vy = 0;
        p.isGrounded = true;
        // Recharge copter fuel when on ground
        if (p.fuel < 100) {
          p.fuel = Math.min(100, p.fuel + 0.4);
          setFuel(Math.round(p.fuel));
        }
      }

      if (p.invuln > 0) p.invuln--;

      // Camera follow
      if (p.x > 350) {
        s.cameraX += (p.x - 350) * 0.1;
        p.x = 350;
      }

      // Air Blasts logic
      s.airBlasts.forEach(b => {
        b.x += b.vx;
      });
      s.airBlasts = s.airBlasts.filter(b => b.x < 850);

      // Boss Music Notes Spawn
      if (gameState === 'boss') {
        s.boss.y += Math.sin(p.frame * 0.05) * 2;
        s.boss.attackCooldown--;
        if (s.boss.attackCooldown <= 0) {
          s.boss.attackCooldown = 55;
          sound.playHit();
          s.soundNotes.push({
            x: s.boss.x,
            y: s.boss.y + 40,
            vx: -5.5,
            vy: (Math.random() - 0.5) * 2,
            note: '🎵'
          });
        }
      }

      // Update Sound Notes
      s.soundNotes.forEach(sn => {
        sn.x += sn.vx;
        sn.y += sn.vy;
        // Hit player
        if (Math.abs(sn.x - p.x) < 30 && Math.abs(sn.y - p.y) < 30 && p.invuln === 0) {
          p.invuln = 50;
          sound.playHit();
          setLives(l => {
            if (l <= 1) {
              setGameState('gameover');
              sound.playGameOver();
              return 0;
            }
            return l - 1;
          });
          setNotification('HIT by Gian\'s screeching note!');
        }
      });
      s.soundNotes = s.soundNotes.filter(sn => sn.x > -50);

      // Check Air Blasts hitting Notes or Boss
      s.airBlasts.forEach(b => {
        s.soundNotes.forEach(sn => {
          if (Math.abs(b.x - sn.x) < 35 && Math.abs(b.y - sn.y) < 35) {
            sn.x = -100; // destroy note
            sound.playAirCannon();
            setScore(sc => sc + 80);
          }
        });

        if (gameState === 'boss') {
          if (Math.abs(b.x - s.boss.x) < 60 && Math.abs(b.y - s.boss.y) < 70) {
            s.boss.hp -= 10;
            setBossHp(Math.max(0, s.boss.hp));
            sound.playHit();
            b.x = 999;
            if (s.boss.hp <= 0) {
              sound.playVictory();
              setGameState('cutscene_ending');
            }
          }
        }
      });

      // Obstacles Collision
      s.obstacles.forEach(obs => {
        const sx = obs.x - s.cameraX;
        if (!obs.shrunk && sx > p.x - 20 && sx < p.x + obs.width && p.y + p.height > obs.y) {
          if (p.invuln === 0) {
            p.invuln = 60;
            sound.playHit();
            setLives(l => {
              if (l <= 1) {
                setGameState('gameover');
                sound.playGameOver();
                return 0;
              }
              return l - 1;
            });
            setNotification('Blocked! Use Small Light or Anywhere Door!');
          }
        }
      });

      // Collectibles
      s.collectibles.forEach(col => {
        const sx = col.x - s.cameraX;
        if (!col.collected && Math.abs(sx - p.x) < 35 && Math.abs(col.y - p.y) < 40) {
          col.collected = true;
          sound.playCoin();
          if (col.type === 'dorayaki') {
            setDorayakiCount(d => d + 1);
            setScore(sc => sc + 150);
            setNotification('Dorayaki collected! Yum!');
          } else {
            p.fuel = 100;
            setFuel(100);
            setNotification('Gadget Battery Recharged 100%!');
          }
        }
      });

      // Check level clear
      if (s.cameraX >= s.levelExitX) {
        if (level === 5 && gameState !== 'boss') {
          setGameState('boss');
          setNotification('BOSS FIGHT: Mecha-Speaker Gian starts singing!');
        } else if (level < 5) {
          sound.playVictory();
          setGameState('level_clear');
          return;
        }
      }

      // --- RENDER CANVAS ---
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lush 22nd Century Neo-Tokyo Anime Parallax Background
      drawAnimeFutureTokyo(ctx, canvas.width, canvas.height, {
        cameraX: s.cameraX,
        frame: p.frame
      });

      // Render Anywhere Doors
      s.doors.forEach(d => {
        const dx = d.x - s.cameraX;
        if (dx > -50 && dx < canvas.width + 50) {
          // Iconic Pink Anywhere Door
          ctx.fillStyle = '#ec4899';
          ctx.beginPath();
          ctx.roundRect(dx, d.y, 44, 76, 4);
          ctx.fill();
          ctx.strokeStyle = '#be185d';
          ctx.lineWidth = 3;
          ctx.stroke();

          // Door Panels
          ctx.fillStyle = '#f472b6';
          ctx.fillRect(dx + 6, d.y + 8, 32, 28);
          ctx.fillRect(dx + 6, d.y + 42, 32, 28);

          // Golden Knob
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(dx + 36, d.y + 38, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Render Obstacles
      s.obstacles.forEach(obs => {
        const sx = obs.x - s.cameraX;
        if (sx > -60 && sx < canvas.width + 60) {
          if (obs.type === 'giant_block') {
            ctx.fillStyle = obs.shrunk ? '#38bdf8' : '#e0f2fe';
            ctx.fillRect(sx, obs.y, obs.width, obs.height);
            ctx.fillStyle = '#0284c7';
            ctx.strokeRect(sx, obs.y, obs.width, obs.height);
          } else {
            // Sound Speaker
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(sx, obs.y, obs.width, obs.height);
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(sx + obs.width / 2, obs.y + obs.height / 2, 12, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Render Collectibles (Dorayaki & Battery)
      s.collectibles.forEach(col => {
        const sx = col.x - s.cameraX;
        if (!col.collected && sx > -40 && sx < canvas.width + 40) {
          if (col.type === 'dorayaki') {
            // Brown fluffy pancake
            ctx.fillStyle = '#b45309';
            ctx.beginPath();
            ctx.ellipse(sx + 14, col.y + 14, 14, 10, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#78350f';
            ctx.fillRect(sx + 6, col.y + 13, 16, 3);
          } else {
            // Battery
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(sx + 4, col.y + 4, 16, 20);
            ctx.fillStyle = '#facc15';
            ctx.fillText('⚡', sx + 8, col.y + 18);
          }
        }
      });

      // Render Air Cannon Blasts
      ctx.fillStyle = '#e0f2fe';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      s.airBlasts.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 14, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // Render Sound Notes
      ctx.font = '24px sans-serif';
      s.soundNotes.forEach(sn => {
        ctx.fillText(sn.note, sn.x, sn.y);
      });

      // Render Boss (Super Karaoke Gian singing with microphone!)
      if (gameState === 'boss') {
        const b = s.boss;
        drawGian(ctx, b.x, b.y - 10, {
          frame: p.frame,
          facing: 'left',
          isSinging: true
        });
      }

      // Render Player (Nobita with Doraemon companion)
      if (p.invuln % 6 < 3) {
        drawNobita(ctx, p.x, p.y, {
          frame: p.frame,
          isFlying: p.y < 275,
          hasCopter: s.gadget === 'bamboo_copter',
          isRunning: Math.abs(p.vx) > 0.5,
          facing: p.vx < 0 ? 'left' : 'right'
        });
        drawDoraemon(ctx, p.x - 36, p.y + 4, {
          frame: p.frame,
          isFlying: true,
          facing: 'right'
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [gameState, level, activeGadget]);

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
    setDorayakiCount(0);
    setLevel(1);
    setGameState('playing');
    sound.startBgm('doraemon');
  };

  return (
    <div className="w-full flex flex-col items-center select-none bg-slate-950 min-h-screen">
      {/* Intro Story Cutscene Modal */}
      {gameState === 'cutscene_intro' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['doraemon_intro']}
          onComplete={() => setGameState('playing')}
        />
      )}

      {/* Ending Story Cutscene Modal */}
      {gameState === 'cutscene_ending' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['doraemon_ending']}
          onComplete={() => onMissionComplete(score + 1000)}
        />
      )}

      {/* Top Header HUD */}
      <div className="w-full max-w-4xl px-4 py-3 bg-slate-900 border-b-2 border-slate-800 flex items-center justify-between">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-arcade text-xs transition"
        >
          <ArrowLeft className="w-4 h-4 text-sky-400" />
          HUB
        </button>

        <div className="flex items-center gap-5">
          {/* Hearts */}
          <div className="flex items-center gap-1">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 ${i < lives ? 'text-red-500 fill-red-500' : 'text-slate-600'}`}
              />
            ))}
          </div>

          {/* Dorayaki Count */}
          <div className="flex items-center gap-1.5 font-arcade text-xs text-amber-400">
            <span className="text-base">🥞</span>
            <span>{dorayakiCount}</span>
          </div>

          {/* Score */}
          <div className="flex items-center gap-1.5 font-arcade text-xs text-sky-400">
            <Award className="w-4 h-4" />
            <span>{score} PTS</span>
          </div>

          {/* Bamboo Copter Fuel */}
          <div className="hidden sm:flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            <div className="w-20 h-3 bg-slate-800 rounded-full overflow-hidden border border-cyan-500/30">
              <div
                className="h-full bg-cyan-400 transition-all"
                style={{ width: `${fuel}%` }}
              />
            </div>
          </div>
        </div>

        <div className="text-right">
          <span className="font-arcade text-[10px] text-slate-400 uppercase">LVL {level}/5</span>
          <p className="font-cartoon text-sm text-sky-300">{levelNames[level - 1]}</p>
        </div>
      </div>

      {/* Gadget Selector Bar (1-4) */}
      <div className="w-full max-w-4xl px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-center gap-3">
        {[
          { id: 'bamboo_copter' as GadgetType, name: 'Bamboo Copter [1]', icon: Compass, color: 'text-cyan-400' },
          { id: 'anywhere_door' as GadgetType, name: 'Anywhere Door [2]', icon: DoorClosed, color: 'text-pink-400' },
          { id: 'small_light' as GadgetType, name: 'Small Light [3]', icon: Minimize2, color: 'text-yellow-400' },
          { id: 'air_cannon' as GadgetType, name: 'Air Cannon [4]', icon: Radio, color: 'text-sky-400' },
        ].map(g => {
          const Icon = g.icon;
          const isActive = activeGadget === g.id;
          return (
            <button
              key={g.id}
              onClick={() => switchGadget(g.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-arcade transition ${
                isActive
                  ? 'bg-sky-600/30 border-sky-400 text-sky-200 shadow-md'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${g.color}`} />
              <span className="hidden sm:inline">{g.name}</span>
            </button>
          );
        })}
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
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/75 px-4 py-1.5 rounded-full border border-sky-400/50 text-sky-300 font-arcade text-[11px] pointer-events-none shadow-lg">
          {notification}
        </div>

        {/* Boss Health Bar */}
        {gameState === 'boss' && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-64 bg-slate-950/90 p-2 rounded-xl border border-red-500 shadow-xl text-center">
            <span className="font-arcade text-[10px] text-red-400">MECHA-SPEAKER GIAN</span>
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
            <h2 className="font-arcade text-2xl text-sky-400 mb-2">STAGE {level} COMPLETED!</h2>
            <p className="font-cartoon text-xl text-amber-300 mb-6">“Gian ke sound wave se bach gaye!”</p>
            <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 mb-6 w-64">
              <div className="flex justify-between text-xs font-arcade text-slate-300 mb-2">
                <span>Dorayaki Collected:</span>
                <span className="text-amber-400">{dorayakiCount}</span>
              </div>
              <div className="flex justify-between text-xs font-arcade text-slate-300">
                <span>Total Score:</span>
                <span className="text-sky-400">{score}</span>
              </div>
            </div>
            <button
              onClick={handleNextLevel}
              className="px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-arcade text-sm font-bold rounded-xl shadow-lg transition active:scale-95"
            >
              NEXT STAGE ({level + 1}/5)
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
            <h2 className="font-arcade text-3xl text-red-500 mb-2">NOBITA COLLAPSED!</h2>
            <p className="font-cartoon text-xl text-amber-300 mb-6">“Gian ke gaane ne kaan ke parde faad diye!”</p>
            <div className="flex gap-4">
              <button
                onClick={restartGame}
                className="flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-arcade text-xs font-bold rounded-xl shadow-lg transition"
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
            if (act === 'up') {
              keys.up = true;
              triggerJumpOrFly();
            }
            if (act === 'action1') triggerJumpOrFly();
            if (act === 'action2') useActiveGadget();
            if (act === 'action3') {
              // Cycle gadget
              const order: GadgetType[] = ['bamboo_copter', 'anywhere_door', 'small_light', 'air_cannon'];
              const next = order[(order.indexOf(activeGadget) + 1) % order.length];
              switchGadget(next);
            }
          }}
          onRelease={(act) => {
            const keys = stateRef.current.keys;
            if (act === 'left') keys.left = false;
            if (act === 'right') keys.right = false;
            if (act === 'up') keys.up = false;
          }}
          button1Label="FLY/JUMP"
          button2Label="USE GADGET"
          button3Label="SWAP GADGET"
        />

        <div className="p-3 bg-slate-950 text-slate-400 text-[11px] font-sans flex flex-wrap justify-between items-center border-t border-slate-800">
          <span>🎮 <b>Controls:</b> [A/D] Move • [W / SPACE] Fly/Jump • [1-4] Switch Gadget • [J / E] Use Gadget</span>
          <span className="text-sky-400 font-cartoon text-base">“Doraemon ke gadgets kabhi dhokha nahi dete!”</span>
        </div>
      </div>
    </div>
  );
};
