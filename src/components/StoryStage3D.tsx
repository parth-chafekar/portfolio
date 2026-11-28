import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { StorySceneId } from '../data/portfolio';

interface StoryStage3DProps {
  activeChapter: StorySceneId;
  chapterLabel: string;
}

const CAMERA_PRESETS: Record<
  StorySceneId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  spark: { pos: [2.7, 2.0, 3.2], target: [0, 0.65, 0] },
  craft: { pos: [-2.8, 2.5, 3.3], target: [0, 0.75, 0] },
  production: { pos: [3.6, 2.6, 3.8], target: [0, 0.75, 0] },
  recognition: { pos: [0.4, 2.1, 3.5], target: [0, 0.9, 0] },
};

export function StoryStage3D({ activeChapter, chapterLabel }: StoryStage3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeChapterRef = useRef<StorySceneId>(activeChapter);
  activeChapterRef.current = activeChapter;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 440;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.spark.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Studio lighting
    const ambient = new THREE.AmbientLight(0xd8d2c7, 0.55);
    const key = new THREE.DirectionalLight(0xfff0dc, 2.3);
    key.position.set(4, 6, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);

    const rim = new THREE.DirectionalLight(0x8ba3b8, 0.95);
    rim.position.set(-4, 4, -4);

    const warmAccent = new THREE.PointLight(0xd99b5e, 2.0, 7, 1.8);
    warmAccent.position.set(0.6, 1.8, 0.8);

    scene.add(ambient, key, rim, warmAccent);

    // Subtle ground grid + turntable base
    const grid = new THREE.GridHelper(10, 20, 0x2a2a30, 0x1a1a1f);
    grid.position.y = -0.15;
    scene.add(grid);

    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1a1b1f,
      roughness: 0.78,
      metalness: 0.16,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.24, 0.18, 48), baseMat);
    base.position.y = -0.06;
    base.receiveShadow = true;
    scene.add(base);

    // Shared refined materials
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.45, metalness: 0.65 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc89b6e, roughness: 0.32, metalness: 0.85 });
    const timberMat = new THREE.MeshStandardMaterial({ color: 0x5c4330, roughness: 0.78, metalness: 0.05 });
    const plasterMat = new THREE.MeshStandardMaterial({ color: 0x363430, roughness: 0.9 });
    const clayMat = new THREE.MeshStandardMaterial({ color: 0x8b8880, roughness: 0.86, metalness: 0.04 });
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0xc89b6e,
      emissive: 0x9c6e3f,
      emissiveIntensity: 0.75,
      roughness: 0.25,
    });
    const wireMat = new THREE.LineBasicMaterial({ color: 0x4c82f7, transparent: true, opacity: 0.65 });

    // --- CHAPTER 1 GROUP: SPARK (Desk, Retro Monitor, Game Controller, Rubik's Cube) ---
    const sparkGroup = new THREE.Group();
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.2), timberMat);
    desk.position.set(0, 0.45, 0);
    desk.castShadow = true;
    desk.receiveShadow = true;
    sparkGroup.add(desk);

    const monitorBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.75, 0.35), darkMat);
    monitorBody.position.set(-0.2, 0.92, -0.25);
    monitorBody.castShadow = true;
    sparkGroup.add(monitorBody);

    const monitorScreen = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.56, 0.04), screenMat);
    monitorScreen.position.set(-0.2, 0.94, -0.06);
    sparkGroup.add(monitorScreen);

    // Stylized Game Controller
    const ctrlBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.3), darkMat);
    ctrlBody.position.set(-0.15, 0.57, 0.28);
    ctrlBody.rotation.y = 0.18;
    ctrlBody.castShadow = true;
    sparkGroup.add(ctrlBody);

    const stickL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 12), brassMat);
    stickL.position.set(-0.28, 0.65, 0.27);
    const stickR = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 12), brassMat);
    stickR.position.set(0.0, 0.65, 0.31);
    sparkGroup.add(stickL, stickR);

    // Rubik's Cube
    const rubiks = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), [
      new THREE.MeshStandardMaterial({ color: 0xb85c4a, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0xc89b6e, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0xdedad0, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0x4d6b5a, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0x4a607a, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0xa67c3d, roughness: 0.5 }),
    ]);
    rubiks.position.set(0.68, 0.64, 0.2);
    rubiks.rotation.y = 0.45;
    rubiks.castShadow = true;
    sparkGroup.add(rubiks);
    scene.add(sparkGroup);

    // --- CHAPTER 2 GROUP: CRAFT (Greybox + Wireframe Architecture + Pen Tablet) ---
    const craftGroup = new THREE.Group();
    const archBlock1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.35, 0.14), clayMat);
    archBlock1.position.set(0, 0.72, -0.85);
    const archBlock2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 1.6), clayMat);
    archBlock2.position.set(-0.85, 0.72, 0);
    const blockCrate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.58), clayMat);
    blockCrate.position.set(-0.35, 0.34, -0.32);

    [archBlock1, archBlock2, blockCrate].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      const wire = new THREE.LineSegments(new THREE.WireframeGeometry(m.geometry), wireMat);
      m.add(wire);
      craftGroup.add(m);
    });

    // Pen Display Tablet & Stylus
    const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.64), darkMat);
    tablet.position.set(0.45, 0.24, 0.35);
    tablet.rotation.set(0.28, -0.25, 0);
    const tabletScreen = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.02, 0.5), screenMat);
    tabletScreen.position.set(0, 0.035, 0);
    tablet.add(tabletScreen);
    const stylus = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.012, 0.45, 10), brassMat);
    stylus.position.set(0.55, 0.36, 0.42);
    stylus.rotation.set(0.2, 0.3, 1.15);
    craftGroup.add(tablet, stylus);
    scene.add(craftGroup);

    // --- CHAPTER 3 GROUP: PRODUCTION (Lit Room, Crates, Workbench, Lantern) ---
    const prodGroup = new THREE.Group();
    const wallA = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.65, 0.14), plasterMat);
    wallA.position.set(0, 0.88, -1.12);
    const wallB = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 2.24), plasterMat);
    wallB.position.set(-1.12, 0.88, 0);
    const beamCol = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.72, 0.2), timberMat);
    beamCol.position.set(-1.08, 0.91, -1.08);
    const beamTop = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.15, 0.18), timberMat);
    beamTop.position.set(0, 1.68, -1.08);

    const crateA = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), timberMat);
    crateA.position.set(-0.48, 0.4, -0.45);
    crateA.rotation.y = 0.15;
    const crateTrim = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.09, 0.74), darkMat);
    crateTrim.position.set(-0.48, 0.71, -0.45);
    crateTrim.rotation.y = 0.15;

    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 0.56), timberMat);
    bench.position.set(0.55, 0.72, -0.58);
    const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 8), brassMat);
    lanternBase.position.set(0.68, 0.78, -0.55);
    const lanternCore = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.18, 8), screenMat);
    lanternCore.position.set(0.68, 0.89, -0.55);
    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.09, 8), brassMat);
    lanternCap.position.set(0.68, 1.02, -0.55);

    [wallA, wallB, beamCol, beamTop, crateA, crateTrim, bench, lanternBase, lanternCore, lanternCap].forEach(
      (m) => {
        m.castShadow = true;
        m.receiveShadow = true;
        prodGroup.add(m);
      }
    );
    scene.add(prodGroup);

    // --- CHAPTER 4 GROUP: RECOGNITION (Pedestal, Trophy, Film Reel, Ship Silhouette) ---
    const recGroup = new THREE.Group();
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.76, 0.72, 32), darkMat);
    pedestal.position.set(0, 0.41, 0);
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;

    const trophyBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.12, 16), darkMat);
    trophyBase.position.set(0, 0.83, 0);
    const trophyStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.35, 16), brassMat);
    trophyStem.position.set(0, 1.05, 0);
    const trophyCup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.11, 0.34, 16), brassMat);
    trophyCup.position.set(0, 1.36, 0);

    // Stylized Film Reel beside pedestal
    const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.09, 24), brassMat);
    reel.rotation.x = Math.PI / 2;
    reel.position.set(-0.92, 0.37, 0.25);

    // Stylized Ship Bow Silhouette (MAAC 24 FPS nod)
    const hull = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.75, 4), timberMat);
    hull.rotation.set(Math.PI / 2, Math.PI / 4, 0);
    hull.position.set(0.95, 0.25, 0.22);

    [trophyBase, trophyStem, trophyCup, reel, hull].forEach((m) => {
      m.castShadow = true;
      recGroup.add(m);
    });
    recGroup.add(pedestal);
    scene.add(recGroup);

    // Subtle atmospheric dust motes
    const moteCount = 60;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 5;
      motePos[i * 3 + 1] = Math.random() * 2.8 + 0.1;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xc89b6e,
      size: 0.028,
      transparent: true,
      opacity: 0.45,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    const groups: Record<StorySceneId, THREE.Group> = {
      spark: sparkGroup,
      craft: craftGroup,
      production: prodGroup,
      recognition: recGroup,
    };

    // Initialize scales
    (Object.keys(groups) as StorySceneId[]).forEach((keyId) => {
      const active = keyId === activeChapterRef.current;
      groups[keyId].scale.setScalar(active ? 1 : 0.001);
      groups[keyId].visible = active;
    });

    const currentLookAt = new THREE.Vector3(...CAMERA_PRESETS.spark.target);
    const targetLookAt = new THREE.Vector3();
    const targetCamPos = new THREE.Vector3();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const currentId = activeChapterRef.current;
      const preset = CAMERA_PRESETS[currentId];

      // Subtle breathing orbit on camera
      targetCamPos.set(
        preset.pos[0] + Math.sin(t * 0.35) * 0.25,
        preset.pos[1] + Math.cos(t * 0.28) * 0.08,
        preset.pos[2] + Math.cos(t * 0.35) * 0.25
      );
      targetLookAt.set(...preset.target);

      camera.position.lerp(targetCamPos, 0.06);
      currentLookAt.lerp(targetLookAt, 0.06);
      camera.lookAt(currentLookAt);

      // Smoothly scale/switch chapter 3D dioramas
      (Object.keys(groups) as StorySceneId[]).forEach((keyId) => {
        const grp = groups[keyId];
        const isCurrent = keyId === currentId;
        const targetScale = isCurrent ? 1 : 0.001;
        const nextScale = THREE.MathUtils.lerp(grp.scale.x, targetScale, 0.12);
        grp.scale.setScalar(nextScale);
        grp.visible = nextScale > 0.02;
        if (isCurrent) {
          grp.rotation.y = Math.sin(t * 0.25) * 0.12;
        }
      });

      rubiks.rotation.y = 0.45 + Math.sin(t * 0.8) * 0.15;
      motes.rotation.y = t * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      renderer.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="viewport-frame" aria-label="Interactive 3D Story Stage">
      <div ref={mountRef} className="viewport-canvas" />
      <div className="viewport-hud-top">
        <span className="viewport-badge">3D STORY STAGE</span>
        <span className="viewport-badge" style={{ color: 'var(--accent)' }}>
          {chapterLabel}
        </span>
      </div>
      <div className="viewport-hud-bottom">
        <span className="viewport-hint">Scroll chapters to animate 3D scene</span>
        <span className="viewport-hint">Three.js Real-Time</span>
      </div>
    </div>
  );
}
