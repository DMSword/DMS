import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface SwordverseSceneProps {
  className?: string;
  intensity?: 'hero' | 'subtle';
  interactive?: boolean;
  ambientOnly?: boolean;
}

const _targetRot = new THREE.Vector2();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function buildEnergySword(): THREE.Group {
  const sword = new THREE.Group();

  // Blade primary beveled geometry
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, -1.6);
  bladeShape.lineTo(0.24, -1.4);
  bladeShape.lineTo(0.18, 2.55);
  bladeShape.lineTo(0, 3.25);
  bladeShape.lineTo(-0.18, 2.55);
  bladeShape.lineTo(-0.24, -1.4);
  bladeShape.closePath();

  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  bladeGeo.center();
  bladeGeo.translate(0, 0.95, 0);

  const bladeMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b8bff,
    emissive: 0x1266f1,
    emissiveIntensity: 0.72,
    metalness: 0.55,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const blade = new THREE.Mesh(bladeGeo, bladeMat);
  sword.add(blade);

  // Inner luminous core ridge
  const coreGeo = new THREE.BoxGeometry(0.055, 4.15, 0.155);
  coreGeo.translate(0, 0.88, 0);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xdbeeff,
    emissive: 0x8dbbff,
    emissiveIntensity: 1.35,
    metalness: 0.1,
    roughness: 0.2,
  });
  sword.add(new THREE.Mesh(coreGeo, coreMat));

  // Brushed gold crossguard (swept wings)
  const guardShape = new THREE.Shape();
  guardShape.moveTo(-1.12, 0.18);
  guardShape.quadraticCurveTo(-0.55, -0.1, 0, -0.18);
  guardShape.quadraticCurveTo(0.55, -0.1, 1.12, 0.18);
  guardShape.lineTo(0.95, -0.22);
  guardShape.quadraticCurveTo(0.45, -0.42, 0, -0.46);
  guardShape.quadraticCurveTo(-0.45, -0.42, -0.95, -0.22);
  guardShape.closePath();

  const guardGeo = new THREE.ExtrudeGeometry(guardShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  guardGeo.center();
  guardGeo.translate(0, -1.32, 0);

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe5a719,
    metalness: 0.92,
    roughness: 0.22,
  });
  sword.add(new THREE.Mesh(guardGeo, goldMat));

  // Crossguard center medallion gem
  const gemGeo = new THREE.OctahedronGeometry(0.16, 1);
  gemGeo.scale(1, 1.15, 0.65);
  const gemMat = new THREE.MeshPhysicalMaterial({
    color: 0x1266f1,
    emissive: 0x1266f1,
    emissiveIntensity: 0.9,
    metalness: 0.2,
    roughness: 0.08,
    clearcoat: 1.0,
  });
  const centerGem = new THREE.Mesh(gemGeo, gemMat);
  centerGem.position.set(0, -1.35, 0.15);
  sword.add(centerGem);
  const centerGemBack = centerGem.clone();
  centerGemBack.position.z = -0.15;
  sword.add(centerGemBack);

  // Dark leather-textured grip cylinder
  const gripGeo = new THREE.CylinderGeometry(0.13, 0.15, 1.28, 16);
  gripGeo.translate(0, -2.1, 0);
  const gripMat = new THREE.MeshStandardMaterial({
    color: 0x0a1c3f,
    metalness: 0.25,
    roughness: 0.72,
  });
  sword.add(new THREE.Mesh(gripGeo, gripMat));

  // Gold grip collars
  const collarGeo = new THREE.TorusGeometry(0.155, 0.03, 12, 24);
  for (const y of [-1.72, -2.1, -2.48]) {
    const collar = new THREE.Mesh(collarGeo, goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = y;
    sword.add(collar);
  }

  // Pommel cap + sapphire gem
  const pommelGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.01, -0.26),
      new THREE.Vector2(0.18, -0.18),
      new THREE.Vector2(0.24, 0),
      new THREE.Vector2(0.16, 0.16),
      new THREE.Vector2(0.05, 0.2),
    ],
    20
  );
  const pommel = new THREE.Mesh(pommelGeo, goldMat);
  pommel.position.y = -2.86;
  sword.add(pommel);

  const pommelGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), gemMat);
  pommelGem.position.y = -3.14;
  sword.add(pommelGem);

  return sword;
}

