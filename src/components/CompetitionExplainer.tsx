import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowUpRight, Film, Image as ImageIcon, Timer } from 'lucide-react';
import { AWARDS, type CompetitionSceneId } from '../data/portfolio';

export function CompetitionExplainer() {
  const [activeId, setActiveId] = useState<CompetitionSceneId>('magic_cgi');
  const [isPaused, setIsPaused] = useState(false);
  const activeIdRef = useRef<CompetitionSceneId>(activeId);
  activeIdRef.current = activeId;

  const mountRef = useRef<HTMLDivElement | null>(null);

  // Gentle auto-cycle when user isn't hovering/interacting
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = AWARDS.findIndex((a) => a.id === prev);
        return AWARDS[(idx + 1) % AWARDS.length].id;
      });
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(2.8, 2.2, 3.6);
    camera.lookAt(0, 0.72, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xd8e0ec, 0.65);
    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(4, 6, 4);
    key.castShadow = true;
    const rim = new THREE.DirectionalLight(0x4c82f7, 1.15);
    rim.position.set(-4, 3, -3);
    scene.add(ambient, key, rim);

    // Turntable base
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.7, metalness: 0.2 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.88, 0.16, 40), baseMat);
    base.position.y = -0.08;
    base.receiveShadow = true;
    scene.add(base);

    const grid = new THREE.GridHelper(8, 16, 0x2a313c, 0x1a1e24);
    grid.position.y = -0.16;
    scene.add(grid);

    // Shared toy & prop materials
    const toyBodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e6ec, roughness: 0.35, metalness: 0.1 });
    const toyJointMat = new THREE.MeshStandardMaterial({ color: 0x2b313a, roughness: 0.5, metalness: 0.4 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x4c82f7, roughness: 0.3, metalness: 0.5 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.28, metalness: 0.85 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.75 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x20242b, roughness: 0.45, metalness: 0.6 });
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x4c82f7,
      emissive: 0x2b56b8,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });

    // --- ARTICULATED 3D TOY FIGURE ---
    const toyRoot = new THREE.Group();
    toyRoot.position.set(-0.35, 0, 0.15);
    scene.add(toyRoot);

    // Legs
    const legGeo = new THREE.CapsuleGeometry(0.07, 0.26, 6, 12);
    const legL = new THREE.Mesh(legGeo, toyJointMat);
    legL.position.set(-0.1, 0.22, 0);
    const legR = new THREE.Mesh(legGeo, toyJointMat);
    legR.position.set(0.1, 0.22, 0);

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.22), toyBodyMat);
    torso.position.set(0, 0.62, 0);
    torso.castShadow = true;

    const chestBadge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.04), accentMat);
    chestBadge.position.set(0, 0.66, 0.11);

    // Head + Visor
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.0, 0);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.28, 0.28), toyBodyMat);
    head.castShadow = true;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.05), darkMat);
    visor.position.set(0, 0.02, 0.13);
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.02), screenMat);
    eyeL.position.set(-0.06, 0.02, 0.155);
    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.02), screenMat);
    eyeR.position.set(0.06, 0.02, 0.155);
    headGroup.add(head, visor, eyeL, eyeR);

    // Articulated Arms (pivoted at shoulders)
    const armGeo = new THREE.CapsuleGeometry(0.055, 0.28, 6, 12);
    const armLPivot = new THREE.Group();
    armLPivot.position.set(-0.24, 0.78, 0);
    const armL = new THREE.Mesh(armGeo, toyBodyMat);
    armL.position.set(0, -0.14, 0);
    armLPivot.add(armL);

    const armRPivot = new THREE.Group();
    armRPivot.position.set(0.24, 0.78, 0);
    const armR = new THREE.Mesh(armGeo, toyBodyMat);
    armR.position.set(0, -0.14, 0);
    armRPivot.add(armR);

    toyRoot.add(legL, legR, torso, chestBadge, headGroup, armLPivot, armRPivot);

    // --- SCENE 1 PROPS: MAGIC OF CGI (Camera in hand + Floating CGI Cube + Gold Trophy) ---
    const magicProps = new THREE.Group();
    const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.34), darkMat);
    camBody.position.set(-0.35, 0.85, 0.56);
    const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.16, 16), accentMat);
    camLens.rotation.x = Math.PI / 2;
    camLens.position.set(-0.35, 0.85, 0.78);

    const cgiCube = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), accentMat);
    cgiCube.position.set(0.55, 0.85, -0.2);
    const cgiWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.OctahedronGeometry(0.32, 0)),
      new THREE.LineBasicMaterial({ color: 0xedf0f4, transparent: true, opacity: 0.5 })
    );
    cgiCube.add(cgiWire);

    const trophyPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.35, 20), darkMat);
    trophyPedestal.position.set(0.6, 0.18, 0.35);
    const trophyCup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.07, 0.25, 16), goldMat);
    trophyCup.position.set(0.6, 0.48, 0.35);
    magicProps.add(camBody, camLens, cgiCube, trophyPedestal, trophyCup);
    scene.add(magicProps);

    // --- SCENE 2 PROPS: MAAC 24 FPS (Ship Deck, Mast, Sail & Helm Wheel) ---
    const shipProps = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.14, 1.2), woodMat);
    deck.position.set(0.1, 0.07, 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.75, 12), woodMat);
    mast.position.set(0.65, 0.9, -0.25);
    const sail = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.85, 0.04), toyBodyMat);
    sail.position.set(0.65, 1.15, -0.2);
    sail.rotation.y = -0.25;
    const helm = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 20), goldMat);
    helm.position.set(-0.35, 0.78, 0.48);
    shipProps.add(deck, mast, sail, helm);
    scene.add(shipProps);

    // --- SCENE 3 PROPS: MAAC MCL (Clapperboard on hinge & elevated 30s Ring) ---
    const mclProps = new THREE.Group();
    const clapBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.06), darkMat);
    clapBase.position.set(0.48, 0.36, 0.25);
    const clapHinge = new THREE.Group();
    clapHinge.position.set(0.25, 0.54, 0.25);
    const clapArm = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.06), accentMat);
    clapArm.position.set(0.23, 0.035, 0);
    clapHinge.add(clapArm);

    const ring30 = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 10, 32), accentMat);
    ring30.position.set(0.48, 1.24, -0.35);
    mclProps.add(clapBase, clapHinge, ring30);
    scene.add(mclProps);

    // --- SCENE 4 PROPS: MAAC 100 HOURS (Esports Desk, Monitor & 100h Clock Ring) ---
    const esportsProps = new THREE.Group();
    const eDesk = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.6), darkMat);
    eDesk.position.set(0.45, 0.48, -0.15);
    const eMon = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.44, 0.05), screenMat);
    eMon.position.set(0.45, 0.78, -0.32);
    const clockRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.03, 10, 28), goldMat);
    clockRing.position.set(0.75, 1.18, 0.25);
    esportsProps.add(eDesk, eMon, clockRing);
    scene.add(esportsProps);

    const propGroups: Record<CompetitionSceneId, THREE.Group> = {
      magic_cgi: magicProps,
      maac_24fps: shipProps,
      maac_mcl: mclProps,
      maac_100h: esportsProps,
    };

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
      const mode = activeIdRef.current;

      // Toggle visible prop stage smoothly
      (Object.keys(propGroups) as CompetitionSceneId[]).forEach((k) => {
        const g = propGroups[k];
        const target = k === mode ? 1 : 0.001;
        const next = THREE.MathUtils.lerp(g.scale.x, target, 0.14);
        g.scale.setScalar(next);
        g.visible = next > 0.02;
      });

      // Animate Toy Figure performing each competition!
      if (mode === 'magic_cgi') {
        toyRoot.position.y = Math.sin(t * 2.4) * 0.03;
        toyRoot.rotation.y = 0.25 + Math.sin(t * 0.8) * 0.15;
        armLPivot.rotation.x = -1.15 + Math.sin(t * 2) * 0.08;
        armRPivot.rotation.x = -1.15 + Math.sin(t * 2) * 0.08;
        headGroup.rotation.y = Math.sin(t * 1.4) * 0.18;
        cgiCube.rotation.y = t * 1.1;
        cgiCube.rotation.x = t * 0.6;
      } else if (mode === 'maac_24fps') {
        toyRoot.position.y = 0.14 + Math.sin(t * 2) * 0.02;
        toyRoot.rotation.y = Math.sin(t * 0.6) * 0.1;
        armLPivot.rotation.x = -0.9 + Math.sin(t * 3) * 0.25;
        armRPivot.rotation.x = -0.9 - Math.sin(t * 3) * 0.25;
        helm.rotation.z = t * 1.2;
        headGroup.rotation.y = Math.sin(t * 0.9) * 0.2;
      } else if (mode === 'maac_mcl') {
        toyRoot.position.y = Math.abs(Math.sin(t * 3.2)) * 0.06;
        toyRoot.rotation.y = 0.45;
        armLPivot.rotation.x = -0.6;
        armRPivot.rotation.x = -1.35 + Math.sin(t * 5) * 0.4;
        clapHinge.rotation.z = Math.abs(Math.sin(t * 3)) * 0.35;
        ring30.rotation.y = t * 1.4;
      } else {
        // maac_100h: fast sprint typing & celebrating
        toyRoot.position.y = Math.abs(Math.sin(t * 4.5)) * 0.04;
        toyRoot.rotation.y = 0.7;
        armLPivot.rotation.x = -1.0 + Math.sin(t * 10) * 0.22;
        armRPivot.rotation.x = -1.0 - Math.sin(t * 10) * 0.22;
        clockRing.rotation.z = -t * 1.8;
        headGroup.rotation.y = Math.sin(t * 2.5) * 0.12;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentAward = AWARDS.find((a) => a.id === activeId) ?? AWARDS[0];

  return (
    <section
      id="awards"
      className="section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">03 · Competitions in 3D</span>
          <h2 className="section-title">What I built &amp; performed under deadlines.</h2>
          <p className="section-subtitle">
            Hover or tap any competition below to watch the 3D toy artist perform what I
            did—from 1-week VFX shoots to national 3D ship environments and 100-hour sprints.
          </p>
        </div>

        <div className="competition-layout">
          <div className="competition-stage-col">
            <div className="viewport-frame" style={{ minHeight: 340 }}>
              <div ref={mountRef} className="viewport-canvas" />
              <div className="viewport-hud-top">
                <span className="viewport-badge">TOY EXPLAINER STAGE</span>
                <span className="viewport-badge" style={{ color: 'var(--accent)' }}>
                  {currentAward.badge}
                </span>
              </div>
              <div className="viewport-hud-bottom">
                <span className="viewport-hint">{currentAward.actionLabel}</span>
              </div>
            </div>

            <div className="competition-media-card">
              {currentAward.mediaImage ? (
                <a
                  href={currentAward.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="competition-render-preview"
                >
                  <img
                    src={currentAward.mediaImage}
                    alt={currentAward.mediaTitle}
                    className="competition-render-img"
                  />
                  <div className="competition-render-overlay">
                    <span className="eyebrow">
                      <ImageIcon size={13} /> {currentAward.mediaTitle}
                    </span>
                    <span className="project-link" style={{ marginTop: 0 }}>
                      Open on ArtStation <ArrowUpRight size={14} />
                    </span>
                  </div>
                </a>
              ) : currentAward.mediaType === 'video' && currentAward.link ? (
                <a
                  href={currentAward.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="competition-video-preview"
                >
                  <div>
                    <span className="eyebrow">
                      <Film size={13} /> Competition Video / VFX Reel
                    </span>
                    <div className="competition-media-title">{currentAward.mediaTitle}</div>
                  </div>
                  <span className="btn btn-outline" style={{ flexShrink: 0 }}>
                    Watch Reel <ArrowUpRight size={15} />
                  </span>
                </a>
              ) : (
                <div className="competition-video-preview">
                  <div>
                    <span className="eyebrow">
                      <Timer size={13} /> 100-Hour Production Sprint
                    </span>
                    <div className="competition-media-title">{currentAward.mediaTitle}</div>
                  </div>
                  <span className="award-badge">Delivered On Time</span>
                </div>
              )}
            </div>
          </div>

          <div className="competition-cards">
            {AWARDS.map((award) => {
              const isActive = award.id === activeId;
              return (
                <article
                  key={award.id}
                  className={`competition-card ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveId(award.id)}
                  onClick={() => setActiveId(award.id)}
                >
                  <div className="award-header">
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>
                      {award.title}
                    </h3>
                    <span className="award-badge">{award.badge}</span>
                  </div>
                  <p style={{ margin: '8px 0 6px', color: 'var(--text)', fontSize: '0.88rem' }}>
                    {award.whatParthDid}
                  </p>
                  {award.link && (
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      View Work <ArrowUpRight size={14} />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
