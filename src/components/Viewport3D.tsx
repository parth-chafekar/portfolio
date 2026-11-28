import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ShadingMode } from '../data/portfolio';

interface Viewport3DProps {
  shadingMode: ShadingMode;
  onShadingModeChange: (mode: ShadingMode) => void;
}

interface MeshEntry {
  mesh: THREE.Mesh;
  litMaterial: THREE.Material | THREE.Material[];
}

export function Viewport3D({ shadingMode, onShadingModeChange }: Viewport3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const meshEntriesRef = useRef<MeshEntry[]>([]);
  const wireOverlayRef = useRef<THREE.LineSegments[]>([]);
  const clayMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const wireBaseMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const lightsRef = useRef<{
    ambient: THREE.AmbientLight;
    key: THREE.DirectionalLight;
    rim: THREE.DirectionalLight;
    lantern: THREE.PointLight;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(4.6, 3.3, 4.9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.set(0, 0.65, 0);

    // Studio 3-point lighting + practical lantern
    const ambient = new THREE.AmbientLight(0xd8d2c7, 0.45);
    const key = new THREE.DirectionalLight(0xfff1de, 2.2);
    key.position.set(5, 7, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    key.shadow.bias = -0.002;
    key.shadow.normalBias = 0.025;

    const rim = new THREE.DirectionalLight(0x8aa4b8, 0.9);
    rim.position.set(-5, 4, -4);

    const lanternLight = new THREE.PointLight(0xe09f5a, 2.8, 6, 1.8);
    lanternLight.position.set(0.95, 1.38, -0.75);

    scene.add(ambient, key, rim, lanternLight);
    lightsRef.current = { ambient, key, rim, lantern: lanternLight };

    // Shared greybox & wireframe materials
    const clayMat = new THREE.MeshStandardMaterial({
      color: 0x8e8b84,
      roughness: 0.85,
      metalness: 0.05,
    });
    const wireBaseMat = new THREE.MeshBasicMaterial({
      color: 0x111114,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const wireLineMat = new THREE.LineBasicMaterial({
      color: 0x4c82f7,
      transparent: true,
      opacity: 0.72,
    });

    clayMatRef.current = clayMat;
    wireBaseMatRef.current = wireBaseMat;

    // Diorama root group
    const diorama = new THREE.Group();
    scene.add(diorama);

    // Subtle studio floor grid under plinth
    const grid = new THREE.GridHelper(10, 20, 0x2a2a30, 0x1b1b20);
    grid.position.y = -0.18;
    scene.add(grid);

    const entries: MeshEntry[] = [];
    const wireOverlays: THREE.LineSegments[] = [];

    const registerMesh = (
      geometry: THREE.BufferGeometry,
      material: THREE.Material | THREE.Material[],
      position: [number, number, number],
      rotation: [number, number, number] = [0, 0, 0],
      castShadow = true,
      receiveShadow = true
    ) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...position);
      mesh.rotation.set(...rotation);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      diorama.add(mesh);
      entries.push({ mesh, litMaterial: material });

      const edges = new THREE.WireframeGeometry(geometry);
      const line = new THREE.LineSegments(edges, wireLineMat);
      line.visible = false;
      mesh.add(line);
      wireOverlays.push(line);
      return mesh;
    };

    // Materials (restrained architectural palette)
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1c1d21,
      roughness: 0.75,
      metalness: 0.15,
    });
    const stoneFloorMat = new THREE.MeshStandardMaterial({
      color: 0x2c2b29,
      roughness: 0.88,
      metalness: 0.05,
    });
    const plasterWallMat = new THREE.MeshStandardMaterial({
      color: 0x383632,
      roughness: 0.92,
      metalness: 0.02,
    });
    const timberMat = new THREE.MeshStandardMaterial({
      color: 0x5c4330,
      roughness: 0.78,
      metalness: 0.04,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x25272b,
      roughness: 0.42,
      metalness: 0.78,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc89b6e,
      roughness: 0.32,
      metalness: 0.85,
    });
    const lanternGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffd29d,
      emissive: 0xd98a3c,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });

    // 1. Turntable Plinth
    registerMesh(
      new THREE.CylinderGeometry(2.35, 2.48, 0.22, 48),
      plinthMat,
      [0, -0.07, 0],
      [0, 0, 0],
      false,
      true
    );

    // 2. Modular Stone Floor Tiles (3x3 inset)
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        registerMesh(
          new THREE.BoxGeometry(0.96, 0.08, 0.96),
          stoneFloorMat,
          [x * 1.0, 0.08, z * 1.0],
          [0, 0, 0],
          false,
          true
        );
      }
    }

    // 3. Corner Architectural Walls (Environment Diorama — non-overlapping joints)
    registerMesh(new THREE.BoxGeometry(2.68, 1.92, 0.14), plasterWallMat, [0.06, 1.08, -1.42]);
    registerMesh(new THREE.BoxGeometry(0.14, 1.92, 2.68), plasterWallMat, [-1.42, 1.08, 0.06]);

    // Timber beams & corner column (offset cleanly so no coplanar Z-fighting)
    registerMesh(new THREE.BoxGeometry(0.24, 2.04, 0.24), timberMat, [-1.42, 1.12, -1.42]);
    registerMesh(new THREE.BoxGeometry(0.22, 2.0, 0.22), timberMat, [1.42, 1.1, -1.42]);
    registerMesh(new THREE.BoxGeometry(2.62, 0.16, 0.2), timberMat, [0.0, 2.06, -1.42]);
    registerMesh(new THREE.BoxGeometry(0.2, 0.16, 2.68), timberMat, [-1.42, 2.06, 0.04]);

    // 4. Game-Ready Crate Prop (with non-coplanar stepped trim bands)
    registerMesh(new THREE.BoxGeometry(0.84, 0.84, 0.84), timberMat, [-0.62, 0.54, -0.58], [0, 0.18, 0]);
    registerMesh(new THREE.BoxGeometry(0.88, 0.08, 0.88), darkMetalMat, [-0.62, 0.88, -0.58], [0, 0.18, 0]);
    registerMesh(new THREE.BoxGeometry(0.88, 0.08, 0.88), darkMetalMat, [-0.62, 0.2, -0.58], [0, 0.18, 0]);

    // Secondary smaller crate
    registerMesh(new THREE.BoxGeometry(0.54, 0.54, 0.54), timberMat, [-0.72, 0.39, 0.34], [0, -0.28, 0]);
    registerMesh(new THREE.BoxGeometry(0.58, 0.06, 0.58), darkMetalMat, [-0.72, 0.59, 0.34], [0, -0.28, 0]);

    // 5. Workbench / Pedestal & Studio Lantern
    registerMesh(new THREE.BoxGeometry(1.1, 0.08, 0.66), timberMat, [0.72, 0.88, -0.78]);
    registerMesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), darkMetalMat, [0.26, 0.49, -1.02]);
    registerMesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), darkMetalMat, [1.18, 0.49, -1.02]);
    registerMesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), darkMetalMat, [0.26, 0.49, -0.54]);
    registerMesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), darkMetalMat, [1.18, 0.49, -0.54]);

    // Brass Lantern on Workbench
    registerMesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 8), brassMat, [0.95, 0.94, -0.75]);
    registerMesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 8), lanternGlowMat, [0.95, 1.07, -0.75], [0, 0, 0], false);
    registerMesh(new THREE.ConeGeometry(0.14, 0.1, 8), brassMat, [0.95, 1.22, -0.75]);

    // 6. Subtle Rubik's Cube Prop on Workbench (muted matte faces)
    const rubiksFaces = [
      new THREE.MeshStandardMaterial({ color: 0xb85c4a, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0xc89b6e, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0xdedad0, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0x4d6b5a, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0x4a607a, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0xa67c3d, roughness: 0.55 }),
    ];
    const rubiks = registerMesh(
      new THREE.BoxGeometry(0.24, 0.24, 0.24, 3, 3, 3),
      rubiksFaces,
      [0.48, 1.04, -0.72],
      [0, 0.48, 0]
    );

    meshEntriesRef.current = entries;
    wireOverlayRef.current = wireOverlays;

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop
    let animId = 0;
    let isInteracting = false;
    const onStart = () => {
      isInteracting = true;
    };
    const onEnd = () => {
      isInteracting = false;
    };
    controls.addEventListener('start', onStart);
    controls.addEventListener('end', onEnd);

    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!isInteracting) {
        diorama.rotation.y += 0.0022;
      }
      rubiks.rotation.y = 0.48 + Math.sin(elapsed * 0.6) * 0.08;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onStart);
      controls.removeEventListener('end', onEnd);
      controls.dispose();

      entries.forEach(({ mesh, litMaterial }) => {
        mesh.geometry.dispose();
        if (Array.isArray(litMaterial)) {
          litMaterial.forEach((m) => m.dispose());
        } else {
          litMaterial.dispose();
        }
      });
      wireOverlays.forEach((w) => w.geometry.dispose());
      clayMat.dispose();
      wireBaseMat.dispose();
      wireLineMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Apply shading mode updates live without rebuilding the scene
  useEffect(() => {
    const entries = meshEntriesRef.current;
    const overlays = wireOverlayRef.current;
    const clayMat = clayMatRef.current;
    const wireBaseMat = wireBaseMatRef.current;
    const lights = lightsRef.current;

    if (!clayMat || !wireBaseMat || !lights) return;

    entries.forEach(({ mesh, litMaterial }, idx) => {
      const overlay = overlays[idx];
      if (shadingMode === 'lit') {
        mesh.material = litMaterial;
        if (overlay) overlay.visible = false;
      } else if (shadingMode === 'greybox') {
        mesh.material = clayMat;
        if (overlay) overlay.visible = false;
      } else {
        mesh.material = wireBaseMat;
        if (overlay) overlay.visible = true;
      }
    });

    lights.lantern.intensity = shadingMode === 'lit' ? 2.8 : 0;
    lights.ambient.intensity = shadingMode === 'greybox' ? 0.75 : 0.45;
  }, [shadingMode]);

  const modes: { id: ShadingMode; label: string }[] = [
    { id: 'lit', label: 'Lit' },
    { id: 'greybox', label: 'Greybox' },
    { id: 'wireframe', label: 'Wireframe' },
  ];

  return (
    <div className="viewport-frame" aria-label="Interactive 3D Environment Viewport">
      <div ref={mountRef} className="viewport-canvas" />

      <div className="viewport-hud-top">
        <span className="viewport-badge">UE5 / MAYA VIEWPORT — DIORAMA STUDY</span>
        <div className="shading-switcher" role="group" aria-label="Shading Mode">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`shading-btn ${shadingMode === m.id ? 'active' : ''}`}
              onClick={() => onShadingModeChange(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="viewport-hud-bottom">
        <span className="viewport-hint">Drag to orbit · Scroll to zoom</span>
        <span className="viewport-hint">Mode: {shadingMode.toUpperCase()}</span>
      </div>
    </div>
  );
}
