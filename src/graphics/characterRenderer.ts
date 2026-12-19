/**
 * High-Fidelity Cartoon Character Vector & Animation Renderer for HTML5 Canvas
 * Recreates authentic TV-anime proportions, outlines, colors, and animations for:
 * - Shinchan & Shiro & Misae & Action Kamen
 * - Doraemon & Nobita & Gian
 * - Ryotsu & Chief Ohara & Honda
 * - Korosuke & Kiteretsu
 * - Nexus Overlord
 */

export interface AnimState {
  frame: number;
  isJumping?: boolean;
  isSliding?: boolean;
  isRunning?: boolean;
  isAttacking?: boolean;
  isSlashing?: boolean;
  isWhirlwind?: boolean;
  isBuriBuri?: boolean;
  isFlying?: boolean;
  hasCopter?: boolean;
  onBicycle?: boolean;
  facing?: 'left' | 'right';
  speed?: number;
  emotion?: 'happy' | 'angry' | 'shocked' | 'smug' | 'neutral';
}

function withOrientation(ctx: CanvasRenderingContext2D, x: number, y: number, facing: 'left' | 'right' | undefined, renderFn: () => void) {
  ctx.save();
  if (facing === 'left') {
    ctx.translate(x * 2, 0);
    ctx.scale(-1, 1);
  }
  renderFn();
  ctx.restore();
}

/**
 * 1. SHINCHAN (Crayon Shin-chan)
 */
