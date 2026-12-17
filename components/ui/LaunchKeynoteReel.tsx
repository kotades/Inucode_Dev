"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";

const SCENES = [
  {
    id: "01",
    notchWidth: "240px",
    notchTag: "KOTA_SKILLZ // v2.0",
    headline: "88+ architectural patterns compiled into every build.",
    highlight: "compiled",
    sub: "DDIA data reliability + OWASP ASVS + strict RBAC baked from day zero.",
    gradient:
      "radial-gradient(circle at 25% 20%, rgba(56, 189, 248, 0.24), transparent 55%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.08), transparent 45%)",
    statLabel: "88+",
    statDesc: "Audited engineering modules",
  },
  {
    id: "02",
    notchWidth: "288px",
    notchTag: "BLENDER_4.5 -> WEBGL",
    headline: "Procedural geometry exported directly to 60fps browsers.",
    highlight: "60fps",
    sub: "Headless bpy scripts -> Draco GLB -> real-time GLSL lighting rigs.",
    gradient:
      "radial-gradient(circle at 75% 25%, rgba(52, 211, 153, 0.22), transparent 55%), radial-gradient(circle at 20% 80%, rgba(56, 189, 248, 0.14), transparent 45%)",
    statLabel: "0.08s",
    statDesc: "Headless Blender GLB compile",
  },
  {
    id: "03",
    notchWidth: "272px",
    notchTag: "AGENT_ORCHESTRATION",
    headline: "Multi-agent pipelines that verify reality before shipping.",
    highlight: "verify",
    sub: "Automated typecheck, Playwright mobile audits, and HMAC webhooks.",
    gradient:
      "radial-gradient(circle at 50% 15%, rgba(251, 191, 36, 0.18), transparent 55%), radial-gradient(circle at 85% 75%, rgba(56, 189, 248, 0.14), transparent 45%)",
    statLabel: "100%",
    statDesc: "Zero-error route verification",
  },
  {
    id: "04",
    notchWidth: "230px",
    notchTag: "LAGOS -> WORLDWIDE",
    headline: "Full-stack software engineered with keynote clarity.",
    highlight: "keynote",
    sub: "Next.js · TypeScript · Python · AI Systems · Production DevOps.",
    gradient:
      "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.14), transparent 65%)",
    statLabel: "24h",
    statDesc: "Prototype to live URL turnaround",
  },
];

export function LaunchKeynoteReel() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setPlaying(false);
      return;
    }
    if (!playing) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % SCENES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [playing]);

  const current = SCENES[sceneIdx];

  return (
    <div className="border border-outline-variant bg-[#050506] overflow-hidden">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant bg-surface-lowest px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-accent-success" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
            KEYNOTE_LAUNCH_FILM // PURE_CODE
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause launch reel" : "Play launch reel"}
            className="inline-flex min-h-[36px] items-center gap-1.5 border border-outline-variant bg-surface-low px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary hover:bg-surface-high transition-colors"
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>

          <a
            href="/kota-launch-film.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 border border-outline-variant bg-primary px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-on-primary hover:opacity-90 transition-opacity"
          >
            <span>Open 1080p Film</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      {/* Apple-Style Keynote Viewport with Expanding Notch */}
      <div
        className="relative min-h-[340px] sm:min-h-[390px] flex flex-col items-center justify-center px-6 py-12 text-center transition-all duration-700"
        style={{ backgroundImage: current.gradient, backgroundColor: "#040405" }}
      >
        {/* Expanding Hardware Notch Pill */}
        <div
          className="mb-10 flex items-center justify-center rounded-full border border-white/15 bg-black px-5 py-2 shadow-glow transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ minWidth: current.notchWidth }}
        >
          <span className="font-mono text-[10px] tracking-[0.22em] text-accent-info uppercase">
            {current.notchTag}
          </span>
        </div>

        {/* Scene Headline */}
        <div className="max-w-3xl space-y-4">
          <h3 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.08]">
            {current.headline.split(current.highlight).map((part, i, arr) =>
              i < arr.length - 1 ? (
                <span key={i}>
                  {part}
                  <span className="text-accent-info">{current.highlight}</span>
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </h3>
          <p className="mx-auto max-w-xl text-sm text-[#b4b4bc] leading-relaxed">
            {current.sub}
          </p>
        </div>

        {/* Metric Pill */}
        <div className="mt-8 inline-flex items-baseline gap-3 border border-white/10 bg-white/[0.03] px-5 py-2.5 backdrop-blur-sm">
          <span className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
            {current.statLabel}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-secondary">
            {current.statDesc}
          </span>
        </div>
      </div>

      {/* Bottom Chapter Scrubber */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-outline-variant bg-surface-lowest">
        {SCENES.map((sc, idx) => {
          const active = idx === sceneIdx;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setSceneIdx(idx);
                setPlaying(false);
              }}
              aria-pressed={active}
              className={`min-h-[48px] px-4 py-3 text-left border-b sm:border-b-0 sm:border-r border-outline-variant last:border-r-0 transition-colors ${
                active
                  ? "bg-surface-mid text-primary"
                  : "bg-surface-lowest text-secondary hover:bg-surface-low hover:text-primary"
              }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent-info">
                Scene {sc.id}
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold">
                {sc.notchTag}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
