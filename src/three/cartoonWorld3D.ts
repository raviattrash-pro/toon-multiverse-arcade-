import * as THREE from 'three';
import { GameScene } from '../types/episode';
import {
  renderAuthenticShinchan,
  renderAuthenticShiro,
  renderAuthenticMisae,
  renderAuthenticKazama,
  CharacterAnimFrame
} from '../graphics/authenticAnimeRigs';

export interface World3DController {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  switchScene: (sceneName: GameScene) => void;
  update: (delta: number, input: { x: number; z: number; isMoving: boolean; isDancing: boolean; isJumping: boolean }) => void;
  getPlayerPosition: () => THREE.Vector3;
  setCameraTarget: (target: THREE.Vector3, offset?: THREE.Vector3) => void;
  resetCamera: () => void;
  openCloset: () => void;
  cleanup: () => void;
}

export function initCartoonWorld3D(container: HTMLElement): World3DController {
  // 1. Scene & Camera Setup
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#fdf2e9'); // Warm cartoon atmosphere
  scene.fog = new THREE.FogExp2('#fed7aa', 0.015);

  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 5, 10);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  // 2. Lighting Setup (Warm Indian / Japanese Afternoon Sunlight)
  const ambientLight = new THREE.AmbientLight('#ffedd5', 1.2);
  scene.add(ambientLight);

  const sunLight = new THREE.DirectionalLight('#fbbf24', 2.0);
  sunLight.position.set(12, 20, 10);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 40;
  sunLight.shadow.camera.left = -15;
  sunLight.shadow.camera.right = 15;
  sunLight.shadow.camera.top = 15;
  sunLight.shadow.camera.bottom = -15;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  const softFillLight = new THREE.DirectionalLight('#93c5fd', 0.6);
  softFillLight.position.set(-10, 8, -8);
  scene.add(softFillLight);

  // Materials Cache (Cel-Shaded Toon Style)
  const materials = {
    wood: new THREE.MeshToonMaterial({ color: '#78350f' }),
    lightWood: new THREE.MeshToonMaterial({ color: '#b45309' }),
    tatami: new THREE.MeshToonMaterial({ color: '#fef08a' }),
    tatamiBorder: new THREE.MeshToonMaterial({ color: '#166534' }),
    creamWall: new THREE.MeshToonMaterial({ color: '#fffbeb' }),
    sofa: new THREE.MeshToonMaterial({ color: '#0369a1' }),
    tvCasing: new THREE.MeshToonMaterial({ color: '#1e293b' }),
    tvScreenGlow: new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
    shinRed: new THREE.MeshToonMaterial({ color: '#ef4444' }),
    shinYellow: new THREE.MeshToonMaterial({ color: '#facc15' }),
    skin: new THREE.MeshToonMaterial({ color: '#fed7aa' }),
    blackHair: new THREE.MeshToonMaterial({ color: '#0f172a' }),
    whiteFur: new THREE.MeshToonMaterial({ color: '#ffffff' }),
    sakuraPink: new THREE.MeshToonMaterial({ color: '#f472b6' }),
    grass: new THREE.MeshToonMaterial({ color: '#86efac' }),
    asphalt: new THREE.MeshToonMaterial({ color: '#334155' }),
    riftPurple: new THREE.MeshBasicMaterial({ color: '#c084fc', wireframe: true }),
    goldMetal: new THREE.MeshToonMaterial({ color: '#fbbf24' }),
    carpet2000s: new THREE.MeshToonMaterial({ color: '#991b1b' }),
  };

  // Node Groups
  const currentSceneGroup = new THREE.Group();
  scene.add(currentSceneGroup);

  const playerGroup = new THREE.Group();
  scene.add(playerGroup);

  const shiroGroup = new THREE.Group();
  scene.add(shiroGroup);

  // Interactive Scene Elements References
  let closetDoorLeft: THREE.Mesh | null = null;
  let closetDoorRight: THREE.Mesh | null = null;
  let ceilingFan: THREE.Group | null = null;
  let tvScreenMesh: THREE.Mesh | null = null;
  let fallingPetals: THREE.InstancedMesh | null = null;
  let petalDummy = new THREE.Object3D();
  const petalCount = 45;
  const petalData: Array<{ x: number; y: number; z: number; rx: number; ry: number; speed: number }> = [];

  // 3. High-Fidelity Authentic Anime Character Rigs (Dynamic Vector Textures)
  // Shinchan Rig
  const shinCanvas = document.createElement('canvas');
  shinCanvas.width = 512;
  shinCanvas.height = 512;
  const shinCtx = shinCanvas.getContext('2d')!;
  const shinTexture = new THREE.CanvasTexture(shinCanvas);
  shinTexture.minFilter = THREE.LinearFilter;
  shinTexture.magFilter = THREE.LinearFilter;

  const shinMat = new THREE.MeshToonMaterial({
    map: shinTexture,
    transparent: true,
    alphaTest: 0.05,
    side: THREE.DoubleSide
  });

  const shinMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.2), shinMat);
  shinMesh.position.y = 1.05;
  shinMesh.castShadow = true;
  playerGroup.add(shinMesh);

  // Soft Blurred Contact Ground Shadow
  const shadowMat = new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28 });
  const shadowMesh = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16), shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = 0.02;
  playerGroup.add(shadowMesh);

  // 4. Shiro Rig
  const shiroCanvas = document.createElement('canvas');
  shiroCanvas.width = 512;
  shiroCanvas.height = 512;
  const shiroCtx = shiroCanvas.getContext('2d')!;
  const shiroTexture = new THREE.CanvasTexture(shiroCanvas);
  shiroTexture.minFilter = THREE.LinearFilter;
  shiroTexture.magFilter = THREE.LinearFilter;

  const shiroMat = new THREE.MeshToonMaterial({
    map: shiroTexture,
    transparent: true,
    alphaTest: 0.05,
    side: THREE.DoubleSide
  });

  const shiroMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), shiroMat);
  shiroMesh.position.y = 0.55;
  shiroMesh.castShadow = true;
  shiroGroup.add(shiroMesh);

  const shiroShadow = new THREE.Mesh(new THREE.CircleGeometry(0.38, 16), shadowMat);
  shiroShadow.rotation.x = -Math.PI / 2;
  shiroShadow.position.y = 0.02;
  shiroGroup.add(shiroShadow);

  // References for secondary characters in scenes
  let misaeCtx: CanvasRenderingContext2D | null = null;
  let misaeTexture: THREE.CanvasTexture | null = null;
  let kazamaCtx: CanvasRenderingContext2D | null = null;
  let kazamaTexture: THREE.CanvasTexture | null = null;

  // State
  let currentActiveScene: GameScene = 'room_2000s';
  let clockTime = 0;
  let customCameraTarget: THREE.Vector3 | null = null;
  let customCameraOffset: THREE.Vector3 | null = null;
  let closetIsOpen = false;

  // Scene Builders
  function buildIndian2000sRoom() {
    currentSceneGroup.clear();
    scene.background = new THREE.Color('#fff7ed');

    // 1. Floor & Walls
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), materials.carpet2000s);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    currentSceneGroup.add(floor);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 6, 0.4), materials.creamWall);
    backWall.position.set(0, 3, -7.8);
    backWall.receiveShadow = true;
    currentSceneGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 16), materials.creamWall);
    leftWall.position.set(-7.8, 3, 0);
    leftWall.receiveShadow = true;
    currentSceneGroup.add(leftWall);

    // 2. Vintage CRT Television & Wooden Stand
    const tvStand = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 1.2), materials.wood);
    tvStand.position.set(0, 0.6, -6.5);
    tvStand.castShadow = true;
    tvStand.receiveShadow = true;
    currentSceneGroup.add(tvStand);

    const tvCasing = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, 1.4), materials.tvCasing);
    tvCasing.position.set(0, 1.9, -6.5);
    tvCasing.castShadow = true;
    currentSceneGroup.add(tvCasing);

    // Glowing Curved CRT Screen
    tvScreenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.1), materials.tvScreenGlow);
    tvScreenMesh.position.set(0, 1.9, -5.79);
    currentSceneGroup.add(tvScreenMesh);

    // Rabbit-Ear Antenna
    const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9), materials.goldMetal);
    antL.position.set(-0.35, 2.9, -6.5);
    antL.rotation.z = -0.45;
    const antR = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9), materials.goldMetal);
    antR.position.set(0.35, 2.9, -6.5);
    antR.rotation.z = 0.45;
    currentSceneGroup.add(antL, antR);

    // 3. Indian Living Room Sofa
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.8, 1.6), materials.sofa);
    sofaBase.position.set(0, 0.4, 1.5);
    sofaBase.castShadow = true;
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.4, 0.5), materials.sofa);
    sofaBack.position.set(0, 1.1, 2.2);
    sofaBack.castShadow = true;
    currentSceneGroup.add(sofaBase, sofaBack);

    // School Bag on Sofa
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.4), new THREE.MeshToonMaterial({ color: '#15803d' }));
    bag.position.set(-1.1, 0.9, 1.5);
    bag.rotation.z = 0.2;
    bag.castShadow = true;
    currentSceneGroup.add(bag);

    // 4. Center Coffee Table with Snacks & School Diary
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 1.4), materials.wood);
    table.position.set(0, 0.35, -1.8);
    table.castShadow = true;
    table.receiveShadow = true;
    currentSceneGroup.add(table);

    // Stainless Steel Snack Plate with Samosas / Biscuits
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.03, 16), materials.goldMetal);
    plate.position.set(-0.4, 0.72, -1.8);
    currentSceneGroup.add(plate);

    const samosa1 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.14, 3), materials.lightWood);
    samosa1.position.set(-0.4, 0.8, -1.8);
    samosa1.rotation.x = Math.PI / 2;
    currentSceneGroup.add(samosa1);

    // 5. Slowly Rotating 3-Blade Ceiling Fan
    ceilingFan = new THREE.Group();
    ceilingFan.position.set(0, 5.2, 0);
    const fanCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.2, 12), materials.wood);
    ceilingFan.add(fanCenter);
    for (let i = 0; i < 3; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.03, 0.28), materials.lightWood);
      blade.position.x = 0.9;
      const bladeGroup = new THREE.Group();
      bladeGroup.rotation.y = (i * Math.PI * 2) / 3;
      bladeGroup.add(blade);
      ceilingFan.add(bladeGroup);
    }
    currentSceneGroup.add(ceilingFan);

    // Initial Camera
    camera.position.set(0, 3.2, 4.8);
    camera.lookAt(0, 1.8, -6.0);

    playerGroup.position.set(0, 0, -3.2);
    shiroGroup.position.set(1.2, 0, -3.0);
  }

  function buildNoharaHouse() {
    currentSceneGroup.clear();
    scene.background = new THREE.Color('#fef3c7');

    // 1. Tatami Mat Room Floor with woven seams
    const tatamiFloor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), materials.tatami);
    tatamiFloor.rotation.x = -Math.PI / 2;
    tatamiFloor.receiveShadow = true;
    currentSceneGroup.add(tatamiFloor);

    // Tatami Border Seams
    for (let i = -3; i <= 3; i++) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 18), materials.tatamiBorder);
      seam.position.set(i * 2.5, 0.01, 0);
      currentSceneGroup.add(seam);
    }

    // Room Walls with Traditional Shoji Trim
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 5, 0.3), materials.creamWall);
    backWall.position.set(0, 2.5, -8.8);
    backWall.receiveShadow = true;
    currentSceneGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5, 18), materials.creamWall);
    leftWall.position.set(-8.8, 2.5, 0);
    leftWall.receiveShadow = true;
    currentSceneGroup.add(leftWall);

    // Large Garden Window with Sunny Outdoor View (Matching Anime Living Room)
    const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.6, 0.2), materials.wood);
    windowFrame.position.set(0, 2.8, -8.7);
    currentSceneGroup.add(windowFrame);

    const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 3.2), new THREE.MeshBasicMaterial({ color: '#fef08a', transparent: true, opacity: 0.65 }));
    windowGlass.position.set(0, 2.8, -8.58);
    currentSceneGroup.add(windowGlass);

    // White Lilies in Vase on Window Ledge (Authentic Anime Detail)
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 0.45, 12), materials.whiteFur);
    vase.position.set(0, 1.25, -8.3);
    vase.castShadow = true;
    currentSceneGroup.add(vase);

    const lilyStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 6), materials.tatamiBorder);
    lilyStem.position.set(0, 1.6, -8.3);
    currentSceneGroup.add(lilyStem);

    const lilyBloom = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 6), materials.whiteFur);
    lilyBloom.position.set(0, 1.85, -8.3);
    lilyBloom.rotation.x = Math.PI;
    currentSceneGroup.add(lilyBloom);

    // 2. Sliding Japanese Closet (Oshiire)
    const closetFrame = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.6, 1.2), materials.lightWood);
    closetFrame.position.set(-5.5, 1.8, -8.2);
    currentSceneGroup.add(closetFrame);

    // Left & Right Sliding Doors
    closetDoorLeft = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.4, 0.1), materials.creamWall);
    closetDoorLeft.position.set(-6.7, 1.8, -7.55);
    closetDoorLeft.castShadow = true;

    closetDoorRight = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.4, 0.1), materials.creamWall);
    closetDoorRight.position.set(-4.4, 1.8, -7.5);
    closetDoorRight.castShadow = true;
    currentSceneGroup.add(closetDoorLeft, closetDoorRight);

    // Inside Closet: Hiroshi's Smelly Socks & Hidden Bowling Ticket
    const sock = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.25, 8, 8), new THREE.MeshToonMaterial({ color: '#84cc16' }));
    sock.position.set(-5.5, 0.6, -7.9);
    sock.rotation.z = 0.6;
    currentSceneGroup.add(sock);

    // 3. Round Chabudai Low Wooden Table (Matching Reference Anime Shot)
    const roundTable = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.12, 24), materials.wood);
    roundTable.position.set(0, 0.45, -1.8);
    roundTable.castShadow = true;
    roundTable.receiveShadow = true;
    currentSceneGroup.add(roundTable);

    // Table 4 Rounded Legs
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.4, 8), materials.wood);
      const angle = (i * Math.PI) / 2;
      leg.position.set(Math.cos(angle) * 1.1, 0.2, -1.8 + Math.sin(angle) * 1.1);
      leg.castShadow = true;
      currentSceneGroup.add(leg);
    }

    // 4. CRT Television in Corner showing Action Kamen
    const tvStandNohara = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 1.2), materials.wood);
    tvStandNohara.position.set(-6.5, 0.45, -2.5);
    tvStandNohara.rotation.y = 0.6;
    tvStandNohara.castShadow = true;
    currentSceneGroup.add(tvStandNohara);

    const tvCasingNohara = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 1.1), materials.tvCasing);
    tvCasingNohara.position.set(-6.5, 1.45, -2.5);
    tvCasingNohara.rotation.y = 0.6;
    tvCasingNohara.castShadow = true;
    currentSceneGroup.add(tvCasingNohara);

    const tvScreenNohara = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.85), new THREE.MeshBasicMaterial({ color: '#22c55e' }));
    tvScreenNohara.position.set(-5.95, 1.45, -2.15);
    tvScreenNohara.rotation.y = 0.6;
    currentSceneGroup.add(tvScreenNohara);

    // 5. Authentic Anime Misae (Mom) Sitting on Tatami folding laundry
    const misaeCanvas = document.createElement('canvas');
    misaeCanvas.width = 512;
    misaeCanvas.height = 512;
    misaeCtx = misaeCanvas.getContext('2d')!;
    misaeTexture = new THREE.CanvasTexture(misaeCanvas);
    misaeTexture.minFilter = THREE.LinearFilter;
    misaeTexture.magFilter = THREE.LinearFilter;

    renderAuthenticMisae(misaeCtx, 512, 512, {
      action: 'idle',
      time: 0,
      facing: 'front',
      emotion: 'neutral'
    });
    misaeTexture.needsUpdate = true;

    const misaeMat = new THREE.MeshToonMaterial({
      map: misaeTexture,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.DoubleSide
    });
    const misaeMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.4), misaeMat);
    misaeMesh.position.set(2.4, 1.2, -2.8);
    misaeMesh.castShadow = true;
    currentSceneGroup.add(misaeMesh);

    // Misae Contact Shadow on Tatami
    const misaeShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.55, 16),
      new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.25 })
    );
    misaeShadow.rotation.x = -Math.PI / 2;
    misaeShadow.position.set(2.4, 0.02, -2.8);
    currentSceneGroup.add(misaeShadow);

    // 6. Shinchan Toy Box with Action Kamen
    const toyBox = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 1.2), materials.shinYellow);
    toyBox.position.set(6.2, 0.45, -6.5);
    toyBox.castShadow = true;
    currentSceneGroup.add(toyBox);

    const kamenFig = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 8), new THREE.MeshToonMaterial({ color: '#16a34a' }));
    kamenFig.position.set(6.2, 0.95, -6.5);
    currentSceneGroup.add(kamenFig);

    // Low angle camera perspective matching the authentic anime shot
    camera.position.set(0, 2.4, 5.2);
    camera.lookAt(0, 1.5, -2.5);

    playerGroup.position.set(-1.8, 0, -1.8);
    shiroGroup.position.set(1.0, 0, -1.0);
  }

  function buildKasukabeStreetAndPark() {
    currentSceneGroup.clear();
    scene.background = new THREE.Color('#fed7aa'); // Golden sunset sky
    scene.fog = new THREE.FogExp2('#fed7aa', 0.012);

    // 1. Street Asphalt & Sidewalk Curb
    const road = new THREE.Mesh(new THREE.PlaneGeometry(32, 12), materials.asphalt);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, 4);
    road.receiveShadow = true;
    currentSceneGroup.add(road);

    const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(32, 0.2, 14), materials.creamWall);
    sidewalk.position.set(0, 0.1, -8);
    sidewalk.receiveShadow = true;
    currentSceneGroup.add(sidewalk);

    // 2. Kasukabe Park Playground
    const parkGrass = new THREE.Mesh(new THREE.BoxGeometry(20, 0.22, 12), materials.grass);
    parkGrass.position.set(0, 0.11, -9);
    parkGrass.receiveShadow = true;
    currentSceneGroup.add(parkGrass);

    // Yellow Sandbox
    const sandbox = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.35, 3.6), materials.shinYellow);
    sandbox.position.set(-4.5, 0.35, -8.5);
    sandbox.castShadow = true;
    currentSceneGroup.add(sandbox);

    // Red Slide
    const slidePlatform = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.4, 1.2), materials.shinRed);
    slidePlatform.position.set(4.5, 1.3, -9);
    slidePlatform.castShadow = true;
    const slideRamp = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.15, 3.4), materials.shinRed);
    slideRamp.position.set(4.5, 1.1, -7.2);
    slideRamp.rotation.x = 0.55;
    slideRamp.castShadow = true;
    currentSceneGroup.add(slidePlatform, slideRamp);

    // 3. Suburban Japanese Houses in Background (Matching Reference Image 2)
    for (let i = 0; i < 3; i++) {
      const houseGroup = new THREE.Group();
      const hx = -10 + i * 11;
      houseGroup.position.set(hx, 0, -16);

      // House Base (Peach / Cream Walls)
      const wallColor = i % 2 === 0 ? '#fed7aa' : '#fef3c7';
      const houseWalls = new THREE.Mesh(new THREE.BoxGeometry(8.5, 4.8, 7.5), new THREE.MeshToonMaterial({ color: wallColor }));
      houseWalls.position.y = 2.4;
      houseWalls.castShadow = true;
      houseWalls.receiveShadow = true;
      houseGroup.add(houseWalls);

      // Gabled Japanese Dark Tile Roof
      const roof = new THREE.Mesh(new THREE.ConeGeometry(6.4, 2.2, 4), new THREE.MeshToonMaterial({ color: '#1e293b' }));
      roof.position.y = 5.9;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      houseGroup.add(roof);

      // Windows with black frames
      const winL = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), materials.wood);
      winL.position.set(-2.0, 3.2, 3.8);
      const winR = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), materials.wood);
      winR.position.set(2.0, 3.2, 3.8);
      houseGroup.add(winL, winR);

      currentSceneGroup.add(houseGroup);
    }

    // 4. Detailed Japanese Electric Utility Pole (Denchū) with Curving Wires (Image 2)
    const poleGroup = new THREE.Group();
    poleGroup.position.set(8.5, 0, 0);

    const mainPole = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 8.5, 12), materials.wood);
    mainPole.position.y = 4.25;
    mainPole.castShadow = true;
    poleGroup.add(mainPole);

    // Transformers (Cylindrical grey canisters)
    const trans1 = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 12), materials.tvCasing);
    trans1.position.set(0.45, 6.2, 0);
    const trans2 = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 12), materials.tvCasing);
    trans2.position.set(-0.45, 6.2, 0);
    poleGroup.add(trans1, trans2);

    // Cross-arms
    const crossArm1 = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 0.18), materials.creamWall);
    crossArm1.position.set(0, 7.2, 0);
    poleGroup.add(crossArm1);

    // Electrical Meter Box with Warning Plate
    const meterBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.4), materials.shinYellow);
    meterBox.position.set(0, 2.5, 0.35);
    poleGroup.add(meterBox);
    currentSceneGroup.add(poleGroup);

    // Curving Power Cables stretching across sky (Bezier Tubes)
    const wireMat = new THREE.MeshBasicMaterial({ color: '#09090b' });
    const wireCurve1 = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-14, 7.8, -10),
      new THREE.Vector3(-2, 5.8, -4),
      new THREE.Vector3(8.5, 7.2, 0)
    );
    const wireGeo1 = new THREE.TubeGeometry(wireCurve1, 20, 0.025, 4, false);
    currentSceneGroup.add(new THREE.Mesh(wireGeo1, wireMat));

    const wireCurve2 = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-14, 7.4, -10),
      new THREE.Vector3(-3, 5.4, -5),
      new THREE.Vector3(8.5, 6.8, 0)
    );
    const wireGeo2 = new THREE.TubeGeometry(wireCurve2, 20, 0.025, 4, false);
    currentSceneGroup.add(new THREE.Mesh(wireGeo2, wireMat));

    // 5. Authentic Anime Kazama Sitting on Park Bench with English Workbook
    const kazamaGroup = new THREE.Group();
    kazamaGroup.position.set(0, 0, -11.5);

    // Bench
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 0.8), materials.wood);
    bench.position.y = 0.45;
    bench.castShadow = true;
    kazamaGroup.add(bench);

    // Dynamic High-Res Vector Kazama
    const kazamaCanvas = document.createElement('canvas');
    kazamaCanvas.width = 512;
    kazamaCanvas.height = 512;
    kazamaCtx = kazamaCanvas.getContext('2d')!;
    kazamaTexture = new THREE.CanvasTexture(kazamaCanvas);
    kazamaTexture.minFilter = THREE.LinearFilter;
    kazamaTexture.magFilter = THREE.LinearFilter;

    renderAuthenticKazama(kazamaCtx, 512, 512, {
      action: 'idle',
      time: 0,
      facing: 'front',
      emotion: 'neutral'
    });
    kazamaTexture.needsUpdate = true;

    const kazamaMat = new THREE.MeshToonMaterial({
      map: kazamaTexture,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.DoubleSide
    });
    const kazamaMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.1), kazamaMat);
    kazamaMesh.position.set(0, 1.15, 0.2);
    kazamaMesh.castShadow = true;
    kazamaGroup.add(kazamaMesh);
    currentSceneGroup.add(kazamaGroup);

    // 6. Majestic Sakura Tree with Drifting 3D Petals
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 3.8, 8), materials.wood);
    trunk.position.set(-8.5, 1.9, -10.5);
    trunk.castShadow = true;
    currentSceneGroup.add(trunk);

    const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(2.4, 1), materials.sakuraPink);
    foliage.position.set(-8.5, 4.4, -10.5);
    foliage.castShadow = true;
    currentSceneGroup.add(foliage);

    // Instanced Falling Petals
    const petalGeo = new THREE.PlaneGeometry(0.12, 0.08);
    fallingPetals = new THREE.InstancedMesh(petalGeo, materials.sakuraPink, petalCount);
    for (let i = 0; i < petalCount; i++) {
      petalData.push({
        x: -12 + Math.random() * 24,
        y: 0.5 + Math.random() * 6,
        z: -14 + Math.random() * 18,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        speed: 0.02 + Math.random() * 0.03
      });
    }
    currentSceneGroup.add(fallingPetals);

    // 7. Drink Vending Machine
    const vendMachine = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.4, 1.0), materials.shinRed);
    vendMachine.position.set(9.5, 1.3, -4);
    vendMachine.castShadow = true;
    currentSceneGroup.add(vendMachine);

    // 8. THE DIMENSIONAL RIFT (The Editor's Glitch in Kasukabe Sky)
    const riftCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.6, 0), materials.riftPurple);
    riftCore.position.set(0, 5.5, -9);
    currentSceneGroup.add(riftCore);

    playerGroup.position.set(0, 0, 0);
    shiroGroup.position.set(-1.0, 0, 0.5);
    camera.position.set(0, 4.2, 7.0);
  }

  // Initial Scene Load
  buildIndian2000sRoom();

  // Public Methods
  function switchScene(sceneName: GameScene) {
    currentActiveScene = sceneName;
    if (sceneName === 'room_2000s') {
      buildIndian2000sRoom();
    } else if (sceneName === 'nohara_living_room') {
      buildNoharaHouse();
    } else if (sceneName === 'kasukabe_street_park' || sceneName === 'memory_reconstruction') {
      buildKasukabeStreetAndPark();
    }
  }

  function openCloset() {
    closetIsOpen = true;
  }

  function setCameraTarget(target: THREE.Vector3, offset?: THREE.Vector3) {
    customCameraTarget = target.clone();
    customCameraOffset = offset ? offset.clone() : new THREE.Vector3(0, 2.5, 4.5);
  }

  function resetCamera() {
    customCameraTarget = null;
    customCameraOffset = null;
  }

  function update(delta: number, input: { x: number; z: number; isMoving: boolean; isDancing: boolean; isJumping: boolean }) {
    clockTime += delta;

    // Ceiling Fan Rotation
    if (ceilingFan) {
      ceilingFan.rotation.y += delta * 4.5;
    }

    // TV Screen Glow Flicker
    if (tvScreenMesh) {
      const flicker = 0.85 + Math.sin(clockTime * 14) * 0.15;
      (materials.tvScreenGlow as THREE.MeshBasicMaterial).color.setHSL(0.55, 0.8, 0.5 * flicker);
    }

    // Closet Door Slide Open Animation
    if (closetIsOpen && closetDoorLeft && closetDoorRight) {
      if (closetDoorLeft.position.x > -7.0) closetDoorLeft.position.x -= delta * 2.0;
      if (closetDoorRight.position.x < -2.1) closetDoorRight.position.x += delta * 2.0;
    }

    // Falling Sakura Petals Animation
    if (fallingPetals) {
      for (let i = 0; i < petalCount; i++) {
        const p = petalData[i];
        p.y -= p.speed;
        p.x += Math.sin(clockTime + i) * 0.015;
        p.rx += 0.02;
        p.ry += 0.03;
        if (p.y < 0.2) {
          p.y = 6.0;
          p.x = -12 + Math.random() * 24;
        }
        petalDummy.position.set(p.x, p.y, p.z);
        petalDummy.rotation.set(p.rx, p.ry, 0);
        petalDummy.updateMatrix();
        fallingPetals.setMatrixAt(i, petalDummy.matrix);
      }
      fallingPetals.instanceMatrix.needsUpdate = true;
    }

    // Authentic Shinchan Character Movement & Vector Animation
    const speed = 4.2;
    const isMoving = input.isMoving;
    const isDancing = input.isDancing;

    if (isMoving) {
      playerGroup.position.x += input.x * speed * delta;
      playerGroup.position.z += input.z * speed * delta;
    }

    // Dynamic Blinking Cycle
    const isBlinking = Math.floor(clockTime * 1.8) % 7 === 0;

    // Render Authentic Anime Vector Frame to Canvas Texture
    const animAction: 'idle' | 'walk' | 'run' | 'buri_buri' | 'pose' = isDancing
      ? 'buri_buri'
      : isMoving
      ? 'run'
      : 'idle';

    const facingDir: 'left' | 'right' | 'front' = input.x < -0.1 ? 'left' : 'right';

    renderAuthenticShinchan(shinCtx, 512, 512, {
      action: animAction,
      time: clockTime,
      facing: facingDir,
      isBlinking,
      emotion: isDancing ? 'happy' : 'neutral'
    });
    shinTexture.needsUpdate = true;

    // Keep character sprite billboard facing camera angle for crisp 3D presence
    shinMesh.quaternion.copy(camera.quaternion);

    // Update Shiro Animated Vector
    renderAuthenticShiro(shiroCtx, 512, 512, {
      action: isMoving ? 'run' : 'idle',
      time: clockTime,
      facing: 'right'
    });
    shiroTexture.needsUpdate = true;
    shiroMesh.quaternion.copy(camera.quaternion);

    // Shiro Pet Follow Behavior
    const targetShiroPos = new THREE.Vector3()
      .copy(playerGroup.position)
      .add(new THREE.Vector3(-0.9, 0, 0.7));
    shiroGroup.position.lerp(targetShiroPos, 0.08);

    // Update Misae in Nohara House if active
    if (misaeCtx && misaeTexture) {
      renderAuthenticMisae(misaeCtx, 512, 512, {
        action: 'idle',
        time: clockTime,
        facing: 'front',
        emotion: 'neutral'
      });
      misaeTexture.needsUpdate = true;
    }

    // Update Kazama in Kasukabe Park if active
    if (kazamaCtx && kazamaTexture) {
      renderAuthenticKazama(kazamaCtx, 512, 512, {
        action: 'idle',
        time: clockTime,
        facing: 'front',
        emotion: 'neutral'
      });
      kazamaTexture.needsUpdate = true;
    }

    // Smooth Camera Follow Controller
    if (customCameraTarget && customCameraOffset) {
      const targetCamPos = customCameraTarget.clone().add(customCameraOffset);
      camera.position.lerp(targetCamPos, 0.06);
      camera.lookAt(customCameraTarget);
    } else {
      const desiredCamPos = new THREE.Vector3()
        .copy(playerGroup.position)
        .add(new THREE.Vector3(0, 3.8, 6.2));
      camera.position.lerp(desiredCamPos, 0.06);
      camera.lookAt(playerGroup.position.x, playerGroup.position.y + 0.9, playerGroup.position.z);
    }

    renderer.render(scene, camera);
  }

  function getPlayerPosition(): THREE.Vector3 {
    return playerGroup.position.clone();
  }

  function cleanup() {
    renderer.dispose();
    if (container.contains(renderer.domElement)) {
      container.removeChild(renderer.domElement);
    }
  }

  return {
    scene,
    camera,
    renderer,
    switchScene,
    update,
    getPlayerPosition,
    setCameraTarget,
    resetCamera,
    openCloset,
    cleanup
  };
}
