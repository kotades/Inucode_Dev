"use client";

import { useRef } from "react";
import { ArrowDown, ArrowRight, Play, Sparkles } from "lucide-react";
import { PROJECTS, CAPABILITIES } from "../../lib/data/portfolio";
import { ProjectCard } from "../../components/ui/ProjectCard";
import { BentoItem } from "../../components/ui/BentoItem";
import { AnimatedTerminal } from "../../components/ui/AnimatedTerminal";
import { KotaCoreCanvas } from "../../components/ui/KotaCoreCanvas";
import { RoughEditorialHighlight } from "../../components/ui/RoughEditorialHighlight";
import { LaunchKeynoteReel } from "../../components/ui/LaunchKeynoteReel";
import { useContactModal } from "../../lib/context/ContactModalContext";

export default function HomePage() {
  const container = useRef<HTMLDivElement>(null);
  const { openContactModal } = useContactModal();

  return (
    <main ref={container} className="bg-surface min-h-screen text-on-surface selection:bg-primary selection:text-on-primary overflow-x-hidden">
      {/* Split Asymmetric Hero Section + Blender 4.5 WebGL Stage */}
      <section className="relative min-h-[85vh] sm:min-h-[92vh] flex flex-col justify-center px-4 sm:px-6 md:px-12 lg:px-16 pt-28 sm:pt-32 pb-14 sm:pb-16 overflow-hidden">
        <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col">
            <span className="hero-subtitle text-[10px] md:text-xs uppercase tracking-[0.3em] text-secondary mb-5 font-medium">
              Full-Stack Engineer &amp; AI Researcher
            </span>
            <h1 className="hero-title font-display text-[3.1rem] sm:text-6xl md:text-7xl xl:text-[6.5rem] font-bold tracking-tighter leading-[0.88] text-primary">
              KOTA<br />STUDIO.
            </h1>

            <p className="hero-desc mt-7 text-on-surface-variant font-light text-sm md:text-base tracking-wide leading-relaxed max-w-lg">
              Engineering intelligent solutions with TypeScript, Python, and modern 3D/AI frameworks. Building scalable financial logic, autonomous agents, and keynote-grade digital systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-on-primary transition-opacity hover:opacity-90"
              >
                <span>Start a Project</span>
                <ArrowRight size={14} />
              </button>
              <a
                href="#launch-film"
                className="inline-flex min-h-[44px] items-center gap-2 border border-outline-variant bg-surface-low px-5 py-2.5 text-xs font-mono uppercase tracking-widest text-primary transition-colors hover:bg-surface-high"
              >
                <Play size={12} />
                <span>Launch Film</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-outline-variant flex items-center justify-between gap-4 max-w-lg">
              <span className="text-secondary text-xs font-mono tracking-widest uppercase">
                NIG / {new Date().getFullYear()}
              </span>
              <span className="text-secondary text-[10px] font-mono tracking-widest uppercase">
                Blender 4.5 + Three.js + RoughJS
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 w-full">
            <KotaCoreCanvas />
          </div>
        </div>

        <div className="hidden md:flex max-w-7xl w-full mx-auto mt-10 justify-end">
          <ArrowDown className="text-secondary animate-bounce" size={20} strokeWidth={1.5} />
        </div>
      </section>

      {/* Selected Works */}
      <section className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-16 relative z-10 border-t border-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-4 md:gap-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-primary leading-none">
                SELECTED<br />WORKS
              </h2>
              <RoughEditorialHighlight stroke="#38bdf8" width={210} height={14} className="mt-2" />
            </div>
            <p className="max-w-xs text-secondary text-xs leading-relaxed uppercase tracking-widest">
              Digital products engineered for aesthetic supremacy and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {PROJECTS.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project}
                className={index === 0 ? "md:col-span-2" : ""}
                aspectRatio={index === 0 ? "aspect-video" : "aspect-[4/3]"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Keynote Launch Film Reel (Pure Code Motion) */}
      <section id="launch-film" className="scroll-mt-24 py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-16 relative z-10 border-t border-outline-variant bg-surface-lowest">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-[10px] text-secondary tracking-[0.2em] uppercase font-mono block mb-2">
                Pure Code Motion · Zero After Effects
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-primary">
                STUDIO KEYNOTE REEL
              </h2>
            </div>
            <p className="max-w-sm text-secondary text-xs leading-relaxed">
              Interactive 4-beat launch sequence built with keynote transitions and frame-seekable 1080p runtime controls.
            </p>
          </div>

          <LaunchKeynoteReel />
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-16 bg-surface-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-12 lg:gap-16 items-start mb-6 sm:mb-10 md:mb-16">
            <div className="flex-1 min-w-0">
              <span className="text-[10px] text-secondary tracking-[0.2em] uppercase font-medium mb-4 sm:mb-6 block">
                Capabilities
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-primary leading-tight">
                INDUSTRIAL GRADE ENGINEERING MEETS EDITORIAL DESIGN.
              </h2>
              <RoughEditorialHighlight stroke="#a3a3a3" width={250} height={14} className="mt-3" />
            </div>
            <div className="w-full lg:w-[380px] flex-shrink-0">
              <AnimatedTerminal />
            </div>
          </div>

          {/* Capabilities Bento Grid */}
          <div className="bento-grid-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CAPABILITIES.map((capability) => (
              <div key={capability.id} className="bento-card">
                <BentoItem capability={capability} />
              </div>
            ))}
          </div>

          <div className="bento-grid-2 mt-4 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bento-card bg-surface-mid border border-outline-variant p-6 sm:p-10 flex flex-col justify-between min-h-[240px]">
              <div>
                <h3 className="text-xl font-bold text-primary mb-4 tracking-tight">Technical Philosophy</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
                  Orchestrating intelligent systems using a modern, type-safe stack designed for scale and deep logic. From FinTech to EdTech to AI research and procedural 3D pipelines.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {["TypeScript", "Python", "React / Next.js", "Three.js / Blender", "Node.js", "MongoDB", "PostgreSQL", "Docker"].map((t) => (
                  <span key={t} className="px-3 py-1.5 bg-surface-high border border-outline-variant text-[10px] text-primary uppercase tracking-widest">{t}</span>
                ))}
              </div>
            </div>

            <div 
              onClick={openContactModal}
              className="bg-primary text-on-primary flex flex-col justify-between p-6 sm:p-10 group cursor-pointer transition-opacity hover:opacity-90 min-h-[240px]"
            >
              <Sparkles size={40} strokeWidth={1} />
              <div className="mt-8 sm:mt-12">
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter mb-4 sm:mb-6">
                  START A<br />PROJECT
                </h3>
                <button 
                  type="button"
                  onClick={openContactModal}
                  className="flex items-center gap-3 font-semibold uppercase tracking-widest text-[10px] group-hover:gap-5 transition-all cursor-pointer min-h-[44px]"
                >
                  Get in touch
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
