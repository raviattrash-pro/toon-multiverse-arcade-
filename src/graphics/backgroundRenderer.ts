/**
 * Rich Anime Background & Scenery Renderer
 * Creates lush, atmospheric anime environments with depth, parallax layers,
 * lighting gradients, speed lines, and ambient floating particles (cherry blossoms, embers, neon).
 */

interface SceneryState {
  cameraX?: number;
  cameraY?: number;
  frame: number;
  speed?: number;
  isSpeeding?: boolean;
}

export function drawAnimeKasukabe(ctx: CanvasRenderingContext2D, width: number, height: number, s: SceneryState) {
  const camX = s.cameraX || 0;
  const f = s.frame;

  // 1. Warm Golden Hour Anime Sky
  const sky = ctx.createLinearGradient(0, 0, 0, height * 0.85);
  sky.addColorStop(0, '#fdba74');    // Warm apricot orange
  sky.addColorStop(0.35, '#f472b6'); // Soft magenta pink
  sky.addColorStop(0.7, '#818cf8');  // Twilight lavender
  sky.addColorStop(1, '#c7d2fe');    // Misty horizon
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Distant Golden Sunset Sun
  const sunGrad = ctx.createRadialGradient(680, 80, 10, 680, 80, 80);
  sunGrad.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
  sunGrad.addColorStop(0.5, 'rgba(251, 146, 60, 0.4)');
  sunGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(680, 80, 80, 0, Math.PI * 2);
  ctx.fill();

  // Distant Fluffy Anime Clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 260) - camX * 0.05 + width) % (width + 200) - 100;
    ctx.beginPath();
    ctx.arc(cx, 70 + (i % 2) * 20, 35, 0, Math.PI * 2);
    ctx.arc(cx + 30, 60 + (i % 2) * 20, 45, 0, Math.PI * 2);
    ctx.arc(cx + 70, 70 + (i % 2) * 20, 35, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Distant Skyline (Far Parallax Layer)
  ctx.fillStyle = '#6366f1';
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 8; i++) {
    const hx = ((i * 140) - camX * 0.15 + width) % (width + 200) - 100;
    ctx.fillRect(hx, 180, 110, 160);
    // Triangular roof
    ctx.beginPath();
    ctx.moveTo(hx - 10, 180);
    ctx.lineTo(hx + 55, 140);
    ctx.lineTo(hx + 120, 180);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // 3. Mid-Ground Kasukabe Suburban Houses
  for (let i = 0; i < 7; i++) {
    const hx = ((i * 190) - camX * 0.4 + width * 2) % (width + 250) - 120;
    // House Base
    ctx.fillStyle = (i % 2 === 0) ? '#fef3c7' : '#fed7aa'; // Cream & Peach walls
    ctx.fillRect(hx, 200, 150, 140);
    // Wooden Trim
    ctx.fillStyle = '#78350f';
    ctx.fillRect(hx, 240, 150, 4);

    // Blue/Terracotta Tiled Roof
    ctx.fillStyle = (i % 2 === 0) ? '#1e3a8a' : '#b91c1c';
    ctx.beginPath();
    ctx.moveTo(hx - 15, 200);
    ctx.lineTo(hx + 75, 150);
    ctx.lineTo(hx + 165, 200);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Windows with warm yellow light
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(hx + 20, 215, 30, 22);
    ctx.fillRect(hx + 100, 215, 30, 22);
    ctx.strokeStyle = '#78350f';
    ctx.strokeRect(hx + 20, 215, 30, 22);
    ctx.strokeRect(hx + 100, 215, 30, 22);

    // Sliding Door at bottom
    ctx.fillStyle = '#78350f';
    ctx.fillRect(hx + 55, 280, 40, 55);
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(hx + 58, 285, 16, 45);
    ctx.fillRect(hx + 76, 285, 16, 45);

    // Little front garden shrubs
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.arc(hx + 10, 325, 16, 0, Math.PI * 2);
    ctx.arc(hx + 140, 325, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Foreground Telephone Poles & Power Lines (Classic Anime Aesthetic)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    const px = ((i * 320) - camX * 0.85 + width * 2) % (width + 300) - 100;
    // Pole
    ctx.fillStyle = '#334155';
    ctx.fillRect(px, 120, 12, 220);
    // Crossbeam
    ctx.fillRect(px - 25, 140, 62, 7);
    ctx.fillRect(px - 18, 165, 48, 6);
    // Transformers
    ctx.fillStyle = '#475569';
    ctx.fillRect(px + 12, 145, 16, 24);

    // Hanging Power Wires
    ctx.beginPath();
    ctx.moveTo(px - 25, 140);
    ctx.quadraticCurveTo(px + 135, 175, px + 295, 140);
    ctx.moveTo(px + 37, 140);
    ctx.quadraticCurveTo(px + 197, 180, px + 357, 140);
    ctx.stroke();
  }

  // 5. Clean Japanese Asphalt Road & Sidewalk
  // Curb
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 330, width, 12);
  // Asphalt
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 342, width, height - 342);

  // Road Markings (Crisp White & Yellow Dashes)
  ctx.fillStyle = '#f8fafc';
  for (let i = 0; i < 18; i++) {
    const rx = ((i * 80) - camX) % (width + 100) - 20;
    ctx.fillRect(rx, 372, 45, 6);
  }

  // 6. Floating Sakura / Cherry Blossom Petals
  ctx.fillStyle = 'rgba(251, 113, 133, 0.75)';
  for (let i = 0; i < 15; i++) {
    const petalX = ((i * 65 + f * 1.5) % width);
    const petalY = (140 + (i * 22) + Math.sin(f * 0.05 + i) * 25) % 360;
    ctx.save();
    ctx.translate(petalX, petalY);
    ctx.rotate(f * 0.04 + i);
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Speed lines during fast runs
  if (s.isSpeeding) {
    drawSpeedLines(ctx, width, height, f);
  }
}

/**
 * 2. 22ND-CENTURY NEO-TOKYO (Doraemon)
 * Futuristic skyway, neon holograms, glass spires, flying sky-taxis
 */
export function drawAnimeFutureTokyo(ctx: CanvasRenderingContext2D, width: number, height: number, s: SceneryState) {
  const camX = s.cameraX || 0;
  const f = s.frame;

  // Cybernetic Sky
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#0c4a6e');  // Deep cosmic blue
  sky.addColorStop(0.5, '#0284c7');
  sky.addColorStop(1, '#38bdf8');  // Glowing cyan horizon
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Futuristic Glass Spires in Background
  ctx.fillStyle = 'rgba(14, 165, 233, 0.25)';
  for (let i = 0; i < 10; i++) {
    const sx = ((i * 110) - camX * 0.2 + width) % (width + 150) - 50;
    const h = 180 + (i % 4) * 35;
    ctx.fillRect(sx, height - h - 60, 50, h);
    // Glowing neon spire tip
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(sx + 23, height - h - 85, 4, 25);
    ctx.fillStyle = 'rgba(14, 165, 233, 0.25)';
  }

  // Floating Holographic Billboards (Dorayaki Ad & 22nd Century Gadget Corp)
  const holoX = ((450 - camX * 0.3) % (width + 300));
  ctx.fillStyle = 'rgba(236, 72, 153, 0.2)';
  ctx.strokeStyle = '#ec4899';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(holoX, 60, 140, 70, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('⚡ FUTURE GADGETS', holoX + 8, 85);
  ctx.fillStyle = '#fff';
  ctx.font = '10px sans-serif';
  ctx.fillText('22nd Century Tech', holoX + 16, 105);

  // Curving Monorail Skyway
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, 190);
  ctx.bezierCurveTo(width * 0.3, 140, width * 0.7, 220, width, 160);
  ctx.stroke();

  // Futuristic Roadway
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 330, width, height - 330);
  // Neon Circuit Lines on Floor
  ctx.strokeStyle = '#06b6d4';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#22d3ee';
  ctx.shadowBlur = 10;
  for (let i = 0; i < 6; i++) {
    const lx = ((i * 160) - camX) % (width + 100) - 20;
    ctx.beginPath();
    ctx.moveTo(lx, 355);
    ctx.lineTo(lx + 70, 355);
    ctx.lineTo(lx + 90, 375);
    ctx.lineTo(lx + 130, 375);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
}

/**
 * 3. BUSTLING TOKYO STREETS (Kochikame)
 * High-speed 4-lane avenue, neon signs, red paper lanterns, police flashers
 */
export function drawAnimeTokyoPursuit(ctx: CanvasRenderingContext2D, width: number, height: number, s: SceneryState) {
  const dist = s.speed ? s.speed : 0;
  const f = s.frame;

  // Dark Tokyo Night / Dusk Atmosphere
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  // Multi-Lane Tokyo Highway Asphalt
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(150, 0, 500, height);

  // Sidewalk Curbs
  ctx.fillStyle = '#64748b';
  ctx.fillRect(135, 0, 15, height);
  ctx.fillRect(650, 0, 15, height);

  // Moving Highway Dash Lines
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 5;
  ctx.setLineDash([28, 22]);
  ctx.lineDashOffset = -f * 14;

  [275, 400, 525].forEach(laneX => {
    ctx.beginPath();
    ctx.moveTo(laneX, 0);
    ctx.lineTo(laneX, height);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Glowing Neon Signs on Buildings flanking the road
  for (let i = 0; i < 5; i++) {
    const by = ((i * 95 + f * 12) % (height + 80)) - 60;
    // Left Building with Izakaya Lanterns
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(10, by, 115, 75);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(35, by + 25, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('KAMEARI', 50, by + 28);
    ctx.fillText('POLICE BOX', 45, by + 45);

    // Right Building with Neon Glow
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(675, by, 115, 75);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('TOKYO 24H', 685, by + 30);
    ctx.fillStyle = '#a855f7';
    ctx.fillText('BANK ¥¥¥', 685, by + 50);
  }
}

/**
 * 4. TRADITIONAL JAPANESE WORKSHOP COURTYARD (Kiteretsu)
 * Tiled roofs, warm wooden beams, bamboo fences, Mt Fuji sunset
 */
export function drawAnimeKiteretsuWorkshop(ctx: CanvasRenderingContext2D, width: number, height: number, s: SceneryState) {
  const f = s.frame;

  // Sunset Sky
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#f59e0b');
  sky.addColorStop(0.4, '#fb923c');
  sky.addColorStop(1, '#fde68a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Majestic Mt Fuji in Distance
  ctx.fillStyle = '#60a5fa';
  ctx.beginPath();
  ctx.moveTo(280, 240);
  ctx.lineTo(400, 110);
  ctx.lineTo(520, 240);
  ctx.fill();
  // Snow Peak
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(370, 145);
  ctx.lineTo(400, 110);
  ctx.lineTo(430, 145);
  ctx.lineTo(418, 155);
  ctx.lineTo(400, 148);
  ctx.lineTo(382, 155);
  ctx.closePath();
  ctx.fill();

  // Traditional Tile-Roof Workshop
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, 160, 140, 170);
  // White Plaster Wall
  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(15, 180, 110, 140);
  // Traditional Roof
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(-20, 160);
  ctx.lineTo(70, 105);
  ctx.lineTo(160, 160);
  ctx.closePath();
  ctx.fill();

  // Bakery Banner: "コロッケ屋 HOT CROQUETTES"
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(10, 215, 120, 30);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('コロッケ屋 🥟', 20, 235);

  // Steaming Fresh Croquette Aroma Particles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  for (let i = 0; i < 6; i++) {
    const steamY = 190 - (f * 1.2 + i * 20) % 60;
    const steamX = 70 + Math.sin(f * 0.1 + i) * 10;
    ctx.beginPath();
    ctx.arc(steamX, steamY, 6 - (190 - steamY) * 0.08, 0, Math.PI * 2);
    ctx.fill();
  }

  // Courtyard Stone Pavement
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 330, width, height - 330);
}

/**
 * 5. DIMENSIONAL NEXUS VOID
 * Swirling purple vortex, floating crystalline reality fragments, cosmic nebulae
 */
export function drawAnimeNexusVoid(ctx: CanvasRenderingContext2D, width: number, height: number, s: SceneryState) {
  const f = s.frame;

  // Deep Cosmic Gradient
  const sky = ctx.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, width * 0.7);
  sky.addColorStop(0, '#581c87'); // Glowing core
  sky.addColorStop(0.5, '#2e1065');
  sky.addColorStop(1, '#050314');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Swirling Dimensional Vortex Rings
  ctx.save();
  ctx.translate(width / 2, 110);
  ctx.rotate(f * 0.02);
  for (let r = 30; r < 120; r += 25) {
    ctx.strokeStyle = r % 50 === 0 ? '#ec4899' : '#38bdf8';
    ctx.lineWidth = 3;
    ctx.setLineDash([16, 12]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.setLineDash([]);

  // Floating Reality Fragments (Kasukabe, 22nd Century, Tokyo, Edo)
  const fragments = [
    { x: 120, y: 80, text: 'KASUKABE', color: '#f43f5e' },
    { x: 640, y: 90, text: '22ND CENTURY', color: '#38bdf8' },
    { x: 180, y: 220, text: 'KAMEARI', color: '#10b981' },
    { x: 600, y: 230, text: 'EDO LAB', color: '#f59e0b' },
  ];

  fragments.forEach((frag, idx) => {
    const floatY = frag.y + Math.sin(f * 0.05 + idx) * 8;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
    ctx.strokeStyle = frag.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(frag.x, floatY, 110, 32, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9px monospace';
    ctx.fillText(`FRAGMENT: ${frag.text}`, frag.x + 8, floatY + 20);
  });

  // Stage Arena Floating Platform
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 320, width, height - 320);
  ctx.strokeStyle = '#ec4899';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 320); ctx.lineTo(width, 320);
  ctx.stroke();
}

/**
 * Visual Juice: Comic Action Speed Lines
 */
function drawSpeedLines(ctx: CanvasRenderingContext2D, width: number, height: number, frame: number) {
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    const y = (i * 22 + frame * 9) % height;
    const len = 80 + (i % 3) * 60;
    ctx.beginPath();
    ctx.moveTo(width - len - (frame * 5) % 100, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}
