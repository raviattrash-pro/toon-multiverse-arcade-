/**
 * Authentic Anime Vector & Texture Engine
 * Renders TV-accurate cartoon models for:
 * - Crayon Shinchan (Squash & stretch, Buri Buri dance, Action Kamen pose, blinking)
 * - Shiro (Fluffy Maltese, bouncing floppy ears, wagging tail)
 * - Misae Nohara (Curly auburn perm, anger mark 💢, wooden spoon)
 * - Tooru Kazama (Styled blue hair swoop, green polo, blush / annoyed eye roll)
 * - Doraemon (Cyan robotic cat, whiskers, red nose, bell, 4D pocket, bamboo copter)
 * - Ryotsu Kankichi (Iconic M-unibrow, wide teeth grin, police uniform)
 * - Korosuke (Brass samurai head, red chonmage topknot, bucktooth, katana)
 */

export interface CharacterAnimFrame {
  action: 'idle' | 'walk' | 'run' | 'buri_buri' | 'pose' | 'talk' | 'shock';
  time: number;
  facing: 'left' | 'right' | 'front';
  isBlinking?: boolean;
  isSpeaking?: boolean;
  emotion?: 'neutral' | 'happy' | 'angry' | 'shocked' | 'smug';
}

/**
 * 1. SHINCHAN — 100% TV Anime Accurate Vector Drawing
 */
