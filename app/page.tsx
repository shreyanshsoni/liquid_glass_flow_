"use client";

import {
  Droplets,
  LayoutTemplate,
  Zap,
  ArrowRight,
  Github,
  Linkedin,
  Instagram,
} from "lucide-react";
import { LiquidEffectAnimation } from "@/components/ui/liquid-effect-animation";

export default function Home() {
  return (
    <div
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-black text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <LiquidEffectAnimation />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full max-w-6xl flex-col items-center justify-center px-4 py-16 text-center sm:px-8 lg:px-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-md sm:text-sm">
          <span className="flex h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
          Shreyansh Soni · Interactive Web
        </div>

        <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-transparent drop-shadow-2xl sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text">
            Fluid Interactions for
          </span>
          <br />
          <span className="bg-gradient-to-b from-cyan-100 to-white/60 bg-clip-text">
            Modern Interfaces
          </span>
        </h1>

        <p className="mb-10 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
          Building smooth, tactile web moments that respond like real liquid.
          Crafted in Next.js with a custom Three.js layer to keep it lean and fast.
        </p>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <button className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:scale-105 hover:bg-cyan-50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-black active:scale-95 sm:px-8 sm:text-base">
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 active:scale-95 sm:px-8 sm:text-base">
            <LayoutTemplate className="h-4 w-4" />
            View Documentation
          </button>
        </div>

        <div className="mt-6 flex items-center gap-3 sm:mt-8 sm:gap-4">
          <a
            href="https://github.com/shreyanshsoni"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/shreyansh-soni-531882189"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://www.instagram.com/shreyansh__soni_"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>

        <div className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 sm:mt-10 sm:text-sm">
          Designed &amp; Built by Shreyansh Soni
        </div>

        <div className="absolute bottom-8 left-0 right-0 hidden justify-center gap-6 text-xs text-white/60 sm:gap-8 sm:text-sm md:bottom-10 md:gap-12 md:flex">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-400" />
            <span>High Performance WebGL</span>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-cyan-400" />
            <span>Reactive Fluid Physics</span>
          </div>
        </div>
      </div>
    </div>
  );
}