export function SwordverseScene({
  className = '',
  intensity = 'hero',
  interactive = true,
  ambientOnly = false,
}: SwordverseSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareGl();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, intensity === 'hero' ? 9.4 : 11.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // Balanced warm/cool studio rig
    const hemi = new THREE.HemisphereLight(0x8dbbff, 0x07152e, 1.1);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe1a6, 2.2);
    keyLight.position.set(5.5, 6.5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x1266f1, 3.0);
    rimLight.position.set(-5.5, 2.5, -4);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x1266f1, 14, 18, 2);
    accentPoint.position.set(0, 1.2, 2.5);
    scene.add(accentPoint);

    // Hero Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const sword = buildEnergySword();
    sword.scale.setScalar(intensity === 'hero' ? 0.92 : 0.72);
    sword.rotation.set(0.08, -0.35, -0.22);
    sword.visible = !ambientOnly;
    worldGroup.add(sword);

    // Orbiting precision rings
    const ringBlueMat = new THREE.MeshStandardMaterial({
      color: 0x32a9ff,
      emissive: 0x1266f1,
      emissiveIntensity: ambientOnly ? 0.65 : 0.45,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: ambientOnly ? 0.48 : 0.72,
    });
    const ringGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd9a52a,
      metalness: 0.94,
      roughness: 0.18,
      transparent: ambientOnly,
      opacity: ambientOnly ? 0.52 : 1,
    });

    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.025, 16, 120), ringGoldMat);
    ringOuter.rotation.set(Math.PI * 0.42, 0.22, 0.15);
    worldGroup.add(ringOuter);

    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.03, 16, 100), ringBlueMat);
    ringInner.rotation.set(-Math.PI * 0.36, 0.45, -0.2);
    worldGroup.add(ringInner);

    // Circuit orbit nodes (InstancedMesh)
    const nodeCount = 28;
    const nodeGeo = new THREE.OctahedronGeometry(0.075, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xe5a719,
      emissive: 0x1266f1,
      emissiveIntensity: 0.4,
      metalness: 0.85,
      roughness: 0.25,
    });
    const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const a = (i / nodeCount) * Math.PI * 2;
      const r = i % 2 === 0 ? 3.25 : 2.55;
      dummy.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.12, Math.sin(a) * r);
      const s = 0.75 + (i % 3) * 0.28;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
    }
    nodes.computeBoundingSphere();
    ringOuter.add(nodes);

    // Subtle deep-space particle field
    const particleCount = intensity === 'hero' ? 240 : 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8dbbff,
      size: 0.055,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      _targetRot.set(ny * 0.18, nx * 0.35);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 640;
      const nh = container.clientHeight || 520;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderFrame = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        sword.position.y = Math.sin(t * 1.1) * 0.16;
        sword.rotation.y = THREE.MathUtils.damp(
          sword.rotation.y,
          -0.35 + _targetRot.y + Math.sin(t * 0.45) * 0.12,
          3.2,
          dt
        );
        sword.rotation.x = THREE.MathUtils.damp(sword.rotation.x, 0.08 + _targetRot.x, 3.2, dt);

        ringOuter.rotation.z += dt * 0.18;
        ringInner.rotation.z -= dt * 0.28;
        particles.rotation.y += dt * 0.03;
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      ro.disconnect();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) {
          mat.forEach((m) => m.dispose());
        } else if (mat) {
          mat.dispose();
        }
      });
      if (scene.environment) scene.environment.dispose();
      renderer.dispose();
    };
  }, [intensity, interactive, ambientOnly]);

  if (webglFailed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <div className="h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(18,102,241,0.45)_0%,rgba(229,167,25,0.18)_45%,transparent_72%)] blur-2xl" />
      </div>
    );
  }

  return <div ref={mountRef} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
