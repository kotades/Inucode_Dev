"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Layers, RotateCcw, Scan } from "lucide-react";

interface ExplodeTarget {
  obj: THREE.Object3D;
  rest: THREE.Vector3;
  explode: THREE.Vector3;
}

export function KotaCoreCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glReady, setGlReady] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [telemetry, setTelemetry] = useState({ pitch: 14, yaw: -22 });

  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;

  const wireframeRef = useRef(wireframe);
  wireframeRef.current = wireframe;

  const resetCountRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const activeRenderer = renderer;
    activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    activeRenderer.outputColorSpace = THREE.SRGBColorSpace;
    activeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    activeRenderer.toneMappingExposure = 1.15;

    const canvas = activeRenderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.25, 5.4);

    // Architectural studio lights matching #0a0a0a + #38bdf8
    scene.add(new THREE.HemisphereLight(0xf5f5f5, 0x171717, 1.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const pulseRim = new THREE.DirectionalLight(0x38bdf8, 1.85);
    pulseRim.position.set(-4.5, -1.5, -3.0);
    scene.add(pulseRim);

    // Custom GLSL Noir Architectural Grid Shader Plane
    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const gridGeo = new THREE.PlaneGeometry(9.5, 6.5, 30, 22);
    const gridMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uPointer;
        void main() {
          vUv = uv;
          vec3 p = position;
          float d = distance(uv * 2.0 - 1.0, uPointer);
          p.z += sin(p.x * 1.3 + uTime * 0.65) * cos(p.y * 1.3 - uTime * 0.45) * 0.14;
          p.z += exp(-d * 2.3) * 0.28;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform vec2 uPointer;
        void main() {
          vec2 g = abs(fract(vUv * 18.0 - 0.5) - 0.5) / fwidth(vUv * 18.0);
          float line = 1.0 - min(min(g.x, g.y), 1.0);
          float d = distance(vUv * 2.0 - 1.0, uPointer);
          float focus = exp(-d * 2.0) * 0.5;
          vec3 baseCol = vec3(0.25, 0.25, 0.28);
          vec3 accentCol = vec3(0.22, 0.74, 0.97);
          vec3 col = mix(baseCol, accentCol, clamp(focus * 1.4, 0.0, 0.85));
          float vignette = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x)
                         * smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.76, vUv.y);
          float alpha = (line * 0.28 + focus * 0.14) * vignette;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, 0, -2.0);
    scene.add(gridMesh);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const explodeTargets: ExplodeTarget[] = [];
    const loadedMaterials: THREE.MeshStandardMaterial[] = [];

    // Fallback instant geometric core while GLB streams (<5ms)
    const tempGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const tempMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.8,
      roughness: 0.22,
      wireframe: true,
    });
    const tempMesh = new THREE.Mesh(tempGeo, tempMat);
    rootGroup.add(tempMesh);

    let disposed = false;
    const loader = new GLTFLoader();
    loader.load(
      "/models/kota-core.glb",
      (gltf) => {
        if (disposed) return;
        rootGroup.remove(tempMesh);
        const model = gltf.scene;
        rootGroup.add(model);

        const vectors: [number, number, number][] = [
          [0, 0, 0],
          [0, 0.45, 0.55],
          [0, -0.45, -0.55],
          [0.6, 0.2, 0.3],
          [-0.6, -0.2, 0.3],
          [0.35, -0.55, -0.25],
        ];
        let idx = 0;

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mat = mesh.material;
            if (mat && "wireframe" in mat) {
              loadedMaterials.push(mat as THREE.MeshStandardMaterial);
            }
            const rest = mesh.position.clone();
            const dir =
              idx === 0
                ? new THREE.Vector3(0, 0, 0)
                : rest.lengthSq() > 0.01
                ? rest.clone().multiplyScalar(0.55)
                : new THREE.Vector3(...vectors[idx % vectors.length]);
            explodeTargets.push({
              obj: mesh,
              rest,
              explode: rest.clone().add(dir),
            });
            idx += 1;
          }
        });
        setGlReady(true);
      },
      undefined,
      () => {
        setGlReady(true);
      }
    );

    const pointer = new THREE.Vector2(0, 0);
    const targetRot = { x: 0.24, y: -0.38 };
    const currentRot = { x: 0.24, y: -0.38 };
    let explodeFactor = 0;
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let isVisible = true;
    let animFrame = 0;
    let lastTime = performance.now();
    let lastTelemetrySync = 0;
    let lastResetCount = resetCountRef.current;

    const resize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      activeRenderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onPointerMove = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(THREE.MathUtils.clamp(nx, -1, 1), THREE.MathUtils.clamp(ny, -1, 1));
      uniforms.uPointer.value.copy(pointer);

      if (isDragging) {
        const dx = (ev.clientX - dragStart.x) * 0.011;
        const dy = (ev.clientY - dragStart.y) * 0.011;
        dragStart = { x: ev.clientX, y: ev.clientY };
        targetRot.y += dx;
        targetRot.x = THREE.MathUtils.clamp(targetRot.x + dy, -0.9, 0.9);
      } else {
        targetRot.y = -0.35 + pointer.x * 0.45;
        targetRot.x = 0.22 - pointer.y * 0.28;
      }
    };

    const onPointerDown = (ev: PointerEvent) => {
      isDragging = true;
      dragStart = { x: ev.clientX, y: ev.clientY };
      canvas.setPointerCapture?.(ev.pointerId);
    };

    const onPointerUp = (ev: PointerEvent) => {
      isDragging = false;
      canvas.releasePointerCapture?.(ev.pointerId);
    };

    const onPointerLeave = () => {
      if (!isDragging) {
        targetRot.x = 0.24;
        targetRot.y = -0.38;
      }
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const tick = (now: number) => {
      animFrame = requestAnimationFrame(tick);
      if (!isVisible) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (resetCountRef.current !== lastResetCount) {
        lastResetCount = resetCountRef.current;
        targetRot.x = 0.24;
        targetRot.y = -0.38;
      }

      for (const m of loadedMaterials) {
        if (m.wireframe !== wireframeRef.current) {
          m.wireframe = wireframeRef.current;
        }
      }
      if (tempMat.wireframe !== true) tempMat.wireframe = true;

      if (!prefersReducedMotion) {
        uniforms.uTime.value += dt;
        const spin = isDragging ? 0 : uniforms.uTime.value * 0.24;
        currentRot.x += (targetRot.x - currentRot.x) * 0.08;
        currentRot.y += (targetRot.y + spin - currentRot.y) * 0.08;
        rootGroup.position.y = Math.sin(uniforms.uTime.value * 1.1) * 0.06;
      } else {
        currentRot.x = targetRot.x;
        currentRot.y = targetRot.y;
        rootGroup.position.y = 0;
      }

      rootGroup.rotation.x = currentRot.x;
      rootGroup.rotation.y = currentRot.y;

      const goalExplode = explodedRef.current ? 1 : 0;
      explodeFactor +=
        (goalExplode - explodeFactor) * (prefersReducedMotion ? 1 : 0.12);
      for (const t of explodeTargets) {
        t.obj.position.lerpVectors(t.rest, t.explode, explodeFactor);
      }

      activeRenderer.render(scene, camera);

      if (now - lastTelemetrySync > 160) {
        lastTelemetrySync = now;
        const pitch = Math.round(THREE.MathUtils.radToDeg(currentRot.x));
        const yaw = Math.round(THREE.MathUtils.radToDeg(currentRot.y) % 360);
        setTelemetry((prev) =>
          prev.pitch === pitch && prev.yaw === yaw ? prev : { pitch, yaw }
        );
      }
    };

    activeRenderer.render(scene, camera);
    setGlReady(true);
    animFrame = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(animFrame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      gridGeo.dispose();
      gridMat.dispose();
      tempGeo.dispose();
      tempMat.dispose();
      loadedMaterials.forEach((m) => m.dispose());
      activeRenderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      data-testid="kota-core-3d"
      className="relative flex flex-col justify-between overflow-hidden border border-outline-variant bg-[#070708]"
    >
      {/* Top Diagnostic Header */}
      <div className="flex items-center justify-between border-b border-outline-variant bg-surface-lowest/80 px-4 py-2.5 text-[11px] font-mono">
        <div className="flex items-center gap-2 text-primary">
          <span className="h-2 w-2 rounded-full bg-accent-info" />
          <span className="tracking-widest uppercase">
            BLENDER_4.5 :: KOTA_CORE.GLB
          </span>
        </div>
        <span className="text-secondary tabular-nums">
          P {telemetry.pitch}° · Y {telemetry.yaw}°
        </span>
      </div>

      {/* Interactive 3D Viewport */}
      <div className="relative h-[280px] w-full sm:h-[340px]">
        <div
          ref={containerRef}
          role="img"
          aria-label="Interactive Blender 3D geometric core assembly. Drag to orbit or toggle exploded gimbal view."
          className={`h-full w-full cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
            glReady ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Bottom Inspector Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant bg-surface-lowest/90 px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-secondary">
          Drag to orbit · GLSL shader field
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            aria-pressed={exploded}
            className={`inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors border ${
              exploded
                ? "border-accent-info bg-accent-info/15 text-primary"
                : "border-outline-variant bg-surface-low text-secondary hover:text-primary"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {exploded ? "Assemble" : "Explode"}
          </button>

          <button
            type="button"
            onClick={() => setWireframe((v) => !v)}
            aria-pressed={wireframe}
            className={`inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors border ${
              wireframe
                ? "border-primary bg-primary text-on-primary"
                : "border-outline-variant bg-surface-low text-secondary hover:text-primary"
            }`}
          >
            <Scan className="h-3.5 w-3.5" />
            Mesh
          </button>

          <button
            type="button"
            onClick={() => {
              resetCountRef.current += 1;
              setExploded(false);
              setWireframe(false);
            }}
            aria-label="Reset 3D orientation"
            title="Reset 3D orientation"
            className="inline-flex h-[36px] w-[36px] items-center justify-center border border-outline-variant bg-surface-low text-secondary hover:text-primary transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
