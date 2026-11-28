import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function Background3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x101214, 0.045);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 4.2, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 1. Procedural 3D Wireframe Terrain Mesh (Environment Topology)
    const terrainGeo = new THREE.PlaneGeometry(46, 46, 44, 44);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const h =
        Math.sin(x * 0.22) * Math.cos(z * 0.22) * 1.15 +
        Math.sin(x * 0.45 + z * 0.35) * 0.4;
      posAttr.setY(i, h - 2.6);
      baseY[i] = h - 2.6;
    }
    terrainGeo.computeVertexNormals();

    const terrainWireMat = new THREE.MeshBasicMaterial({
      color: 0x4c82f7,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainWireMat);
    scene.add(terrain);

    // 2. Floating Low-Poly Wireframe Primitives (Maya / Blender Geometry Nods)
    const primGroup = new THREE.Group();
    const primMat = new THREE.LineBasicMaterial({
      color: 0x6f8bb8,
      transparent: true,
      opacity: 0.16,
    });

    const geometries = [
      new THREE.IcosahedronGeometry(1.1, 0),
      new THREE.OctahedronGeometry(0.95, 0),
      new THREE.BoxGeometry(1.2, 1.2, 1.2),
      new THREE.TetrahedronGeometry(0.9, 0),
    ];

    const primConfigs: {
      geo: THREE.BufferGeometry;
      pos: [number, number, number];
      speed: number;
    }[] = [
      { geo: geometries[0], pos: [-8, 3.2, -6], speed: 0.18 },
      { geo: geometries[1], pos: [9, 2.4, -8], speed: -0.22 },
      { geo: geometries[2], pos: [-6.5, -0.4, 2], speed: 0.14 },
      { geo: geometries[3], pos: [7.5, 4.5, -3], speed: -0.16 },
    ];

    const primMeshes = primConfigs.map(({ geo, pos }) => {
      const wire = new THREE.LineSegments(new THREE.WireframeGeometry(geo), primMat);
      wire.position.set(...pos);
      primGroup.add(wire);
      return wire;
    });
    scene.add(primGroup);

    // 3. Subtle Spatial Vertex Points
    const ptCount = 140;
    const ptPos = new Float32Array(ptCount * 3);
    for (let i = 0; i < ptCount; i++) {
      ptPos[i * 3] = (Math.random() - 0.5) * 32;
      ptPos[i * 3 + 1] = Math.random() * 10 - 2;
      ptPos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 2;
    }
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPos, 3));
    const ptMat = new THREE.PointsMaterial({
      color: 0x939ba6,
      size: 0.055,
      transparent: true,
      opacity: 0.25,
    });
    const points = new THREE.Points(ptGeo, ptMat);
    scene.add(points);

    // Scroll & Mouse Parallax State
    let scrollProgress = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Gentle terrain vertex undulation
        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const z = posAttr.getZ(i);
          posAttr.setY(i, baseY[i] + Math.sin(t * 0.45 + x * 0.25 + z * 0.2) * 0.18);
        }
        posAttr.needsUpdate = true;

        primMeshes.forEach((mesh, idx) => {
          const speed = primConfigs[idx].speed;
          mesh.rotation.x = t * speed * 0.7;
          mesh.rotation.y = t * speed;
        });

        points.rotation.y = t * 0.015;
      }

      // Smooth camera glide driven by scroll + subtle pointer parallax
      const targetX = mouseX * 0.9;
      const targetY = 4.2 - scrollProgress * 2.2 - mouseY * 0.45;
      const targetZ = 14 - scrollProgress * 6.5;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
      camera.lookAt(0, 0.4 - scrollProgress * 1.2, -2);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      terrainGeo.dispose();
      terrainWireMat.dispose();
      geometries.forEach((g) => g.dispose());
      primMeshes.forEach((m) => m.geometry.dispose());
      primMat.dispose();
      ptGeo.dispose();
      ptMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="bg-3d-canvas" aria-hidden="true" />;
}
