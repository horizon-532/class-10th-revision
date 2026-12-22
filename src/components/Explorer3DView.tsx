import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { SubjectId } from '../types/lab';
import {
  buildProcedural3DModel,
  MODELS_3D_CATALOG,
  type Model3DId,
  type PartInfo,
} from './explorer3d/modelBuilders';

interface Explorer3DViewProps {
  onBack: () => void;
  onModelExplored: (modelId: string, modelName: string, subject: SubjectId) => void;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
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

export function Explorer3DView({ onBack, onModelExplored }: Explorer3DViewProps) {
  const [subject, setSubject] = useState<SubjectId>('biology');
  const [modelId, setModelId] = useState<Model3DId>('heart');
  const [selectedPart, setSelectedPart] = useState<PartInfo | null>(null);
  const [dockOpen, setDockOpen] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);
  const modelMeta = MODELS_3D_CATALOG.find((m) => m.id === modelId) ?? MODELS_3D_CATALOG[0];
  const modelsForSubject = MODELS_3D_CATALOG.filter((m) => m.subject === subject);

  useEffect(() => {
    onModelExplored(modelMeta.id, modelMeta.name, modelMeta.subject);
  }, [modelMeta.id, modelMeta.name, modelMeta.subject, onModelExplored]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      const isSoftwareGl = detectSoftwareGl();
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setClearColor(0xf2f7ff, 1);

      const width = container.clientWidth || 720;
      const height = container.clientHeight || 430;
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xf2f7ff);
      scene.fog = new THREE.Fog(0xf2f7ff, 10, 22);

      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      pmrem.dispose();

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 1.35, 5.4);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.06;
      controls.minDistance = 2.4;
      controls.maxDistance = 10;
      controls.target.set(0, 0, 0);

      // Warm/cool 3-point studio lighting
      const hemi = new THREE.HemisphereLight(0xe0f2fe, 0xcbd5e1, 0.9);
      const key = new THREE.DirectionalLight(0xfff7ed, 1.6);
      key.position.set(4.5, 6.5, 5);
      key.castShadow = !isSoftwareGl;
      const rim = new THREE.DirectionalLight(0x93c5fd, 0.9);
      rim.position.set(-4.5, 3, -5);
      scene.add(hemi, key, rim);

      // Soft contact floor disc
      const floorGeo = new THREE.CircleGeometry(3.2, 48);
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0xe2eeff,
        roughness: 0.92,
        metalness: 0.0,
        transparent: true,
        opacity: 0.55,
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.75;
      scene.add(floor);

      // Build selected composite 3D model
      const built = buildProcedural3DModel(modelId, isSoftwareGl);
      scene.add(built.group);

      resetCameraRef.current = () => {
        camera.position.set(0, 1.35, 5.4);
        controls.target.set(0, 0, 0);
        controls.update();
      };

      // Raycasting click-to-inspect
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let downPos = { x: 0, y: 0 };

      const onPointerDown = (e: PointerEvent) => {
        downPos = { x: e.clientX, y: e.clientY };
      };

      const onPointerUp = (e: PointerEvent) => {
        if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(built.group.children, true);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.partId as string | undefined;
          const found = modelMeta.parts.find((p) => p.id === hitId);
          if (found) setSelectedPart(found);
        }
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || 720;
        const h = container.clientHeight || 430;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      let frameId = 0;
      const clock = new THREE.Clock();
      let disposed = false;

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const tick = () => {
        if (disposed) return;
        const elapsed = clock.getElapsedTime();
        if (built.animate) built.animate(elapsed);
        controls.update();
        renderer.render(scene, camera);
        if (isSoftwareGl) afterDraw(tick);
        else frameId = window.requestAnimationFrame(tick);
      };
      tick();

      return () => {
        disposed = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        window.removeEventListener('resize', handleResize);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        controls.dispose();
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        scene.environment?.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglError(true);
      return undefined;
    }
  }, [modelId, modelMeta]);

  return (
    <div className="animate-sv-fade-in mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0073E6] hover:text-[#004A99]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to More
        </button>

        <button
          type="button"
          onClick={() => resetCameraRef.current?.()}
          className="sv-outline-glow-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Camera
        </button>
      </div>

      <section className="mt-4">
        <p className="text-xs font-semibold text-[#0073E6]">Real-Time WebGL 3D Models</p>
        <h1 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0F1E33]">
          3D Science Explorer
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#4B627F]">
          Drag to rotate, scroll or pinch to zoom, and click directly on 3D structures to inspect each part and its scientific role.
        </p>
      </section>

      {/* Main unobstructed 3D viewport */}
      <section className="relative mt-5 overflow-hidden rounded-[30px] border border-[#0094FF]/28 bg-[#F2F7FF] shadow-[0_14px_38px_-14px_rgba(0,132,255,0.22)]">
        {/* Top-left crisp model spec label (solid translucent, zero backdrop-blur over WebGL) */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-2xl border border-[#0084FF]/20 bg-white/92 px-4 py-2.5 shadow-sm">
          <p className="text-[11px] font-semibold capitalize text-[#0073E6]">{modelMeta.subject} · Interactive 3D</p>
          <p className="font-display text-base font-bold text-[#0F1E33]">{modelMeta.name}</p>
          <p className="text-[11px] text-[#4B627F]">{modelMeta.subtitle}</p>
        </div>

        {/* Dedicated empty WebGL canvas mount */}
        {!webglError ? (
          <div ref={mountRef} className="h-[460px] w-full cursor-grab active:cursor-grabbing sm:h-[520px]" />
        ) : (
          <div className="flex h-[420px] flex-col items-center justify-center p-6 text-center">
            <p className="font-display text-lg font-bold text-[#0F1E33]">
              3D WebGL Preview Unavailable
            </p>
            <p className="mt-1.5 max-w-md text-sm text-[#4B627F]">
              Your browser or device currently blocks hardware/software WebGL rendering. You can still browse all component descriptions below.
            </p>
          </div>
        )}

        {/* Selected Part Toast */}
        {selectedPart && (
          <div className="mx-4 mb-3 rounded-2xl border border-[#0094FF]/35 bg-white px-4 py-3 text-sm shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display font-bold text-[#0066E6]">{selectedPart.name}</p>
              <button
                type="button"
                onClick={() => setSelectedPart(null)}
                className="cursor-pointer text-xs font-semibold text-[#4B627F] hover:text-[#0F1E33]"
              >
                Close
              </button>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#0F1E33]">{selectedPart.explanation}</p>
          </div>
        )}

        {/* Collapsible Unified Bottom Control Dock */}
        <div className="border-t border-[#0084FF]/14 bg-white">
          <button
            type="button"
            onClick={() => setDockOpen((o) => !o)}
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#0073E6] hover:bg-[#F6FAFF]"
          >
            {dockOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
            {dockOpen ? 'Hide Controls' : 'Show Controls'}
          </button>

          {dockOpen && (
            <div className="space-y-3 px-4 pb-4 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                {(['biology', 'chemistry', 'physics'] as SubjectId[]).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setSubject(sub);
                      const first = MODELS_3D_CATALOG.find((m) => m.subject === sub);
                      if (first) {
                        setModelId(first.id);
                        setSelectedPart(null);
                      }
                    }}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      subject === sub
                        ? 'bg-[#0094FF] text-white'
                        : 'bg-[#EEF6FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
                <span className="mx-1 hidden h-4 w-px bg-[#0084FF]/20 sm:inline-block" />
                {modelsForSubject.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setModelId(m.id);
                      setSelectedPart(null);
                    }}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      modelId === m.id
                        ? 'bg-[#0F1E33] text-white'
                        : 'border border-[#0084FF]/18 bg-[#F8FBFF] text-[#0F1E33] hover:border-[#0094FF]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Clickable component glossary below viewport */}
      <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {modelMeta.parts.map((part) => (
          <button
            key={part.id}
            type="button"
            onClick={() => setSelectedPart(part)}
            className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
              selectedPart?.id === part.id
                ? 'border-[#0094FF] bg-[#EEF6FF]'
                : 'border-[#0084FF]/14 bg-white hover:border-[#0094FF]/60'
            }`}
          >
            <p className="font-display text-sm font-bold text-[#0F1E33]">{part.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B627F]">{part.explanation}</p>
          </button>
        ))}
      </section>
    </div>
  );
}