export function drawShinchan(ctx: CanvasRenderingContext2D, x: number, y: number, state: AnimState) {
  const f = state.frame;
  const bob = state.isJumping ? -8 : (state.isRunning ? Math.sin(f * 0.4) * 3 : 0);
  const legSwing = state.isRunning ? Math.sin(f * 0.4) * 16 : 0;

  withOrientation(ctx, x, y, state.facing, () => {
    ctx.save();
    ctx.translate(x, y + bob);

    // Drop shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(22, 54 - bob, 20, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Buri Buri Dance Wiggle Mode
    if (state.isBuriBuri) {
      const wiggle = Math.sin(f * 0.8) * 12;
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(22 + wiggle, 38, 18, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(10 + wiggle * 0.5, 20, 24, 16);
      ctx.strokeRect(10 + wiggle * 0.5, 20, 24, 16);

      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(22, 10, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(16, 8, 3, 0, Math.PI * 2);
      ctx.arc(28, 8, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      return;
    }

    if (state.isSliding) {
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2.5;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.roundRect(0, 28, 38, 18, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.roundRect(32, 30, 18, 14, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(12, 22, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
      return;
    }

    // --- Regular Running Shinchan ---
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2.5;

    // Legs & Red Sneakers
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(10 + legSwing * 0.4, 40, 8, 14);
    ctx.strokeRect(10 + legSwing * 0.4, 40, 8, 14);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(7 + legSwing * 0.4, 50, 15, 8, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(26 - legSwing * 0.4, 40, 8, 14);
    ctx.strokeRect(26 - legSwing * 0.4, 40, 8, 14);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(23 - legSwing * 0.4, 50, 15, 8, 4);
    ctx.fill();
    ctx.stroke();

    // Yellow Shorts
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.roundRect(8, 32, 28, 12, 3);
    ctx.fill();
    ctx.stroke();

    // Red T-Shirt
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.roundRect(6, 18, 32, 16, [4, 4, 2, 2]);
    ctx.fill();
    ctx.stroke();

    // Arms
    ctx.fillStyle = '#fed7aa';
    const armSwing = Math.sin(f * 0.4) * 10;
    ctx.beginPath();
    ctx.ellipse(34, 26 + armSwing * 0.3, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Shinchan Potato Head
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.moveTo(12, 10);
    ctx.bezierCurveTo(12, 0, 34, 0, 36, 10);
    ctx.bezierCurveTo(46, 14, 46, 26, 36, 28);
    ctx.bezierCurveTo(34, 30, 16, 30, 12, 26);
    ctx.bezierCurveTo(4, 24, 4, 14, 12, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Black Hair
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.moveTo(10, 11);
    ctx.bezierCurveTo(14, 2, 34, 2, 36, 11);
    ctx.bezierCurveTo(30, 8, 16, 8, 10, 11);
    ctx.closePath();
    ctx.fill();

    // Thick Eyebrows
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.ellipse(18, 8, 7, 3, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(32, 8, 7, 3, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Eyes with Catchlight
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(19, 15, 4.5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(17.5, 13.5, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(33, 15, 4.5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(31.5, 13.5, 2, 0, Math.PI * 2);
    ctx.fill();

    // Rosy Cheeks
    ctx.fillStyle = 'rgba(244, 63, 94, 0.6)';
    ctx.beginPath();
    ctx.arc(12, 21, 4, 0, Math.PI * 2);
    ctx.arc(38, 21, 4, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.fillStyle = '#be123c';
    ctx.beginPath();
    ctx.arc(26, 23, 4, 0, Math.PI);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  });
}

/**
 * 2. SHIRO
 */
export function drawShiro(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) {
  const bob = Math.sin(frame * 0.5) * 3;
  ctx.save();
  ctx.translate(x, y + bob);

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(18, 16, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(4, 12, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(26, 12, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const earWiggle = Math.sin(frame * 0.5) * 4;
  ctx.beginPath();
  ctx.ellipse(22, 6 + earWiggle * 0.3, 4, 7, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(32, 6 - earWiggle * 0.3, 4, 7, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(26, 10, 1.8, 0, Math.PI * 2);
  ctx.arc(30, 10, 1.8, 0, Math.PI * 2);
  ctx.arc(31, 14, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0284c7';
  ctx.fillRect(21, 18, 8, 3);

  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(12, 26, 3.5, 0, Math.PI * 2);
  ctx.arc(24, 26, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * 3. MISAE (Mom with Wooden Spoon)
 */
export function drawMisae(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) {
  const stride = Math.sin(frame * 0.4) * 14;
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2.5;

  // Legs & Blue Slippers
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(10 + stride * 0.3, 48, 6, 16);
  ctx.fillRect(22 - stride * 0.3, 48, 6, 16);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(8 + stride * 0.3, 62, 12, 5);
  ctx.fillRect(20 - stride * 0.3, 62, 12, 5);

  // Purple Blouse & Long Skirt
  ctx.fillStyle = '#a855f7';
  ctx.beginPath();
  ctx.roundRect(8, 22, 22, 20, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(8, 42); ctx.lineTo(30, 42); ctx.lineTo(34, 52); ctx.lineTo(4, 52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Waving Wooden Spoon
  const spoonAngle = Math.sin(frame * 0.4) * 0.6;
  ctx.save();
  ctx.translate(28, 28);
  ctx.rotate(spoonAngle);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(16, -14);
  ctx.stroke();
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.ellipse(18, -16, 5, 8, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Face
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(19, 12, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Curly Brown Perm Hair
  ctx.fillStyle = '#78350f';
  for (let a = 0; a < Math.PI * 2; a += 0.8) {
    ctx.beginPath();
    ctx.arc(19 + Math.cos(a) * 11, 10 + Math.sin(a) * 11, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Angry Face
  ctx.fillStyle = '#000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(13, 10); ctx.lineTo(18, 12);
  ctx.moveTo(25, 10); ctx.lineTo(20, 12);
  ctx.stroke();
  ctx.fillStyle = '#be123c';
  ctx.fillRect(16, 16, 6, 3);

  ctx.restore();
}

/**
 * 4. DORAEMON
 */
export function drawDoraemon(ctx: CanvasRenderingContext2D, x: number, y: number, state: AnimState) {
  const f = state.frame;
  const bob = state.isFlying ? Math.sin(f * 0.25) * 5 : (state.isRunning ? Math.sin(f * 0.4) * 2 : 0);

  ctx.save();
  ctx.translate(x, y + bob);

  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(24, 52 - bob, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2.5;

  // Blue Round Body
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.arc(24, 34, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // White Belly
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(24, 35, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 4D Pocket
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(24, 36, 9, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Red Collar & Gold Bell
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(10, 22, 28, 5);
  ctx.strokeRect(10, 22, 28, 5);

  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(24, 27, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Blue Head
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.arc(24, 12, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // White Face Mask
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(24, 15, 15, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // White Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(20, 5, 5, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(28, 5, 5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pupils
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(21, 6, 2, 0, Math.PI * 2);
  ctx.arc(27, 6, 2, 0, Math.PI * 2);
  ctx.fill();

  // Red Nose
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(24, 11, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Whiskers
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(11, 13); ctx.lineTo(19, 13);
  ctx.moveTo(10, 15); ctx.lineTo(19, 15);
  ctx.moveTo(11, 17); ctx.lineTo(19, 17);
  ctx.moveTo(29, 13); ctx.lineTo(37, 13);
  ctx.moveTo(29, 15); ctx.lineTo(38, 15);
  ctx.moveTo(29, 17); ctx.lineTo(37, 17);
  ctx.stroke();

  // Hands & Feet
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(6, 32, 5, 0, Math.PI * 2);
  ctx.arc(42, 32, 5, 0, Math.PI * 2);
  ctx.ellipse(15, 48, 7, 4.5, 0, 0, Math.PI * 2);
  ctx.ellipse(33, 48, 7, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * 5. NOBITA
 */
export function drawNobita(ctx: CanvasRenderingContext2D, x: number, y: number, state: AnimState) {
  const f = state.frame;
  const bob = state.isFlying ? Math.sin(f * 0.25) * 4 : (state.isRunning ? Math.sin(f * 0.4) * 3 : 0);
  const legSwing = state.isRunning ? Math.sin(f * 0.4) * 14 : 0;

  ctx.save();
  ctx.translate(x, y + bob);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2.5;

  // Legs & Shoes
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(10 + legSwing * 0.3, 38, 7, 14);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(8 + legSwing * 0.3, 48, 12, 6);

  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(23 - legSwing * 0.3, 38, 7, 14);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(21 - legSwing * 0.3, 48, 12, 6);

  // Shorts & Shirt
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(8, 30, 24, 10);
  ctx.strokeRect(8, 30, 24, 10);

  ctx.fillStyle = '#facc15';
  ctx.fillRect(6, 16, 28, 16);
  ctx.strokeRect(6, 16, 28, 16);

  // Head
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(20, 10, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Hair
  ctx.fillStyle = '#18181b';
  ctx.beginPath();
  ctx.arc(20, 8, 13, Math.PI, 0);
  ctx.fill();
  ctx.stroke();

  // Glasses
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath();
  ctx.arc(15, 10, 4.5, 0, Math.PI * 2);
  ctx.arc(25, 10, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(19.5, 10); ctx.lineTo(20.5, 10);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(15, 10, 1.8, 0, Math.PI * 2);
  ctx.arc(25, 10, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Bamboo Copter
  if (state.hasCopter || state.isFlying) {
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(20, -2); ctx.lineTo(20, -10);
    ctx.stroke();
    const spin = Math.sin(f * 0.8) * 16;
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(20 - spin, -12, spin * 2, 3);
  }

  ctx.restore();
}

/**
 * 6. RYOTSU (Kochikame)
 */
export function drawRyotsu(ctx: CanvasRenderingContext2D, x: number, y: number, state: AnimState) {
  const f = state.frame;
  const pedalRot = (f * 0.4) % (Math.PI * 2);

  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2.5;

  if (state.onBicycle !== false) {
    // Wheels
    const renderWheel = (wx: number, wy: number) => {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(wx, wy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(wx, wy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wx - 10, wy); ctx.lineTo(wx + 10, wy);
      ctx.moveTo(wx, wy - 10); ctx.lineTo(wx, wy + 10);
      ctx.stroke();
    };

    renderWheel(6, 42);
    renderWheel(44, 42);

    // Frame
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(6, 42); ctx.lineTo(25, 42); ctx.lineTo(22, 24); ctx.lineTo(6, 42);
    ctx.moveTo(25, 42); ctx.lineTo(40, 22); ctx.lineTo(22, 24);
    ctx.moveTo(40, 22); ctx.lineTo(44, 42);
    ctx.stroke();

    // Handlebar & Bell
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 22); ctx.lineTo(38, 14); ctx.lineTo(46, 14);
    ctx.stroke();
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(42, 12, 3, 0, Math.PI * 2);
    ctx.fill();

    // Pedals
    const px = 25 + Math.cos(pedalRot) * 7;
    const py = 42 + Math.sin(pedalRot) * 7;
    ctx.fillStyle = '#000';
    ctx.fillRect(px - 3, py - 2, 6, 4);

    // Uniform & Body
    ctx.fillStyle = '#14532d';
    ctx.beginPath();
    ctx.moveTo(22, 24); ctx.lineTo(px, py);
    ctx.stroke();

    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(14, 10, 22, 18, 3);
    ctx.fill();
    ctx.stroke();

    // White Undershirt
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(21, 10); ctx.lineTo(25, 17); ctx.lineTo(29, 10);
    ctx.fill();

    // Head
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(25, 4, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spiky Hair
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(12, 0); ctx.lineTo(16, -6); ctx.lineTo(22, -4); ctx.lineTo(28, -7); ctx.lineTo(34, -4); ctx.lineTo(38, 0);
    ctx.closePath();
    ctx.fill();

    // CONNECTED M-SHAPED UNIBROW
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(16, 2); ctx.lineTo(21, -2); ctx.lineTo(25, 2); ctx.lineTo(29, -2); ctx.lineTo(34, 2);
    ctx.stroke();

    // Wide Grin with Teeth
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(25, 9, 7, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(22, 9); ctx.lineTo(22, 15);
    ctx.moveTo(25, 9); ctx.lineTo(25, 16);
    ctx.moveTo(28, 9); ctx.lineTo(28, 15);
    ctx.stroke();

    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(20, 4, 2.5, 0, Math.PI * 2);
    ctx.arc(30, 4, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * 7. KOROSUKE (Kiteretsu)
 */
export function drawKorosuke(ctx: CanvasRenderingContext2D, x: number, y: number, state: AnimState) {
  const f = state.frame;
  const bob = state.isRunning ? Math.sin(f * 0.45) * 3 : 0;
  const legSwing = state.isRunning ? Math.sin(f * 0.45) * 8 : 0;

  withOrientation(ctx, x, y, state.facing, () => {
    ctx.save();
    ctx.translate(x, y + bob);

    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2.5;

    // Feet
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(16 + legSwing, 46, 5, 0, Math.PI * 2);
    ctx.arc(32 - legSwing, 46, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Blue Body & Red Haori
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(24, 34, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#dc2626';
    ctx.fillRect(12, 24, 24, 18);
    ctx.strokeRect(12, 24, 24, 18);

    // Wooden Katana
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (state.isSlashing) {
      ctx.moveTo(26, 30); ctx.lineTo(48, 20);
    } else {
      ctx.moveTo(10, 38); ctx.lineTo(38, 12);
    }
    ctx.stroke();

    // Head Sphere
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(24, 14, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Topknot (Chonmage)
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(24, -4); ctx.lineTo(24, -14);
    ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(22, -10, 4, 3);
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.arc(24, -14, 4, 0, Math.PI * 2);
    ctx.fill();

    // Red Eye-Rings
    ctx.fillStyle = '#f87171';
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(17, 12, 6, 0, Math.PI * 2);
    ctx.arc(31, 12, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pupils
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(17, 12, 2.5, 0, Math.PI * 2);
    ctx.arc(31, 12, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Cute Bucktooth Mouth
    ctx.fillStyle = '#be123c';
    ctx.beginPath();
    ctx.arc(24, 21, 5, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(22, 21, 4, 3);

    ctx.restore();
  });
}

/**
 * 8. GIAN (Takeshi Gouda) - Boss & Fighter
 * Signature orange sweater with white zig-zag stripe, karaoke microphone, aggressive anime posture
 */
export function drawGian(ctx: CanvasRenderingContext2D, x: number, y: number, state: AnimState & { isSinging?: boolean }) {
  const f = state.frame;
  const bob = state.isRunning ? Math.sin(f * 0.4) * 4 : 0;
  const armSwing = Math.sin(f * 0.4) * 8;

  withOrientation(ctx, x, y, state.facing, () => {
    ctx.save();
    ctx.translate(x, y + bob);

    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;

    // Drop Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(32, 70 - bob, 28, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heavy Pants & Dark Brown Shoes
    ctx.fillStyle = '#475569';
    ctx.fillRect(16, 52, 14, 16);
    ctx.strokeRect(16, 52, 14, 16);
    ctx.fillRect(36, 52, 14, 16);
    ctx.strokeRect(36, 52, 14, 16);

    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(12, 64, 20, 10, 4);
    ctx.roundRect(34, 64, 20, 10, 4);
    ctx.fill();
    ctx.stroke();

    // Massive Orange Sweater with Zig-Zag
    ctx.fillStyle = '#ea580c'; // Vibrant Gian Orange
    ctx.beginPath();
    ctx.roundRect(10, 22, 46, 34, 6);
    ctx.fill();
    ctx.stroke();

    // Iconic White Zig-Zag Stripe across sweater
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(10, 38);
    ctx.lineTo(19, 32);
    ctx.lineTo(28, 42);
    ctx.lineTo(37, 32);
    ctx.lineTo(46, 42);
    ctx.lineTo(56, 36);
    ctx.stroke();

    // Muscular Arms & Karaoke Microphone
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.fillStyle = '#fed7aa';

    // Left Arm
    ctx.beginPath();
    ctx.roundRect(4, 24, 10, 22, 5);
    ctx.fill();
    ctx.stroke();

    // Right Arm holding Microphone
    ctx.beginPath();
    ctx.roundRect(48, 22 - armSwing * 0.4, 12, 20, 5);
    ctx.fill();
    ctx.stroke();

    // Silver Microphone
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(52, 14 - armSwing * 0.4, 6, 12);
    ctx.strokeRect(52, 14 - armSwing * 0.4, 6, 12);
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.arc(55, 12 - armSwing * 0.4, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(32, 14, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spiky Black Hair
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.moveTo(16, 10);
    ctx.lineTo(18, -2);
    ctx.lineTo(25, 4);
    ctx.lineTo(32, -4);
    ctx.lineTo(39, 4);
    ctx.lineTo(46, -2);
    ctx.lineTo(48, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Slanted Thick Aggressive Eyebrows
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(20, 8); ctx.lineTo(28, 11);
    ctx.moveTo(44, 8); ctx.lineTo(36, 11);
    ctx.stroke();

    // Small menacing eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(24, 13, 2.5, 0, Math.PI * 2);
    ctx.arc(40, 13, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Wide Roaring / Singing Mouth with jagged teeth
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.ellipse(32, 22, 10, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tongue
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(32, 25, 6, 0, Math.PI);
    ctx.fill();

    // Musical Terror Waves radiating from mouth if singing
    if (state.isSinging || true) {
      const waveAlpha = (Math.sin(f * 0.3) + 1) * 0.3 + 0.4;
      ctx.strokeStyle = `rgba(234, 88, 12, ${waveAlpha})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(32, 22, 16 + (f % 20), -0.8, 0.8);
      ctx.stroke();
    }

    ctx.restore();
  });
}

/**
 * 9. ACTION KAMEN (Shinchan Superhero)
 */
export function drawActionKamen(ctx: CanvasRenderingContext2D, x: number, y: number, state: AnimState & { isShootingBeam?: boolean }) {
  const f = state.frame;
  withOrientation(ctx, x, y, state.facing, () => {
    ctx.save();
    ctx.translate(x, y);

    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2.5;

    // Flowing White Superhero Cape
    const capeFlutter = Math.sin(f * 0.3) * 8;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(16, 20);
    ctx.quadraticCurveTo(-15 + capeFlutter, 40, -10 + capeFlutter * 1.5, 68);
    ctx.lineTo(20, 60);
    ctx.lineTo(26, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // White Superhero Boots & Muscular Legs
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(14, 46, 10, 18);
    ctx.strokeRect(14, 46, 10, 18);
    ctx.fillRect(28, 46, 10, 18);
    ctx.strokeRect(28, 46, 10, 18);

    // Green Superhero Suit
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.roundRect(12, 18, 28, 30, 4);
    ctx.fill();
    ctx.stroke();

    // Red "A" Chest Crest
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(26, 22); ctx.lineTo(20, 34); ctx.lineTo(32, 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('A', 23, 33);

    // Action Kamen Champion Gold Belt
    ctx.fillStyle = '#eab308';
    ctx.fillRect(12, 38, 28, 6);
    ctx.strokeRect(12, 38, 28, 6);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(26, 41, 4, 0, Math.PI * 2);
    ctx.fill();

    // Arms in Action Beam Pose
    ctx.fillStyle = '#ffffff';
    if (state.isShootingBeam) {
      // Crossed arms shooting beam
      ctx.fillRect(24, 22, 22, 8);
      ctx.strokeRect(24, 22, 22, 8);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(48, 26, 10, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(6, 22, 8, 18);
      ctx.strokeRect(6, 22, 8, 18);
      ctx.fillRect(38, 22, 8, 18);
      ctx.strokeRect(38, 22, 8, 18);
    }

    // Heroic Masked Head & Helmet
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(26, 12, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Red Antenna on Helmet
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(26, -2); ctx.lineTo(26, -12);
    ctx.stroke();
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(26, -12, 4, 0, Math.PI * 2);
    ctx.fill();

    // Heroic Eyes Mask
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(21, 10, 4, 6, -0.3, 0, Math.PI * 2);
    ctx.ellipse(31, 10, 4, 6, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Strong Jaw Grin
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.roundRect(19, 16, 14, 8, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(22, 18, 8, 4);

    ctx.restore();
  });
}

/**
 * 10. CHIEF DAIJIRO OHARA (Kochikame)
 * Strict police chief screaming "RYOTSU!" waving nightstick
 */
export function drawChiefOhara(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) {
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2.5;

  // Dark Blue Police Uniform
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath();
  ctx.roundRect(10, 22, 28, 28, 3);
  ctx.fill();
  ctx.stroke();

  // Golden Police Buttons & Tie
  ctx.fillStyle = '#000';
  ctx.fillRect(23, 22, 3, 16);
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.arc(20, 28, 2, 0, Math.PI * 2);
  ctx.arc(20, 36, 2, 0, Math.PI * 2);
  ctx.fill();

  // Waving Police Baton
  const batonAngle = Math.sin(frame * 0.4) * 0.8;
  ctx.save();
  ctx.translate(34, 26);
  ctx.rotate(batonAngle);
  ctx.fillStyle = '#000';
  ctx.fillRect(-2, -22, 5, 22);
  ctx.restore();

  // Furious Face
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(24, 12, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Official Police Visor Cap
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath();
  ctx.arc(24, 6, 14, Math.PI, 0);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(10, 6, 28, 5); // Visor
  // Gold Badge on Cap
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.arc(24, 3, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Scowling Eyebrows & White Bristle Mustache
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, 9); ctx.lineTo(21, 13);
  ctx.moveTo(34, 9); ctx.lineTo(27, 13);
  ctx.stroke();

  // Screaming Mouth
  ctx.fillStyle = '#991b1b';
  ctx.beginPath();
  ctx.arc(24, 18, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Thick White Mustache
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(16, 17); ctx.lineTo(24, 15); ctx.lineTo(32, 17); ctx.lineTo(24, 18);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * 11. HAYATO HONDA (Motorcycle Mode)
 */
export function drawHonda(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) {
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2.5;

  // Blazing Motorcycle Wheels
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(8, 38, 12, 0, Math.PI * 2);
  ctx.arc(46, 38, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Red Biker Chassis
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.roundRect(8, 20, 42, 16, 4);
  ctx.fill();
  ctx.stroke();

  // Exhaust Fire
  const flameW = 12 + Math.sin(frame * 0.6) * 8;
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(4, 32);
  ctx.lineTo(-flameW, 30);
  ctx.lineTo(-flameW * 1.4, 34);
  ctx.lineTo(-flameW, 38);
  ctx.lineTo(4, 36);
  ctx.closePath();
  ctx.fill();

  // Biker Honda with Dark Shades & White Racing Helmet
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(28, 6, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Red Racing Stripe on Helmet
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(26, -7, 4, 16);

  // Cool Dark Sunglasses
  ctx.fillStyle = '#000';
  ctx.fillRect(20, 4, 16, 5);

  // Grinning Biker Face
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(28, 13, 5, 0, Math.PI);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * 12. EIICHI KITERETSU (The Genius Inventor)
 */
export function drawKiteretsu(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) {
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2.5;

  // Green Inventor Jacket
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.roundRect(12, 22, 26, 24, 4);
  ctx.fill();
  ctx.stroke();

  // Blue Inventor Scroll in Hand
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(34, 28, 14, 6);
  ctx.strokeRect(34, 28, 14, 6);

  // Head
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(25, 12, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Signature Red Visor Cap with "K"
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(25, 6, 13, Math.PI, 0);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(12, 6, 26, 4);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9px sans-serif';
  ctx.fillText('K', 22, 4);

  // Big Round Glasses
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath();
  ctx.arc(20, 12, 5, 0, Math.PI * 2);
  ctx.arc(30, 12, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(25, 12); ctx.lineTo(25, 12);
  ctx.stroke();

  // Cheerful Smile
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(25, 18, 4, 0, Math.PI);
  ctx.stroke();

  ctx.restore();
}

/**
 * 13. TOKYO POLICE PURSUIT ARMORED BANK TRUCK (Kochikame Boss)
 */
export function drawBankTruckBoss(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number, hpPercent: number) {
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 3;

  // Heavy Armored Bank Van Body
  const isDamaged = hpPercent < 0.4;
  ctx.fillStyle = isDamaged ? '#b45309' : '#eab308'; // Golden Bank Armor
  ctx.beginPath();
  ctx.roundRect(0, 0, 140, 70, 8);
  ctx.fill();
  ctx.stroke();

  // Bank Vault Door Graphic on Side
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(50, 35, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.arc(50, 35, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wheels
  const renderWheel = (wx: number) => {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(wx, 70, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(wx, 70, 8, 0, Math.PI * 2);
    ctx.fill();
  };
  renderWheel(30);
  renderWheel(110);

  // Chrome Front Bullbar & Headlights
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(135, 25, 10, 40);
  ctx.strokeRect(135, 25, 10, 40);
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(135, 20, 8, 0, Math.PI * 2);
  ctx.arc(135, 45, 8, 0, Math.PI * 2);
  ctx.fill();

  // Flashing Police Dome Siren on Roof
  const sirenFlicker = (Math.sin(frame * 0.5) > 0);
  ctx.fillStyle = sirenFlicker ? '#ef4444' : '#3b82f6';
  ctx.beginPath();
  ctx.arc(70, -6, 10, Math.PI, 0);
  ctx.fill();
  ctx.stroke();

  // Bank Text
  ctx.fillStyle = '#000';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('¥¥¥ CENTRAL BANK ¥¥¥', 12, 16);

  ctx.restore();
}

/**
 * 14. KARAKURI TITAN (Kiteretsu Boss)
 * Ancient clockwork automaton with rotating gears and steam vents
 */
export function drawKarakuriTitan(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number, hpPercent: number) {
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 3;

  // Brass & Lacquer Body Frame
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.roundRect(10, 20, 90, 80, 8);
  ctx.fill();
  ctx.stroke();

  // Rotating Brass Cogs inside chest cavity
  const cogAngle = frame * 0.08;
  ctx.save();
  ctx.translate(55, 60);
  ctx.rotate(cogAngle);
  ctx.fillStyle = '#f59e0b';
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-6, -20, 12, 40);
  }
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Steaming Copper Chimneys
  ctx.fillStyle = '#78350f';
  ctx.fillRect(15, -12, 12, 32);
  ctx.strokeRect(15, -12, 12, 32);
  ctx.fillRect(83, -12, 12, 32);
  ctx.strokeRect(83, -12, 12, 32);

  // Steam Puffs
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  const steamPuff = (frame % 20) * 1.5;
  ctx.beginPath();
  ctx.arc(21, -16 - steamPuff, 8, 0, Math.PI * 2);
  ctx.arc(89, -16 - steamPuff, 8, 0, Math.PI * 2);
  ctx.fill();

  // Samurai Kabuto Helmet Head
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(25, 20);
  ctx.lineTo(55, -8);
  ctx.lineTo(85, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing Evil Mechanical Eyes
  ctx.fillStyle = '#ef4444';
  ctx.shadowColor = '#dc2626';
  ctx.shadowBlur = 10;
  ctx.fillRect(40, 10, 10, 4);
  ctx.fillRect(60, 10, 10, 4);
  ctx.shadowBlur = 0;

  // Spinning Saw Arm
  ctx.save();
  ctx.translate(110, 65);
  ctx.rotate(-cogAngle * 2);
  ctx.fillStyle = '#94a3b8';
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(10, 24);
    ctx.lineTo(-10, 24);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

/**
 * 15. NEXUS OVERLORD (Final Multiverse Boss)
 * 3 escalating visual phases: Void Glitch -> Cyber Overlord -> Cosmic Entity
 */
export function drawNexusOverlord(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number, phase: number, hpPercent: number) {
  ctx.save();
  ctx.translate(x, y);

  const glitchShift = Math.sin(frame * 0.8) * 3;
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 3;

  if (phase === 1) {
    // Phase 1: Swirling Void Shifter
    ctx.shadowColor = '#8b5cf6';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#4c1d95';
    ctx.beginPath();
    ctx.roundRect(0, 0, 100, 110, 12);
    ctx.fill();
    ctx.stroke();

    // Dimensional Crystal Core
    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.arc(50 + glitchShift, 55, 24, 0, Math.PI * 2);
    ctx.fill();

    // Floating Glyphs
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('NEXUS-01', 20, 24);
  } else if (phase === 2) {
    // Phase 2: Cyber-Dimensional Overlord with Blade Wings
    ctx.shadowColor = '#ec4899';
    ctx.shadowBlur = 24;

    // Glowing Neon Wings
    ctx.fillStyle = '#a21caf';
    ctx.beginPath();
    ctx.moveTo(50, 40);
    ctx.lineTo(-40, 0);
    ctx.lineTo(-30, 60);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(50, 40);
    ctx.lineTo(140, 0);
    ctx.lineTo(130, 60);
    ctx.closePath();
    ctx.fill();

    // Cyber Armored Chassis
    ctx.fillStyle = '#581c87';
    ctx.beginPath();
    ctx.roundRect(10, 10, 80, 100, 10);
    ctx.fill();
    ctx.stroke();

    // Glowing Visor
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(25, 30, 50, 8);

    // Core
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(50, 65, 20, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Phase 3: Cosmic Glitch God
    ctx.shadowColor = '#f43f5e';
    ctx.shadowBlur = 32;

    // Radiant Cosmic Fracture Halo
    const haloRot = frame * 0.05;
    ctx.save();
    ctx.translate(50, 55);
    ctx.rotate(haloRot);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(40, 0);
      ctx.lineTo(65, 0);
      ctx.stroke();
    }
    ctx.restore();

    // Demonic Titan Core
    ctx.fillStyle = '#831843';
    ctx.beginPath();
    ctx.roundRect(5, 5, 90, 110, 16);
    ctx.fill();
    ctx.stroke();

    // Void Cannon Eyes
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(35, 35, 8, 0, Math.PI * 2);
    ctx.arc(65, 35, 8, 0, Math.PI * 2);
    ctx.fill();

    // Pulsing Super Core
    const pulse = Math.sin(frame * 0.3) * 6;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(50, 75, 22 + pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  ctx.restore();
}

/**
 * 16. COMIC ONOMATOPOEIA IMPACT BURST ("DISHUM!", "DHAMAKA!", "KORAAA!")
 */
export function drawComicImpact(ctx: CanvasRenderingContext2D, x: number, y: number, text: string, scale: number = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Starburst Polygon
  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  const points = 12;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? 32 : 16;
    const angle = (i * Math.PI) / points;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bold Comic Text
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 4;
  ctx.font = '900 14px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.strokeText(text, 0, 1);
  ctx.fillText(text, 0, 1);

  ctx.restore();
}

/**
 * 17. DRAMATIC ANIME SUPER MOVE CUT-IN
 */
export function drawSuperMoveCutIn(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  characterName: string,
  hindiQuote: string,
  progress: number // 0 to 1
) {
  ctx.save();

  // Full-width diagonal anime banner
  const bannerY = height * 0.35;
  const bannerH = 110;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.fillRect(0, bannerY, width, bannerH);

  // Neon Accent Borders
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, bannerY - 4, width, 4);
  ctx.fillRect(0, bannerY + bannerH, width, 4);

  // Speed lines across banner
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 15; i++) {
    const lx = (i * 60 + progress * 200) % width;
    ctx.beginPath();
    ctx.moveTo(lx, bannerY);
    ctx.lineTo(lx + 100, bannerY + bannerH);
    ctx.stroke();
  }

  // Character Name in Gold
  ctx.fillStyle = '#facc15';
  ctx.font = '900 24px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(characterName.toUpperCase(), 30, bannerY + 40);

  // Authentic Hindi Quote in White/Red
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`“${hindiQuote}”`, 32, bannerY + 75);

  // Japanese Action Kanji watermark
  ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
  ctx.font = 'bold 72px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('必殺技', width - 40, bannerY + 80);

  ctx.restore();
}
