import React, { useRef, useEffect, useState } from 'react';
import { sound } from '../audio/soundEngine';
import { TouchGamepad } from '../components/TouchGamepad';
import { CutsceneModal } from '../components/CutsceneModal';
import { PauseModal } from '../components/PauseModal';
import { STORY_CUTSCENES, FIGHTERS } from '../data/storyData';
import { FighterId } from '../types/game';
import {
  drawShinchan,
  drawDoraemon,
  drawRyotsu,
  drawKorosuke,
  drawGian,
  drawActionKamen,
  drawNexusOverlord,
  drawComicImpact,
  drawSuperMoveCutIn
} from '../graphics/characterRenderer';
import { drawAnimeNexusVoid } from '../graphics/backgroundRenderer';
import { ArrowLeft, RotateCcw, RefreshCw, Zap, Users, Trophy, Pause } from 'lucide-react';

interface GameProps {
  onBackToHub: () => void;
  onTournamentVictory: () => void;
  unlockedRoster: string[];
  reducedMotion?: boolean;
}

export const NexusTournament: React.FC<GameProps> = ({
  onBackToHub,
  onTournamentVictory,
  unlockedRoster,
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Fighter Selection State
  const [selectedP1, setSelectedP1] = useState<FighterId>('shinchan');
  const [selectedP2, setSelectedP2] = useState<FighterId>('doraemon');
  const [gameMode, setGameMode] = useState<'campaign' | 'survival' | 'twoplayer'>('campaign');
  const [isDrafting, setIsDrafting] = useState<boolean>(true);

  // Match State
  const [act, setAct] = useState<number>(1);
  const [bossPhase, setBossPhase] = useState<1 | 2 | 3>(1);
  const [gameState, setGameState] = useState<'cutscene_intro' | 'draft' | 'fighting' | 'paused' | 'act_clear' | 'gameover' | 'cutscene_ending'>('cutscene_intro');
  const [activeFighterIndex, setActiveFighterIndex] = useState<0 | 1>(0);

  // Active Fighters Status
  const [p1Hp, setP1Hp] = useState<number>(100);
  const [p2Hp, setP2Hp] = useState<number>(110);
  const [specialMeter, setSpecialMeter] = useState<number>(50);
  const [enemyHp, setEnemyHp] = useState<number>(100);
  const [enemyName, setEnemyName] = useState<string>('Dimensional Glitch Clone');
  const [notification, setNotification] = useState<string>('Tag-Team Arena: Press T to swap fighters! Space/J to attack!');
  const [superCatchphrase, setSuperCatchphrase] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [currentReducedMotion, setCurrentReducedMotion] = useState<boolean>(reducedMotion);

  const fightersList = FIGHTERS.filter(f => f.unlocked || unlockedRoster.includes(f.id));

  const stateRef = useRef({
    f1: {
      x: 180,
      y: 270,
      vx: 0,
      vy: 0,
      hp: 100,
      maxHp: 100,
      facing: 'right' as 'left' | 'right',
      isAttacking: false,
      attackTimer: 0,
      invuln: 0
    },
    f2: {
      x: 120,
      y: 270,
      vx: 0,
      vy: 0,
      hp: 110,
      maxHp: 110,
      facing: 'right' as 'left' | 'right',
      isAttacking: false,
      attackTimer: 0,
      invuln: 0
    },
    enemy: {
      x: 580,
      y: 270,
      vx: 0,
      vy: 0,
      hp: 100,
      maxHp: 100,
      width: 50,
      height: 60,
      facing: 'left' as 'left' | 'right',
      attackCooldown: 40,
      isBoss: false,
      invuln: 0,
      phase: 1,
      nodesRemaining: 3
    },
    projectiles: [] as Array<{ x: number; y: number; vx: number; color: string; isEnemy?: boolean }>,
    particles: [] as Array<{ x: number; y: number; vx: number; vy: number; color: string; life: number }>,
    popups: [] as Array<{ x: number; y: number; text: string; color: string; life: number }>,
    cameraShake: 0,
    keys: { left: false, right: false, up: false, attack: false, special: false, p2Left: false, p2Right: false, p2Up: false, p2Attack: false }
  });

  const actTitles = [
    'Act 1: The Broken Worlds (Kasukabe & Kameari)',
    'Act 2: The Rivalry Tournament',
    'Act 3: Mecha-Gian Piloted by Chief Ohara!',
    'Act 4: The Nexus Overlord (Phase 1: The Collector • Phase 2: World Fusion • Phase 3: The Last Crystal)'
  ];

  const setupMatch = (actNum: number) => {
    const s = stateRef.current;
    const p1Meta = FIGHTERS.find(f => f.id === selectedP1)!;
    const p2Meta = FIGHTERS.find(f => f.id === selectedP2)!;

    s.f1.hp = p1Meta.hp;
    s.f1.maxHp = p1Meta.maxHp;
    s.f1.x = 180;
    s.f1.y = 270;
    s.f1.vx = 0;
    s.f1.vy = 0;

    s.f2.hp = p2Meta.hp;
    s.f2.maxHp = p2Meta.maxHp;
    s.f2.x = 120;
    s.f2.y = 270;
    s.f2.vx = 0;
    s.f2.vy = 0;

    setP1Hp(p1Meta.hp);
    setP2Hp(p2Meta.hp);
    setSpecialMeter(50);
    s.projectiles = [];
    s.particles = [];
    s.popups = [];

    if (gameMode === 'survival') {
      s.enemy.hp = 180 + actNum * 40;
      s.enemy.maxHp = s.enemy.hp;
      s.enemy.isBoss = actNum % 2 === 0;
      s.enemy.width = 70;
      s.enemy.height = 75;
      setEnemyName(`Survival Wave ${actNum} Champion`);
      setEnemyHp(s.enemy.hp);
      return;
    }

    if (actNum === 1) {
      s.enemy.hp = 100;
      s.enemy.maxHp = 100;
      s.enemy.isBoss = false;
      s.enemy.width = 50;
      s.enemy.height = 60;
      setEnemyName('Dimensional Glitch Clone');
      setEnemyHp(100);
    } else if (actNum === 2) {
      s.enemy.hp = 160;
      s.enemy.maxHp = 160;
      s.enemy.isBoss = false;
      s.enemy.width = 60;
      s.enemy.height = 65;
      setEnemyName('Kasukabe-Tokyo Rival Automaton');
      setEnemyHp(160);
    } else if (actNum === 3) {
      s.enemy.hp = 240;
      s.enemy.maxHp = 240;
      s.enemy.isBoss = true;
      s.enemy.width = 110;
      s.enemy.height = 130;
      setEnemyName('MECHA-GIAN (Piloted by Chief Ohara)');
      setEnemyHp(240);
    } else if (actNum === 4) {
      // 3-Phase Nexus Overlord
      s.enemy.hp = 300;
      s.enemy.maxHp = 300;
      s.enemy.isBoss = true;
      s.enemy.width = 120;
      s.enemy.height = 140;
      s.enemy.phase = 1;
      s.enemy.nodesRemaining = 3;
      setBossPhase(1);
      setEnemyName('NEXUS OVERLORD (Phase 1: The Collector)');
      setEnemyHp(300);
    }
  };

  useEffect(() => {
    sound.startBgm('nexus');
    return () => sound.stopBgm();
  }, []);

  // Controls Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (e.code === 'Escape' || e.code === 'KeyP') {
        setIsPaused(p => !p);
        return;
      }

      // Player 1 Controls (WASD / J / K / T)
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = true;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = true;
      if (['ArrowUp', 'KeyW'].includes(e.code)) triggerJump(0);
      if (['Space', 'KeyJ'].includes(e.code)) triggerAttack(0);
      if (e.code === 'KeyK') triggerSuperMove();
      if (e.code === 'KeyT') swapFighter();

      // Player 2 Controls (Arrow Keys / Numpad / U / I) in 2-Player mode
      if (gameMode === 'twoplayer') {
        if (e.code === 'ArrowLeft') keys.p2Left = true;
        if (e.code === 'ArrowRight') keys.p2Right = true;
        if (e.code === 'ArrowUp') triggerJump(1);
        if (e.code === 'KeyU' || e.code === 'Numpad1') triggerAttack(1);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keys = stateRef.current.keys;
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = false;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = false;
      if (e.code === 'ArrowLeft') keys.p2Left = false;
      if (e.code === 'ArrowRight') keys.p2Right = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [activeFighterIndex, selectedP1, selectedP2, specialMeter, gameMode, isPaused]);

  const triggerJump = (fighterIdx: 0 | 1) => {
    const targetF = fighterIdx === 0 ? stateRef.current.f1 : stateRef.current.f2;
    if (targetF.y >= 270) {
      targetF.vy = -12.5;
      sound.playJump();
    }
  };

  const triggerAttack = (fighterIdx: 0 | 1) => {
    const activeF = fighterIdx === 0 ? stateRef.current.f1 : stateRef.current.f2;
    const fighterId = fighterIdx === 0 ? selectedP1 : selectedP2;
    if (activeF.attackTimer <= 0) {
      activeF.isAttacking = true;
      activeF.attackTimer = 18;

      if (fighterId === 'shinchan') {
        sound.playLaser();
        stateRef.current.projectiles.push({
          x: activeF.x + 35,
          y: activeF.y + 15,
          vx: activeF.facing === 'right' ? 13 : -13,
          color: '#38bdf8'
        });
      } else if (fighterId === 'doraemon') {
        sound.playAirCannon();
        stateRef.current.projectiles.push({
          x: activeF.x + 35,
          y: activeF.y + 15,
          vx: activeF.facing === 'right' ? 15 : -15,
          color: '#e0f2fe'
        });
      } else if (fighterId === 'ryotsu') {
        sound.playBikeBell();
        activeF.vx = activeF.facing === 'right' ? 14 : -14;
      } else if (fighterId === 'korosuke') {
        sound.playSlice();
        stateRef.current.projectiles.push({
          x: activeF.x + 30,
          y: activeF.y + 15,
          vx: activeF.facing === 'right' ? 11 : -11,
          color: '#facc15'
        });
      } else {
        // Bonus fighters (Action Kamen / Gian / Honda / Butagorilla)
        sound.playLaser();
        stateRef.current.projectiles.push({
          x: activeF.x + 35,
          y: activeF.y + 15,
          vx: activeF.facing === 'right' ? 13 : -13,
          color: '#ec4899'
        });
      }

      setSpecialMeter(m => Math.min(100, m + 7));
    }
  };

  const triggerSuperMove = () => {
    if (specialMeter >= 50) {
      const fighterId = activeFighterIndex === 0 ? selectedP1 : selectedP2;
      const fighterMeta = FIGHTERS.find(f => f.id === fighterId)!;
      setSpecialMeter(m => Math.max(0, m - 50));
      sound.playVictory();
      sound.playExplosion();

      if (!currentReducedMotion) {
        stateRef.current.cameraShake = 22;
      }

      setSuperCatchphrase(fighterMeta.superMove.hindiCatchphrase);
      setTimeout(() => setSuperCatchphrase(null), 3500);

      // Huge damage to enemy
      stateRef.current.enemy.hp -= 45;
      setEnemyHp(Math.max(0, stateRef.current.enemy.hp));
      setNotification(`SUPER MOVE: ${fighterMeta.superMove.name}!`);

      stateRef.current.popups.push({
        x: stateRef.current.enemy.x,
        y: stateRef.current.enemy.y - 20,
        text: 'CRITICAL SUPER HIT!',
        color: '#facc15',
        life: 40
      });

      checkBossProgression();
    } else {
      setNotification('Special meter not charged! Land attacks to build meter!');
    }
  };

  const swapFighter = () => {
    sound.playGadgetSwoosh();
    setActiveFighterIndex(prev => (prev === 0 ? 1 : 0));
    setNotification('TAG TEAM SWAP!');
  };

  const checkBossProgression = () => {
    const e = stateRef.current.enemy;
    if (act === 4 && gameMode === 'campaign') {
      if (e.hp <= 200 && e.phase === 1) {
        e.phase = 2;
        setBossPhase(2);
        setEnemyName('NEXUS OVERLORD (Phase 2: World Fusion)');
        sound.playBuriBuri();
        setNotification('NEXUS OVERLORD: World Fusion shifting reality!');
      } else if (e.hp <= 100 && e.phase === 2) {
        e.phase = 3;
        setBossPhase(3);
        setEnemyName('NEXUS OVERLORD (Phase 3: The Last Crystal)');
        sound.playLaser();
        setNotification('FINAL PHASE: Shatter the last crystal with your team combo!');
      } else if (e.hp <= 0) {
        sound.playVictory();
        setGameState('cutscene_ending');
      }
    } else if (e.hp <= 0) {
      sound.playVictory();
      if (act < 4 && gameMode === 'campaign') {
        setGameState('act_clear');
      } else if (gameMode === 'survival') {
        setAct(a => a + 1);
        setupMatch(act + 1);
        setNotification(`Survival Wave ${act + 1} Starting!`);
      } else {
        setGameState('cutscene_ending');
      }
    }
  };

  // 60 FPS Game Loop
  useEffect(() => {
    if (gameState !== 'fighting' || isPaused) return;

    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setupMatch(act);

    const loop = () => {
      const s = stateRef.current;
      const activeF = activeFighterIndex === 0 ? s.f1 : s.f2;
      const benchF = activeFighterIndex === 0 ? s.f2 : s.f1;
      const e = s.enemy;

      // Screen Shake
      if (s.cameraShake > 0) s.cameraShake--;

      // Active Fighter Movement
      if (s.keys.left) {
        activeF.vx = -5;
        activeF.facing = 'left';
      } else if (s.keys.right) {
        activeF.vx = 5;
        activeF.facing = 'right';
      } else {
        activeF.vx *= 0.75;
      }

      activeF.x += activeF.vx;
      if (activeF.x < 40) activeF.x = 40;
      if (activeF.x > 720) activeF.x = 720;

      // Gravity & Jump Physics
      activeF.vy += 0.65;
      activeF.y += activeF.vy;
      if (activeF.y >= 270) {
        activeF.y = 270;
        activeF.vy = 0;
      }

      // Bench Fighter in 1P mode stays on edge; in 2P mode can move independently
      if (gameMode === 'twoplayer') {
        if (s.keys.p2Left) { benchF.vx = -5; benchF.facing = 'left'; }
        else if (s.keys.p2Right) { benchF.vx = 5; benchF.facing = 'right'; }
        else benchF.vx *= 0.75;

        benchF.x += benchF.vx;
        if (benchF.x < 40) benchF.x = 40;
        if (benchF.x > 720) benchF.x = 720;

        benchF.vy += 0.65;
        benchF.y += benchF.vy;
        if (benchF.y >= 270) { benchF.y = 270; benchF.vy = 0; }
      } else {
        benchF.x = Math.max(20, activeF.x - 70);
        benchF.y = 270;
      }

      if (activeF.attackTimer > 0) activeF.attackTimer--;
      else activeF.isAttacking = false;

      if (activeF.invuln > 0) activeF.invuln--;
      if (e.invuln > 0) e.invuln--;

      // Projectiles Movement
      s.projectiles.forEach(p => {
        p.x += p.vx;
      });

      // Player projectiles hit Enemy
      s.projectiles.forEach(p => {
        if (!p.isEnemy && Math.abs(p.x - e.x) < e.width && Math.abs(p.y - e.y) < e.height) {
          p.x = 999;
          e.hp -= 12;
          setEnemyHp(Math.max(0, e.hp));
          sound.playHit();
          setSpecialMeter(m => Math.min(100, m + 4));

          checkBossProgression();
        }
      });

      // Enemy AI Behavior
      if (e.hp > 0) {
        if (e.x > activeF.x + 130) e.x -= 2.2;
        else if (e.x < activeF.x - 130) e.x += 2.2;

        e.attackCooldown--;
        if (e.attackCooldown <= 0) {
          e.attackCooldown = e.isBoss ? 45 : 65;
          sound.playLaser();
          s.projectiles.push({
            x: e.x - 20,
            y: e.y + 20,
            vx: -7.5,
            color: '#ec4899',
            isEnemy: true
          });
        }
      }

      // Enemy Projectiles hit Active Player
      s.projectiles.forEach(p => {
        if (p.isEnemy && Math.abs(p.x - activeF.x) < 35 && Math.abs(p.y - activeF.y) < 45 && activeF.invuln === 0) {
          p.x = -100;
          activeF.invuln = 50;
          activeF.hp -= 14;
          sound.playHit();

          if (activeFighterIndex === 0) setP1Hp(Math.max(0, activeF.hp));
          else setP2Hp(Math.max(0, activeF.hp));

          if (activeF.hp <= 0) {
            if (benchF.hp > 0 && gameMode !== 'twoplayer') {
              swapFighter();
            } else if (benchF.hp <= 0) {
              setGameState('gameover');
              sound.playGameOver();
            }
          }
        }
      });
      s.projectiles = s.projectiles.filter(p => p.x > -50 && p.x < 850);

      // Popups
      s.popups.forEach(pop => {
        pop.y -= 0.5;
        pop.life--;
      });
      s.popups = s.popups.filter(pop => pop.life > 0);

      // --- RENDER CANVAS ---
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      if (s.cameraShake > 0 && !currentReducedMotion) {
        ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
      }

      // Fused Multiverse Arena Dimensional Background
      drawAnimeNexusVoid(ctx, canvas.width, canvas.height, {
        frame: 1
      });

      // Render Bench Fighter
      ctx.save();
      if (gameMode !== 'twoplayer') ctx.globalAlpha = 0.5;
      renderFighter(ctx, benchF.x, benchF.y, activeFighterIndex === 0 ? selectedP2 : selectedP1, 'right');
      ctx.restore();

      // Render Active Fighter
      if (activeF.invuln % 6 < 3) {
        renderFighter(ctx, activeF.x, activeF.y, activeFighterIndex === 0 ? selectedP1 : selectedP2, activeF.facing);
      }

      // Render Enemy / Boss
      renderEnemy(ctx, e, act);

      // Render Projectiles
      s.projectiles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render Comic Popups ("DISHUM!", "DHAMAKA!", "KORAAA!")
      s.popups.forEach(pop => {
        drawComicImpact(ctx, pop.x, pop.y, pop.text, 0.85);
      });

      ctx.restore();
      animId = requestAnimationFrame(loop);
    };

    function renderFighter(c: CanvasRenderingContext2D, x: number, y: number, id: FighterId, facing: 'left' | 'right') {
      const animState = {
        frame: stateRef.current.f1.attackTimer > 0 ? 10 : 0,
        facing,
        isRunning: true,
        onBicycle: id === 'ryotsu'
      };

      if (id === 'shinchan') {
        drawShinchan(c, x, y, animState);
      } else if (id === 'doraemon') {
        drawDoraemon(c, x, y, animState);
      } else if (id === 'ryotsu') {
        drawRyotsu(c, x, y, animState);
      } else if (id === 'korosuke') {
        drawKorosuke(c, x, y, animState);
      } else if (id === 'gian') {
        drawGian(c, x, y, { ...animState, isSinging: false });
      } else if (id === 'action_kamen') {
        drawActionKamen(c, x, y, { ...animState, isShootingBeam: false });
      } else {
        const meta = FIGHTERS.find(f => f.id === id)!;
        c.fillStyle = meta.color;
        c.fillRect(x, y + 16, 36, 36);
        c.fillStyle = '#fed7aa';
        c.beginPath();
        c.arc(x + 18, y + 12, 14, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#000';
        c.font = 'bold 9px monospace';
        c.fillText(meta.name.split(' ')[0], x - 4, y - 4);
      }
    }

    function renderEnemy(c: CanvasRenderingContext2D, e: typeof stateRef.current.enemy, actNum: number) {
      if (actNum === 3) {
        // Mecha-Gian singing into his karaoke microphone
        drawGian(c, e.x, e.y - 20, {
          frame: 10,
          facing: 'left',
          isSinging: true
        });
      } else if (actNum === 4) {
        // High-Fidelity 3-Phase Nexus Overlord
        drawNexusOverlord(c, e.x, e.y - 30, 10, e.phase, e.hp / e.maxHp);
      } else {
        // Shadow Glitch Fighter with ominous glowing core
        c.fillStyle = '#4c1d95';
        c.beginPath();
        c.roundRect(e.x, e.y, e.width, e.height, 8);
        c.fill();
        c.fillStyle = '#ef4444';
        c.beginPath();
        c.arc(e.x + 20, e.y + 16, 6, 0, Math.PI * 2);
        c.arc(e.x + 40, e.y + 16, 6, 0, Math.PI * 2);
        c.fill();
      }
    }

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [gameState, act, activeFighterIndex, selectedP1, selectedP2, isPaused, gameMode, currentReducedMotion, bossPhase]);

  const handleNextAct = () => {
    if (act < 4) {
      setAct(a => a + 1);
      setGameState('fighting');
      sound.playJump();
    } else {
      setGameState('cutscene_ending');
    }
  };

  const restartTournament = () => {
    setAct(1);
    setGameState('fighting');
    setIsPaused(false);
    sound.startBgm('nexus');
  };

  return (
    <div className="w-full flex flex-col items-center select-none bg-slate-950 min-h-screen">
      {/* Intro Story Cutscene Modal */}
      {gameState === 'cutscene_intro' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['multiverse_intro']}
          onComplete={() => setGameState('draft')}
        />
      )}

      {/* Ending Story Cutscene Modal */}
      {gameState === 'cutscene_ending' && (
        <CutsceneModal
          cutscene={STORY_CUTSCENES['multiverse_ending']}
          onComplete={onTournamentVictory}
        />
      )}

      {/* Pause Modal */}
      {isPaused && (
        <PauseModal
          onResume={() => setIsPaused(false)}
          onRestart={restartTournament}
          onExit={onBackToHub}
          reducedMotion={currentReducedMotion}
          onToggleReducedMotion={() => setCurrentReducedMotion(r => !r)}
        />
      )}

      {/* Fighter Draft & Game Mode Screen */}
      {gameState === 'draft' && (
        <div className="w-full max-w-4xl p-6 bg-slate-900 border-4 border-purple-500 rounded-3xl shadow-2xl my-auto text-center flex flex-col items-center">
          <h2 className="font-arcade text-2xl text-purple-400 mb-1">SELECT YOUR TAG-TEAM FIGHTERS</h2>
          <p className="font-cartoon text-lg text-pink-300 mb-4">Choose any 2 heroes from across the 4 cartoon universes!</p>

          {/* Game Mode Selector */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => { sound.playCoin(); setGameMode('campaign'); }}
              className={`px-4 py-2 rounded-xl font-arcade text-xs border transition ${
                gameMode === 'campaign' ? 'bg-purple-600 text-white border-purple-400' : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              <Trophy className="w-4 h-4 inline mr-1" />
              CAMPAIGN (4 ACTS)
            </button>
            <button
              onClick={() => { sound.playCoin(); setGameMode('survival'); }}
              className={`px-4 py-2 rounded-xl font-arcade text-xs border transition ${
                gameMode === 'survival' ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              <Zap className="w-4 h-4 inline mr-1" />
              SURVIVAL / BOSS RUSH
            </button>
            <button
              onClick={() => { sound.playCoin(); setGameMode('twoplayer'); }}
              className={`px-4 py-2 rounded-xl font-arcade text-xs border transition ${
                gameMode === 'twoplayer' ? 'bg-pink-600 text-white border-pink-400' : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              <Users className="w-4 h-4 inline mr-1" />
              2P LOCAL VERSUS
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mb-8">
            {fightersList.map(f => {
              const isP1 = selectedP1 === f.id;
              const isP2 = selectedP2 === f.id;
              return (
                <div
                  key={f.id}
                  onClick={() => {
                    sound.playCoin();
                    if (!isP1 && !isP2) {
                      if (isDrafting) setSelectedP1(f.id);
                      else setSelectedP2(f.id);
                      setIsDrafting(!isDrafting);
                    }
                  }}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition flex flex-col items-center text-center ${
                    isP1
                      ? 'bg-red-950/60 border-red-500 shadow-lg scale-105'
                      : isP2
                      ? 'bg-blue-950/60 border-blue-500 shadow-lg scale-105'
                      : 'bg-slate-800 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <div
                    style={{ backgroundColor: f.color }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center font-cartoon text-2xl text-white font-bold mb-3 shadow"
                  >
                    {f.name.slice(0, 2)}
                  </div>
                  <h4 className="font-cartoon text-lg text-slate-100">{f.name}</h4>
                  <span className="font-arcade text-[10px] text-amber-400 mb-2">{f.series}</span>
                  <div className="text-[11px] text-slate-300 space-y-0.5">
                    <p>HP: {f.hp} • SPD: {f.speed}</p>
                    <p className="text-purple-300 italic text-[10px]">{f.superMove.name}</p>
                  </div>
                  {isP1 && <span className="mt-2 text-xs font-arcade text-red-400 font-bold">P1 FIGHTER</span>}
                  {isP2 && <span className="mt-2 text-xs font-arcade text-blue-400 font-bold">P2 FIGHTER</span>}
                </div>
              );
            })}
          </div>

          <button
            onClick={() => {
              sound.playVictory();
              setGameState('fighting');
            }}
            className="px-10 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-arcade text-sm font-bold rounded-2xl shadow-xl transition active:scale-95"
          >
            ENTER THE DIMENSIONAL TOURNAMENT
          </button>
        </div>
      )}

      {/* Main Tournament Arena Game Screen */}
      {(gameState === 'fighting' || gameState === 'act_clear' || gameState === 'gameover') && (
        <div className="w-full flex flex-col items-center">
          {/* Top Header HUD */}
          <div className="w-full max-w-4xl px-4 py-3 bg-slate-900 border-b-2 border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={onBackToHub}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-arcade text-xs transition"
              >
                <ArrowLeft className="w-4 h-4 text-purple-400" />
                HUB
              </button>
              <button
                onClick={() => setIsPaused(true)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition"
                title="Pause Game (ESC)"
              >
                <Pause className="w-4 h-4" />
              </button>
            </div>

            {/* Tag Team Health Bars */}
            <div className="flex items-center gap-4">
              {/* Fighter 1 */}
              <div className={`p-2 rounded-xl border ${activeFighterIndex === 0 ? 'border-amber-400 bg-slate-800' : 'border-slate-800 bg-slate-950 opacity-60'}`}>
                <div className="flex justify-between text-[10px] font-arcade mb-1">
                  <span className="text-red-400">{selectedP1.toUpperCase()}</span>
                  <span className="text-slate-300">{p1Hp} HP</span>
                </div>
                <div className="w-24 h-2.5 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 transition-all" style={{ width: `${p1Hp}%` }} />
                </div>
              </div>

              {/* Tag Swap Button */}
              {gameMode !== 'twoplayer' && (
                <button
                  onClick={swapFighter}
                  className="flex items-center gap-1 px-2.5 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-arcade shadow"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>TAG (T)</span>
                </button>
              )}

              {/* Fighter 2 */}
              <div className={`p-2 rounded-xl border ${activeFighterIndex === 1 || gameMode === 'twoplayer' ? 'border-amber-400 bg-slate-800' : 'border-slate-800 bg-slate-950 opacity-60'}`}>
                <div className="flex justify-between text-[10px] font-arcade mb-1">
                  <span className="text-blue-400">{selectedP2.toUpperCase()}</span>
                  <span className="text-slate-300">{p2Hp} HP</span>
                </div>
                <div className="w-24 h-2.5 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all" style={{ width: `${p2Hp}%` }} />
                </div>
              </div>
            </div>

            {/* Enemy Health Bar */}
            <div className="text-right">
              <span className="font-arcade text-[10px] text-red-400 uppercase">{enemyName}</span>
              <div className="w-32 h-2.5 bg-slate-950 rounded-full overflow-hidden mt-1 ml-auto">
                <div className="h-full bg-red-600 transition-all" style={{ width: `${enemyHp}%` }} />
              </div>
            </div>
          </div>

          {/* Super Meter Banner */}
          <div className="w-full max-w-4xl px-4 py-1 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-[10px] font-arcade text-amber-400">SUPER METER</span>
              <div className="w-44 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-amber-500/40">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-pink-500 transition-all"
                  style={{ width: `${specialMeter}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-cartoon text-purple-300">{actTitles[act - 1]}</span>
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
            <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/75 px-4 py-1.5 rounded-full border border-purple-400/50 text-purple-300 font-arcade text-[11px] pointer-events-none shadow-lg">
              {notification}
            </div>

            {/* Super Move Catchphrase Banner */}
            {superCatchphrase && (
              <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 px-6 py-3 rounded-2xl border-2 border-yellow-400 shadow-2xl animate-bounce text-center z-20">
                <p className="font-cartoon text-2xl text-yellow-300 font-bold uppercase tracking-wider">
                  “{superCatchphrase}”
                </p>
              </div>
            )}

            {/* Act Clear Overlay */}
            {gameState === 'act_clear' && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
                <h2 className="font-arcade text-2xl text-purple-400 mb-2">ACT {act} CONQUERED!</h2>
                <p className="font-cartoon text-xl text-yellow-300 mb-6">“Dimensional rift stabilized! Moving deeper into the Nexus!”</p>
                <button
                  onClick={handleNextAct}
                  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-arcade text-sm font-bold rounded-xl shadow-lg transition active:scale-95"
                >
                  PROCEED TO ACT {act + 1}/4
                </button>
              </div>
            )}

            {/* Game Over Overlay */}
            {gameState === 'gameover' && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-30">
                <h2 className="font-arcade text-3xl text-red-500 mb-2">HEROES DEFEATED!</h2>
                <p className="font-cartoon text-xl text-amber-300 mb-6">“The dimensional anomaly was too powerful!”</p>
                <div className="flex gap-4">
                  <button
                    onClick={restartTournament}
                    className="flex items-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-400 text-white font-arcade text-xs font-bold rounded-xl shadow-lg transition"
                  >
                    <RotateCcw className="w-4 h-4" />
                    RETRY ACT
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
                if (act === 'up') triggerJump(0);
                if (act === 'action1') triggerAttack(0);
                if (act === 'action2') triggerSuperMove();
                if (act === 'action3') swapFighter();
              }}
              onRelease={(act) => {
                const keys = stateRef.current.keys;
                if (act === 'left') keys.left = false;
                if (act === 'right') keys.right = false;
              }}
              button1Label="ATTACK"
              button2Label="SUPER COMBO"
              button3Label="TAG SWAP"
            />

            <div className="p-3 bg-slate-950 text-slate-400 text-[11px] font-sans flex flex-wrap justify-between items-center border-t border-slate-800">
              <span>🎮 <b>Controls:</b> [A/D] Move • [W / SPACE] Jump • [J] Attack • [K] Super Move • [T] Tag Swap • [ESC] Pause</span>
              <span className="text-purple-400 font-cartoon text-base">“Charon cartoons ka maha-muqabla!”</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
