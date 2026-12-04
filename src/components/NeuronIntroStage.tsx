import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Play, RotateCcw } from "lucide-react";
import {
  INTRO_DURATION_MS,
  IntroSpeed,
  NEURON_LOGO_PATH,
} from "../lib/neuronIntroInjector";

import { Translations } from "../i18n/translations";

interface NeuronIntroStageProps {
  t: Translations;
  speed: IntroSpeed;
  onSpeedChange: (speed: IntroSpeed) => void;
  onReplayInPage: () => void;
}

export function NeuronIntroStage({
  t,
  speed,
  onSpeedChange,
  onReplayInPage,
}: NeuronIntroStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [playKey, setPlayKey] = useState(0);
  const [phase, setPhase] = useState<"converging" | "coalescing" | "revealed">(
    "converging"
  );
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const durationMs = INTRO_DURATION_MS[speed];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("revealed");
      return;
    }

    setPhase("converging");

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnavailable(true);
      setPhase("revealed");
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const canvasEl = renderer.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    const handleContextRestored = () => {
      setPlayKey((k) => k + 1);
    };
    canvasEl.addEventListener("webglcontextlost", handleContextLost);
    canvasEl.addEventListener("webglcontextrestored", handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#06070c");
    scene.fog = new THREE.FogExp2("#06070c", 0.085);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 0.15, 6.2);

    // Three-point studio lighting + colored energy lights
    const ambientLight = new THREE.AmbientLight("#94a3b8", 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#ffffff", 2.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#38bdf8", 1.8);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight("#8b5cf6", 0, 14, 1.6);
    coreLight.position.set(0, 0, 0.4);
    scene.add(coreLight);

    const magentaLight = new THREE.PointLight("#ec4899", 1.8, 12, 1.8);
    magentaLight.position.set(-2.5, 2.0, 2.0);
    scene.add(magentaLight);

    // Subtle volumetric radial glow texture generated on offscreen canvas
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const gCtx = glowCanvas.getContext("2d");
    if (gCtx) {
      const grad = gCtx.createRadialGradient(128, 128, 4, 128, 128, 128);
      grad.addColorStop(0, "rgba(244, 238, 255, 1)");
      grad.addColorStop(0.22, "rgba(139, 92, 246, 0.72)");
      grad.addColorStop(0.5, "rgba(56, 189, 248, 0.28)");
      grad.addColorStop(1, "rgba(6, 7, 12, 0)");
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 256, 256);
    }
    const glowTex = new THREE.CanvasTexture(glowCanvas);

    const coreGlowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: "#a78bfa",
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreGlowSprite.scale.set(0.5, 0.5, 1);
    scene.add(coreGlowSprite);

    // Expanding shockwave ring
    const ringGeo = new THREE.RingGeometry(0.18, 0.215, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#a78bfa",
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockwaveRing = new THREE.Mesh(ringGeo, ringMat);
    scene.add(shockwaveRing);

    // Tilted orbital wireframe rings inspired by the Neuron logo
    const orbitGroup = new THREE.Group();
    const createOrbitRing = (tiltX: number, tiltZ: number, color: string) => {
      const torusGeo = new THREE.TorusGeometry(1.48, 0.008, 12, 96);
      const torusMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(torusGeo, torusMat);
      mesh.rotation.set(tiltX, 0.2, tiltZ);
      orbitGroup.add(mesh);
      return mesh;
    };
    const orbitA = createOrbitRing(1.08, 0.52, "#a855f7");
    const orbitB = createOrbitRing(1.08, -0.52, "#38bdf8");
    scene.add(orbitGroup);

    // 9 physically-shaded 3D spheres
    const spherePalette = [
      "#8b5cf6",
      "#38bdf8",
      "#ec4899",
      "#818cf8",
      "#22d3ee",
      "#c084fc",
      "#f472b6",
      "#60a5fa",
      "#a78bfa",
    ];

    const sphereGeo = new THREE.SphereGeometry(0.16, 40, 40);
    interface SphereSpec {
      mesh: THREE.Mesh;
      halo: THREE.Sprite;
      mat: THREE.MeshPhysicalMaterial;
      baseRadius: number;
      orbitSpeed: number;
      phase: number;
      tiltX: number;
      tiltZ: number;
      scale: number;
    }

    const spheres: SphereSpec[] = spherePalette.map((hex, i) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(hex),
        roughness: 0.14,
        metalness: 0.38,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: new THREE.Color(hex),
        emissiveIntensity: 0.28,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      const scale = 0.68 + (i % 3) * 0.26;
      mesh.scale.setScalar(scale);

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: hex,
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.scale.set(0.95 * scale, 0.95 * scale, 1);
      mesh.add(halo);
      scene.add(mesh);

      return {
        mesh,
        halo,
        mat,
        baseRadius: 1.9 + (i % 4) * 0.48,
        orbitSpeed: 2.2 + (i % 3) * 0.65,
        phase: (i / spherePalette.length) * Math.PI * 2,
        tiltX: (i - 4) * 0.28,
        tiltZ: ((i % 2 === 0 ? 1 : -1) * (0.25 + i * 0.06)),
        scale,
      };
    });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const startTime = performance.now();
    let rafId = 0;
    let currentPhase: "converging" | "coalescing" | "revealed" = "converging";

    const easeInOutCubic = (x: number) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const easeOutExpo = (x: number) =>
      x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / durationMs, 1);

      // Phase 1: spheres spiral inward (0 -> 0.46)
      const mergeT = Math.min(p / 0.46, 1);
      const collapse = 1 - easeInOutCubic(mergeT);
      const sphereFade = 1 - Math.max(0, Math.min((p - 0.4) / 0.16, 1));

      spheres.forEach((s, idx) => {
        const angle = s.phase + p * s.orbitSpeed + (1 - collapse) * 3.1;
        const r = s.baseRadius * collapse;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r * Math.cos(s.tiltX);
        const z = Math.sin(angle) * r * Math.sin(s.tiltX) + Math.cos(angle + idx) * 0.2 * collapse;
        s.mesh.position.set(x, y, z);
        const curScale = s.scale * (0.45 + 0.55 * sphereFade);
        s.mesh.scale.setScalar(curScale);
        s.mesh.visible = sphereFade > 0.02;
        s.mat.opacity = sphereFade;
        s.mat.transparent = true;
        (s.halo.material as THREE.SpriteMaterial).opacity = 0.55 * sphereFade;
      });

      // Phase 2: Coalescence volumetric bloom & shockwave (0.36 -> 1.0)
      if (p > 0.34) {
        const ignite = Math.min((p - 0.34) / 0.16, 1);
        const settle = 1 - 0.28 * Math.max(0, (p - 0.56) / 0.44);
        coreLight.intensity = 9.5 * ignite * settle;
        const spriteMat = coreGlowSprite.material as THREE.SpriteMaterial;
        spriteMat.opacity = 0.92 * ignite * settle;
        const glowSize = 1.6 + easeOutExpo(ignite) * 3.4;
        coreGlowSprite.scale.set(glowSize, glowSize, 1);
      }

      if (p > 0.4 && p < 0.8) {
        const wt = (p - 0.4) / 0.4;
        const ringScale = 1 + easeOutExpo(wt) * 11;
        shockwaveRing.scale.setScalar(ringScale);
        ringMat.opacity = (1 - wt) * 0.58;
      } else {
        ringMat.opacity = 0;
      }

      // Orbital filament rings gently appear around logo
      const orbitFade = Math.max(0, Math.min((p - 0.45) / 0.25, 1));
      (orbitA.material as THREE.MeshBasicMaterial).opacity = 0.32 * orbitFade;
      (orbitB.material as THREE.MeshBasicMaterial).opacity = 0.28 * orbitFade;
      orbitGroup.rotation.y = p * 1.1;
      orbitGroup.rotation.z = Math.sin(p * Math.PI) * 0.12;

      // Subtle camera push-in
      camera.position.z = 6.2 - easeInOutCubic(Math.min(p / 0.65, 1)) * 0.95;

      if (p >= 0.4 && p < 0.5 && currentPhase !== "coalescing") {
        currentPhase = "coalescing";
        setPhase("coalescing");
      } else if (p >= 0.5 && currentPhase !== "revealed") {
        currentPhase = "revealed";
        setPhase("revealed");
      }

      renderer?.render(scene, camera);

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        // Gentle idle orbit after sequence settles
        const idleTick = (idleNow: number) => {
          const dt = (idleNow - now) * 0.00045;
          orbitGroup.rotation.y = 1.1 + dt;
          renderer?.render(scene, camera);
          rafId = requestAnimationFrame(idleTick);
        };
        rafId = requestAnimationFrame(idleTick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      canvasEl.removeEventListener("webglcontextlost", handleContextLost);
      canvasEl.removeEventListener("webglcontextrestored", handleContextRestored);
      sphereGeo.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      glowTex.dispose();
      spheres.forEach((s) => {
        s.mat.dispose();
        (s.halo.material as THREE.SpriteMaterial).dispose();
      });
      (orbitA.material as THREE.MeshBasicMaterial).dispose();
      (orbitB.material as THREE.MeshBasicMaterial).dispose();
      orbitA.geometry.dispose();
      orbitB.geometry.dispose();
      renderer?.dispose();
    };
  }, [playKey, durationMs]);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0B0D12] text-slate-900 dark:text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#10131C]">
        <div>
          <h2 className="text-base font-semibold tracking-tight">
            {t.introStageTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.introStageSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-white/5 border border-slate-200 dark:border-white/10">
            {(
              [
                ["brief", t.pacingBrief],
                ["standard", t.pacingStandard],
                ["cinematic", t.pacingCinematic],
              ] as Array<[IntroSpeed, string]>
            ).map(([preset, label]) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  onSpeedChange(preset);
                  setPlayKey((k) => k + 1);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  speed === preset
                    ? "bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {label} ({(INTRO_DURATION_MS[preset] / 1000).toFixed(1)}s)
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPlayKey((k) => k + 1)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.replayStage}
          </button>

          <button
            type="button"
            onClick={onReplayInPage}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            {t.testOnLivePage}
          </button>
        </div>
      </div>

      <div className="relative flex-1 min-h-[420px] bg-[#06070c] overflow-hidden flex items-center justify-center">
        <div ref={containerRef} className="absolute inset-0 w-full h-full" />

        {webglUnavailable && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.28)_0%,rgba(6,7,12,1)_68%)]" />
        )}

        {/* Semantic DOM Overlay for the Neuron Logo and "Made By Neuron" text */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center pointer-events-none select-none px-6">
          <div
            className={`relative w-28 h-28 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              phase === "converging"
                ? "opacity-0 scale-75"
                : "opacity-100 scale-100"
            }`}
          >
            <div
              className="absolute -inset-8 rounded-full blur-xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(56,189,248,0.18) 45%, rgba(6,7,12,0) 75%)",
              }}
            />
            <div className="relative w-24 h-24 rounded-full overflow-hidden border border-violet-300/30 shadow-[0_0_45px_rgba(139,92,246,0.5),0_0_90px_rgba(56,189,248,0.2)] bg-[#090812]">
              <img
                src={NEURON_LOGO_PATH}
                alt="Neuron Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-110"
              />
            </div>
          </div>

          <h3
            className={`mt-6 text-2xl sm:text-3xl font-semibold text-slate-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              phase === "revealed"
                ? "opacity-100 translate-y-0 tracking-[0.08em]"
                : "opacity-0 translate-y-3 tracking-[0.18em]"
            }`}
            style={{
              textShadow: "0 0 32px rgba(139, 92, 246, 0.55)",
            }}
          >
            Made By Neuron
          </h3>
        </div>
      </div>
    </div>
  );
}
