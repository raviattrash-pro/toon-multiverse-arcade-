import React, { useRef, useEffect, useState } from 'react';
import { sound } from '../audio/soundEngine';
import { TouchGamepad } from '../components/TouchGamepad';
import { CutsceneModal } from '../components/CutsceneModal';
import { STORY_CUTSCENES } from '../data/storyData';
import { drawRyotsu, drawHonda, drawChiefOhara, drawBankTruckBoss } from '../graphics/characterRenderer';
import { drawAnimeTokyoPursuit } from '../graphics/backgroundRenderer';
import { Heart, Coins, ArrowLeft, RotateCcw, Gauge, ShieldAlert } from 'lucide-react';

interface GameProps {
  onBackToHub: () => void;
  onMissionComplete: (score: number) => void;
}

export const KochikamePursuit: React.FC<GameProps> = ({ onBackToHub, onMissionComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [level, setLevel] = useState<number>(1);
  const [cashEarned, setCashEarned] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [pedalTurbo, setPedalTurbo] = useState<number>(100);
  const [hondaBerserkTime, setHondaBerserkTime] = useState<number>(0);
  const [gameState, setGameState] = useState<'cutscene_intro' | 'playing' | 'boss' | 'level_clear' | 'gameover' | 'cutscene_ending'>('cutscene_intro');
  const [bossHp, setBossHp] = useState<number>(100);
  const [notification, setNotification] = useState<string>('Mash SPACE/ACTION to SUPER-PEDAL! Steer with A/D or Left/Right!');

  const stateRef = useRef({
    player: {
      x: 380,
      y: 300,
      width: 40,
      height: 60,
      vx: 0,
      speed: 6,
      turboCharge: 100,
      hondaActive: false,
      hondaTimer: 0,
      invuln: 0,
      frame: 0
    },
    cameraY: 0,
    chiefAlertMeter: 20, // Police pursuit meter
    traffic: [] as Array<{ x: number; y: number; width: number; height: number; speed: number; type: 'sedan' | 'police' | 'barrier' | 'truck'; hit?: boolean }>,
    coins: [] as Array<{ x: number; y: number; val: number; collected?: boolean }>,
    powerups: [] as Array<{ x: number; y: number; type: 'honda' | 'nakagawa_ramp'; collected?: boolean }>,
    boss: {
      x: 350,
      y: -2200,
      width: 100,
      height: 120,
      hp: 100,
      vx: 2
    },
    distanceTravelled: 0,
    levelTargetDistance: 2500,
    keys: { left: false, right: false, up: false, down: false, pedal: false }
  });

  const levelNames = [
    'Kameari Cash Dash',
    'The Chief Is Coming!',
    'Nakagawa\'s Impossible Investment',
    'Honda Goes Berserk',
    'The Great Tokyo Money Storm & Traffic Engine'
  ];

  const setupLevel = (lvl: number) => {
    const s = stateRef.current;
    s.player.x = 380;
    s.player.vx = 0;
    s.player.speed = 6 + lvl * 0.8;
    s.distanceTravelled = 0;
    s.chiefAlertMeter = 20;
    s.traffic = [];
    s.coins = [];
    s.powerups = [];
    s.player.hondaActive = false;
    s.player.hondaTimer = 0;

    s.levelTargetDistance = 2400 + lvl * 500;

    // Populate traffic lanes (4 lanes across road: x ~ 180, 290, 400, 510)
    const lanes = [190, 300, 410, 520];
    const count = 16 + lvl * 5;
    for (let i = 1; i <= count; i++) {
      const y = -i * 180;
      const lane = lanes[Math.floor(Math.random() * lanes.length)];
      const type = (lvl > 1 && Math.random() > 0.6) ? 'police' : (Math.random() > 0.5 ? 'sedan' : 'barrier');
      s.traffic.push({
        x: lane,
        y,
        width: type === 'barrier' ? 50 : 44,
        height: type === 'barrier' ? 24 : 70,
        speed: type === 'police' ? 3 : (type === 'barrier' ? 0 : 2),
        type: type as 'barrier' | 'police' | 'sedan',
      });

      // Spawn Coins / Bags
      s.coins.push({
        x: lanes[Math.floor(Math.random() * lanes.length)] + 10,
        y: y + 80,
        val: 10000
      });

      // Spawn Powerups (Honda motorcycle or Nakagawa ramp)
      if (i % 6 === 0) {
        s.powerups.push({
          x: lanes[Math.floor(Math.random() * lanes.length)],
          y: y + 40,
          type: Math.random() > 0.5 ? 'honda' : 'nakagawa_ramp'
        });
      }
    }

    if (lvl === 5) {
      s.boss.hp = 100;
      s.boss.y = -s.levelTargetDistance + 400;
      setBossHp(100);
    }
  };

  useEffect(() => {
    sound.startBgm('kochikame');
    return () => sound.stopBgm();
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = true;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = true;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) {
        triggerPedalMash();
      }
      if (e.code === 'KeyJ') {
        triggerPedalMash();
      }
      if (e.code === 'KeyK') {
        triggerHondaAssist();
      }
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
  }, []);

  const triggerPedalMash = () => {
    const p = stateRef.current.player;
    sound.playBikeBell();
    p.speed = Math.min(16, p.speed + 1.2);
    setPedalTurbo(Math.min(100, Math.round(p.speed * 6.5)));
    setNotification('TURBO PEDALING! Speeding through Tokyo!');
  };

  const triggerHondaAssist = () => {
    const p = stateRef.current.player;
    p.hondaActive = true;
    p.hondaTimer = 180;
    setHondaBerserkTime(180);
    sound.playLaser();
    setNotification('HONDA BERSERK MOTORCYCLE MODE ACTIVATED!');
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

      // Natural speed decay down to base
      if (p.speed > 6.5) {
        p.speed -= 0.04;
        setPedalTurbo(Math.round(p.speed * 6.5));
      }

      // Horizontal steering
      if (s.keys.left) p.vx = -6.5;
      else if (s.keys.right) p.vx = 6.5;
      else p.vx *= 0.75;

      p.x += p.vx;
      // Clamp to road boundaries
      if (p.x < 170) p.x = 170;
      if (p.x > 570) p.x = 570;

      // Honda timer countdown
      if (p.hondaActive) {
        p.hondaTimer--;
        setHondaBerserkTime(p.hondaTimer);
        if (p.hondaTimer <= 0) p.hondaActive = false;
      }

      if (p.invuln > 0) p.invuln--;

      // Advance down the Tokyo street
      s.distanceTravelled += p.speed;

      // Move traffic downward relative to Ryotsu
      s.traffic.forEach(t => {
        t.y += (p.speed - t.speed);
      });

      // Move coins & powerups downward
      s.coins.forEach(c => {
        c.y += p.speed;
      });
      s.powerups.forEach(pw => {
        pw.y += p.speed;
      });

      // Traffic collision
      s.traffic.forEach(t => {
        if (!t.hit && Math.abs(t.x - p.x) < 36 && Math.abs(t.y - p.y) < 45) {
          if (p.hondaActive) {
            // Honda smashes through traffic!
            t.hit = true;
            sound.playExplosion();
            setCashEarned(c => c + 50000);
            setNotification('Honda smashed through the barricade!');
          } else if (p.invuln === 0) {
            t.hit = true;
            p.invuln = 60;
            p.speed = 4; // slow down
            sound.playHit();
            setLives(l => {
              if (l <= 1) {
                setGameState('gameover');
                sound.playGameOver();
                return 0;
              }
              return l - 1;
            });
            setNotification('CRASH! Chief Ohara is furious!');
          }
        }
      });

      // Coins collection
      s.coins.forEach(c => {
        if (!c.collected && Math.abs(c.x - p.x) < 35 && Math.abs(c.y - p.y) < 40) {
          c.collected = true;
          sound.playCoin();
          setCashEarned(cash => cash + c.val);
        }
      });

      // Powerups
      s.powerups.forEach(pw => {
        if (!pw.collected && Math.abs(pw.x - p.x) < 35 && Math.abs(pw.y - p.y) < 40) {
          pw.collected = true;
          if (pw.type === 'honda') {
            triggerHondaAssist();
          } else {
            // Nakagawa Supercar jump ramp
            sound.playJump();
            p.invuln = 90;
            p.speed = 15;
            setNotification('Nakagawa launched high-speed jump ramp!');
          }
        }
      });

      // Boss encounter logic (Mission 5)
      if (gameState === 'boss') {
        const b = s.boss;
        b.x += b.vx;
        if (b.x < 220 || b.x > 500) b.vx *= -1;

        // Damage boss by ramming during Honda mode or turbo
        if (Math.abs(b.x - p.x) < 55 && Math.abs(p.y - 120) < 60) {
          b.hp -= 15;
          setBossHp(Math.max(0, b.hp));
          sound.playExplosion();
          p.x = 380;
          if (b.hp <= 0) {
            sound.playVictory();
            setGameState('cutscene_ending');
          }
        }
      }

      // Check distance target
      if (s.distanceTravelled >= s.levelTargetDistance) {
        if (level === 5 && gameState !== 'boss') {
          setGameState('boss');
          setNotification('BOSS FIGHT: The Golden Traffic Engine approaches!');
        } else if (level < 5) {
          sound.playVictory();
          setGameState('level_clear');
          return;
        }
      }

      // --- RENDER CANVAS ---
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Tokyo Street Anime Pursuit Background (Lush highway, neon billboards)
      drawAnimeTokyoPursuit(ctx, canvas.width, canvas.height, {
        speed: p.speed,
        frame: p.frame
      });

      // Chief Ohara chasing on sidewalk with baton & megaphone
      drawChiefOhara(ctx, 40, (s.distanceTravelled * 0.4) % (canvas.height - 100) + 50, p.frame);

      // Render Traffic Vehicles
      s.traffic.forEach(t => {
        if (t.y > -80 && t.y < canvas.height + 80 && !t.hit) {
          if (t.type === 'police') {
            // Police Patrol Squad Car
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(t.x, t.y, t.width, t.height);
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(t.x, t.y + 20, t.width, 24);
            // Flashing Red & Blue Siren
            ctx.fillStyle = (p.frame % 10 < 5) ? '#ef4444' : '#3b82f6';
            ctx.fillRect(t.x + 12, t.y + 24, 20, 8);
          } else if (t.type === 'barrier') {
            // Construction Barricade
            ctx.fillStyle = '#f97316';
            ctx.fillRect(t.x, t.y, t.width, t.height);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(t.x + 8, t.y + 4, t.width - 16, 6);
          } else {
            // Civilian Sedan
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(t.x, t.y, t.width, t.height);
            ctx.fillStyle = '#0369a1';
            ctx.fillRect(t.x + 6, t.y + 14, t.width - 12, 28);
          }
        }
      });

      // Render Coins
      s.coins.forEach(c => {
        if (c.y > -30 && c.y < canvas.height + 30 && !c.collected) {
          ctx.fillStyle = '#eab308';
          ctx.beginPath();
          ctx.arc(c.x, c.y, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#000';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText('¥', c.x - 5, c.y + 4);
        }
      });

      // Render Powerups
      s.powerups.forEach(pw => {
        if (pw.y > -30 && pw.y < canvas.height + 30 && !pw.collected) {
          ctx.fillStyle = pw.type === 'honda' ? '#dc2626' : '#f59e0b';
          ctx.fillRect(pw.x, pw.y, 32, 32);
          ctx.fillStyle = '#fff';
          ctx.font = '16px sans-serif';
          ctx.fillText(pw.type === 'honda' ? '🏍️' : '🚀', pw.x + 4, pw.y + 22);
        }
      });

      // Render Boss (Golden Armored Tokyo Bank Van)
      if (gameState === 'boss') {
        const b = s.boss;
        drawBankTruckBoss(ctx, b.x, 80, p.frame, b.hp / 100);
      }

      // Render Ryotsu on Bicycle (or Honda Motorcycle Mode)
      if (p.invuln % 6 < 3) {
        if (p.hondaActive) {
          drawHonda(ctx, p.x, p.y, p.frame);
        } else {
          drawRyotsu(ctx, p.x, p.y, {
            frame: p.frame,
            speed: p.speed,
            onBicycle: true
          });
        }
      }

      animId = requestAnimationFrame(loop);
    };

    function yCoord(val: number) { return val; }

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
    setCashEarned(0);
    setLevel(1);
    setGameState('playing');
    sound.startBgm('kochikame');
  };

  return (
    <div className="w-full flex flex-col items-center select-none bg-slate-950 min-h-screen">
      {/* Intro Story Cutscene Modal */}
      {gameState === 'cutscene_intro' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['kochikame_intro']}
          onComplete={() => setGameState('playing')}
        />
      )}

      {/* Ending Story Cutscene Modal */}
      {gameState === 'cutscene_ending' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['kochikame_ending']}
          onComplete={() => onMissionComplete(cashEarned + 1000)}
        />
      )}

      {/* Top Header HUD */}
      <div className="w-full max-w-4xl px-4 py-3 bg-slate-900 border-b-2 border-slate-800 flex items-center justify-between">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-arcade text-xs transition"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-400" />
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

          {/* Cash Earned */}
          <div className="flex items-center gap-1.5 font-arcade text-xs text-amber-400">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span>¥{cashEarned.toLocaleString()}</span>
          </div>

          {/* Turbo Meter */}
          <div className="hidden sm:flex items-center gap-2">
            <Gauge className="w-4 h-4 text-emerald-400" />
            <div className="w-20 h-3 bg-slate-800 rounded-full overflow-hidden border border-emerald-500/30">
              <div
                className="h-full bg-emerald-400 transition-all"
                style={{ width: `${pedalTurbo}%` }}
              />
            </div>
          </div>

          {/* Honda Mode active badge */}
          {hondaBerserkTime > 0 && (
            <div className="flex items-center gap-1 text-xs font-arcade text-red-400 animate-pulse">
              <ShieldAlert className="w-4 h-4" />
              <span>HONDA MODE ({Math.ceil(hondaBerserkTime / 30)}s)</span>
            </div>
          )}
        </div>

        <div className="text-right">
          <span className="font-arcade text-[10px] text-slate-400 uppercase">MISSION {level}/5</span>
          <p className="font-cartoon text-sm text-emerald-300">{levelNames[level - 1]}</p>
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
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/75 px-4 py-1.5 rounded-full border border-emerald-400/50 text-emerald-300 font-arcade text-[11px] pointer-events-none shadow-lg">
          {notification}
        </div>

        {/* Boss Health Bar */}
        {gameState === 'boss' && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-64 bg-slate-950/90 p-2 rounded-xl border border-red-500 shadow-xl text-center">
            <span className="font-arcade text-[10px] text-red-400">GOLDEN TRAFFIC ENGINE</span>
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
            <h2 className="font-arcade text-2xl text-emerald-400 mb-2">MISSION {level} ACCOMPLISHED!</h2>
            <p className="font-cartoon text-xl text-amber-300 mb-6">“Chief Ohara ki police gaadiyon se bach gaye!”</p>
            <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 mb-6 w-64">
              <div className="flex justify-between text-xs font-arcade text-slate-300 mb-2">
                <span>Cash Earned:</span>
                <span className="text-yellow-400">¥{cashEarned.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={handleNextLevel}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 text-slate-950 font-arcade text-sm font-bold rounded-xl shadow-lg transition active:scale-95"
            >
              NEXT MISSION ({level + 1}/5)
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
            <h2 className="font-arcade text-3xl text-red-500 mb-2">RYOTSU IS UNDER ARREST!</h2>
            <p className="font-cartoon text-xl text-amber-300 mb-6">“Chief Ohara ne 500 chalan kaat diye!”</p>
            <div className="flex gap-4">
              <button
                onClick={restartGame}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-arcade text-xs font-bold rounded-xl shadow-lg transition"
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
            if (act === 'action1') triggerPedalMash();
            if (act === 'action2') triggerHondaAssist();
          }}
          onRelease={(act) => {
            const keys = stateRef.current.keys;
            if (act === 'left') keys.left = false;
            if (act === 'right') keys.right = false;
          }}
          button1Label="MASH PEDAL"
          button2Label="HONDA BERSERK"
        />

        <div className="p-3 bg-slate-950 text-slate-400 text-[11px] font-sans flex flex-wrap justify-between items-center border-t border-slate-800">
          <span>🎮 <b>Controls:</b> [A/D] Steer Left/Right • [SPACE / W] Mash Pedal • [K] Honda Assist</span>
          <span className="text-emerald-400 font-cartoon text-base">“Ryotsu ki cycle se tezz kuch nahi chalta!”</span>
        </div>
      </div>
    </div>
  );
};