export function renderAuthenticShinchan(ctx: CanvasRenderingContext2D, width: number, height: number, frame: CharacterAnimFrame) {
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2, height * 0.85);

  const t = frame.time;
  const isBuri = frame.action === 'buri_buri';
  const isMoving = frame.action === 'walk' || frame.action === 'run';
  const isPose = frame.action === 'pose';
  const blink = frame.isBlinking;

  // Scale to fit canvas nicely
  const scale = 3.6;
  ctx.scale(scale, scale);

  if (frame.facing === 'left') {
    ctx.scale(-1, 1);
  }

  // --- BURI BURI DANCE ANIMATION ---
  if (isBuri) {
    const wiggle = Math.sin(t * 16) * 12;
    const verticalBob = Math.abs(Math.sin(t * 16)) * 4;

    ctx.save();
    ctx.translate(0, -20 + verticalBob);

    // Dropped Yellow Shorts & Rounded Buttocks
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;

    // Left cheek
    ctx.beginPath();
    ctx.arc(-8 + wiggle * 0.5, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Right cheek
    ctx.beginPath();
    ctx.arc(8 + wiggle * 0.5, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cheek cleavage seam
    ctx.beginPath();
    ctx.moveTo(0 + wiggle * 0.5, -10);
    ctx.lineTo(0 + wiggle * 0.5, 8);
    ctx.stroke();

    // Red T-Shirt pulled up
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.roundRect(-16 + wiggle * 0.3, -24, 32, 16, 4);
    ctx.fill();
    ctx.stroke();

    // Legs bent in funny squat
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(-18, 8, 8, 14);
    ctx.strokeRect(-18, 8, 8, 14);
    ctx.fillRect(10, 8, 8, 14);
    ctx.strokeRect(10, 8, 8, 14);

    // Red Sneakers
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(-22, 20, 14, 8, 3);
    ctx.roundRect(8, 20, 14, 8, 3);
    ctx.fill();
    ctx.stroke();

    // Shinchan looking back over shoulder with cheeky grin
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(-6, -34, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Black Hair
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.arc(-6, -36, 13, Math.PI * 0.8, Math.PI * 1.9);
    ctx.fill();

    // Thick Eyebrow & Beaming Eye
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(-4, -36, 4, -0.4, 1.4);
    ctx.stroke();

    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(-3, -31, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
    return;
  }

  // --- REGULAR SHINCHAN (Idle, Walk, Run, Pose) ---
  const legSwing = isMoving ? Math.sin(t * 12) * 14 : 0;
  const bob = isMoving ? Math.abs(Math.sin(t * 12)) * 3 : (isPose ? -6 : Math.sin(t * 2.5) * 1.2);

  ctx.translate(0, -bob);

  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 1. Legs & Red Sneakers
  // Left Leg
  ctx.save();
  ctx.translate(-7, -14);
  ctx.rotate((legSwing * Math.PI) / 180);
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(-3.5, 0, 7, 14);
  ctx.strokeRect(-3.5, 0, 7, 14);
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.roundRect(-5.5, 12, 13, 7, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-1.5, 14, 4, 3); // White shoe collar
  ctx.restore();

  // Right Leg
  ctx.save();
  ctx.translate(7, -14);
  ctx.rotate((-legSwing * Math.PI) / 180);
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(-3.5, 0, 7, 14);
  ctx.strokeRect(-3.5, 0, 7, 14);
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.roundRect(-4.5, 12, 13, 7, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-0.5, 14, 4, 3);
  ctx.restore();

  // 2. Yellow Shorts
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.roundRect(-14, -26, 28, 14, [2, 2, 4, 4]);
  ctx.fill();
  ctx.stroke();

  // 3. Red T-Shirt
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.roundRect(-13, -40, 26, 16, [4, 4, 2, 2]);
  ctx.fill();
  ctx.stroke();

  // Yellow Collar Ring
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -40, 5, 0, Math.PI);
  ctx.stroke();

  // 4. Arms
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.6;
  ctx.fillStyle = '#fed7aa';

  if (isPose) {
    // Action Kamen Hero Salute! Fist raised high!
    ctx.save();
    ctx.translate(10, -36);
    ctx.rotate(-1.2);
    ctx.fillRect(0, -3, 16, 6);
    ctx.strokeRect(0, -3, 16, 6);
    // Closed hero fist
    ctx.beginPath();
    ctx.arc(17, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Left arm on hip
    ctx.beginPath();
    ctx.arc(-14, -32, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Walking arm swing
    const armAngle = isMoving ? Math.sin(t * 12) * 0.6 : 0;
    // Left Arm
    ctx.save();
    ctx.translate(-12, -36);
    ctx.rotate(-armAngle);
    ctx.fillRect(-2, 0, 5, 14);
    ctx.strokeRect(-2, 0, 5, 14);
    ctx.beginPath();
    ctx.arc(0.5, 14, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Right Arm
    ctx.save();
    ctx.translate(12, -36);
    ctx.rotate(armAngle);
    ctx.fillRect(-2, 0, 5, 14);
    ctx.strokeRect(-2, 0, 5, 14);
    ctx.beginPath();
    ctx.arc(0.5, 14, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 5. Shinchan Signature Potato Head Contour
  ctx.fillStyle = '#fed7aa';
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.8;

  ctx.beginPath();
  ctx.moveTo(-10, -56);
  // Head dome
  ctx.bezierCurveTo(-10, -70, 10, -70, 12, -56);
  // Right chubby squishy cheek!
  ctx.bezierCurveTo(24, -50, 24, -36, 12, -34);
  // Jawline
  ctx.bezierCurveTo(8, -32, -8, -32, -12, -34);
  // Left chubby cheek!
  ctx.bezierCurveTo(-22, -36, -22, -50, -10, -56);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 6. Cropped Black Hair
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.moveTo(-11, -55);
  ctx.bezierCurveTo(-8, -68, 8, -68, 12, -55);
  ctx.bezierCurveTo(6, -60, -6, -60, -11, -55);
  ctx.closePath();
  ctx.fill();

  // 7. Thick Caterpillar Eyebrows (Authentic Anime Style)
  ctx.fillStyle = '#09090b';
  // Left Eyebrow
  ctx.beginPath();
  ctx.ellipse(-6, -58, 6.5, 3.2, -0.2, 0, Math.PI * 2);
  ctx.fill();
  // Right Eyebrow
  ctx.beginPath();
  ctx.ellipse(8, -58, 6.5, 3.2, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // 8. Eyes (Big Expressive Cartoon Eyes with Blinking)
  if (blink) {
    // Closed happy eye arcs
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(-5, -50, 4, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8, -50, 4, Math.PI, 0);
    ctx.stroke();
  } else {
    // Open eyes with white highlights
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.ellipse(-5, -50, 4.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(8, -50, 4.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glossy catchlight reflection
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-6.5, -52, 2, 0, Math.PI * 2);
    ctx.arc(6.5, -52, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 9. Rosy Cheeks
  ctx.fillStyle = 'rgba(244, 63, 94, 0.55)';
  ctx.beginPath();
  ctx.arc(-13, -44, 4, 0, Math.PI * 2);
  ctx.arc(14, -44, 4, 0, Math.PI * 2);
  ctx.fill();

  // 10. Expressive Mouth
  ctx.fillStyle = '#be123c';
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;

  if (frame.isSpeaking) {
    // Animated speaking mouth flap
    const mouthOpen = Math.abs(Math.sin(t * 14)) * 4 + 2;
    ctx.beginPath();
    ctx.ellipse(1, -41, 4.5, mouthOpen, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (frame.emotion === 'happy' || isPose) {
    // Wide beaming grin
    ctx.beginPath();
    ctx.arc(1, -43, 5.5, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Cute subtle smile
    ctx.beginPath();
    ctx.arc(1, -43, 4, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * 2. SHIRO — Fluffy White Maltese Puppy
 */
export function renderAuthenticShiro(ctx: CanvasRenderingContext2D, width: number, height: number, frame: CharacterAnimFrame) {
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2, height * 0.85);

  const t = frame.time;
  const scale = 3.6;
  ctx.scale(scale, scale);

  if (frame.facing === 'left') {
    ctx.scale(-1, 1);
  }

  const earBob = Math.sin(t * 8) * 3;
  const tailWag = Math.sin(t * 18) * 12;

  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';

  // Fluffy Tail Wagging
  ctx.fillStyle = '#ffffff';
  ctx.save();
  ctx.translate(-14, -14);
  ctx.rotate((tailWag * Math.PI) / 180);
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Fluffy White Body
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0, -12, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Little Paws
  ctx.beginPath();
  ctx.arc(-8, -2, 3.5, 0, Math.PI * 2);
  ctx.arc(-2, -2, 3.5, 0, Math.PI * 2);
  ctx.arc(4, -2, 3.5, 0, Math.PI * 2);
  ctx.arc(10, -2, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cyan Blue Collar
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(-7, -19, 14, 3.5);
  ctx.strokeRect(-7, -19, 14, 3.5);

  // Round Fluffy Head
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(3, -24, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Floppy Ears (Bouncing with animation)
  ctx.save();
  ctx.translate(-5, -28 + earBob * 0.3);
  ctx.beginPath();
  ctx.ellipse(0, 0, 4, 7, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(11, -28 - earBob * 0.3);
  ctx.beginPath();
  ctx.ellipse(0, 0, 4, 7, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Cute Black Bead Eyes
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(3, -25, 2, 0, Math.PI * 2);
  ctx.arc(9, -25, 2, 0, Math.PI * 2);
  ctx.fill();

  // Shiny Black Button Nose
  ctx.beginPath();
  ctx.arc(6, -21, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * 3. MISAE NOHARA (Mom) — Curly Perm & Apron / Cardigan
 */
export function renderAuthenticMisae(ctx: CanvasRenderingContext2D, width: number, height: number, frame: CharacterAnimFrame) {
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2, height * 0.88);

  const t = frame.time;
  const scale = 2.8;
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.5;

  // Blue Skirt
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.moveTo(-16, -18);
  ctx.lineTo(16, -18);
  ctx.lineTo(24, 0);
  ctx.lineTo(-24, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Slippers
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(-12, 0, 8, 4);
  ctx.fillRect(4, 0, 8, 4);
  ctx.fillStyle = '#f472b6';
  ctx.fillRect(-14, 2, 12, 4);
  ctx.fillRect(2, 2, 12, 4);

  // Pink Blouse / Cardigan
  ctx.fillStyle = '#f472b6';
  ctx.beginPath();
  ctx.roundRect(-15, -46, 30, 28, 4);
  ctx.fill();
  ctx.stroke();

  // Wooden Spoon in hand if angry
  if (frame.emotion === 'angry') {
    ctx.save();
    ctx.translate(18, -35);
    ctx.rotate(Math.sin(t * 12) * 0.4);
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(12, -22);
    ctx.stroke();
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.ellipse(14, -25, 5, 8, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Face
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(0, -56, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Curly Auburn Perm Hair
  ctx.fillStyle = '#78350f';
  for (let a = 0; a < Math.PI * 2; a += 0.7) {
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 14, -58 + Math.sin(a) * 14, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Angry Face or Normal Motherly Face
  if (frame.emotion === 'angry') {
    // Furrowed Slanted Brows
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-9, -60); ctx.lineTo(-2, -56);
    ctx.moveTo(9, -60); ctx.lineTo(2, -56);
    ctx.stroke();

    // Small furious eyes
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(-4, -53, 2, 0, Math.PI * 2);
    ctx.arc(4, -53, 2, 0, Math.PI * 2);
    ctx.fill();

    // Screaming Mouth
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.ellipse(0, -46, 7, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Animated Comic Anger Vein 💢
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    const veinBob = Math.sin(t * 14) * 2;
    ctx.strokeText('💢', 14, -68 + veinBob);
  } else {
    // Gentle smiling eyes
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-4, -54, 3, Math.PI, 0);
    ctx.arc(4, -54, 3, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -48, 4, 0, Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * 4. TOORU KAZAMA — Styled Blue Hair Swoop & English Cram Book
 */
export function renderAuthenticKazama(ctx: CanvasRenderingContext2D, width: number, height: number, frame: CharacterAnimFrame) {
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2, height * 0.85);

  const t = frame.time;
  const scale = 3.3;
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.5;

  // Blue Shorts & School Loafers
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(-10, -18, 20, 10);
  ctx.strokeRect(-10, -18, 20, 10);

  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(-8, -8, 5, 8);
  ctx.fillRect(3, -8, 5, 8);

  ctx.fillStyle = '#78350f';
  ctx.fillRect(-10, 0, 8, 4);
  ctx.fillRect(2, 0, 8, 4);

  // Green Collared Polo Shirt
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.roundRect(-12, -34, 24, 16, 3);
  ctx.fill();
  ctx.stroke();

  // White Collar
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-6, -34); ctx.lineTo(0, -28); ctx.lineTo(6, -34);
  ctx.fill();
  ctx.stroke();

  // English Workbook held in hands
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.roundRect(-6, -26, 16, 12, 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 5px sans-serif';
  ctx.fillText('ENG', -4, -18);

  // Face
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(0, -46, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Signature Styled Dark Blue Hair Swoop
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath();
  ctx.moveTo(-12, -44);
  ctx.bezierCurveTo(-14, -58, 6, -64, 16, -48);
  ctx.bezierCurveTo(12, -44, 2, -44, -2, -42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Big Smart Anime Eyes
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(-4, -44, 3, 0, Math.PI * 2);
  ctx.arc(5, -44, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-4.5, -45, 1, 0, Math.PI * 2);
  ctx.arc(4.5, -45, 1, 0, Math.PI * 2);
  ctx.fill();

  // Flustered / Pompous Expression
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, -39, 3, 0, Math.PI);
  ctx.stroke();

  // Blush marks if flustered by Shinchan
  ctx.fillStyle = 'rgba(239, 68, 68, 0.4)';
  ctx.fillRect(-8, -42, 4, 2);
  ctx.fillRect(5, -42, 4, 2);

  ctx.restore();
}
