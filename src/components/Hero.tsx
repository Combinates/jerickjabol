"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/data/site";
import { HeroScene } from "./HeroScene";

export function Hero() {
  const reduce = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);

  // Pointer position becomes two CSS variables; no React re-render per mouse move.
  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const el = sceneRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  }

  // The page's one orchestrated moment: the intro settles in once on load.
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.11 } } };
  const item: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.7, ease: "easeOut" } },
  };

  // EDIT: HOME SECTION — copy, button labels, and scene are controlled below / in data/site.ts.
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden md:items-center"
    >
      <div ref={sceneRef} className="absolute inset-0 -z-10">
        <HeroScene />
        {/* Keep the copy readable and melt the scene into the page below */}
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-transparent md:bg-gradient-to-r md:from-night/90 md:via-night/35 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full px-6 pb-32 pt-28 sm:px-10 md:pb-16 md:pl-10 md:pr-28 lg:pl-16 lg:pr-32"
      >
        <div className="max-w-2xl">
          <motion.p variants={item} className="font-serif text-2xl italic text-bloom sm:text-3xl">
            {"Hello, I’m"}
          </motion.p>
          <motion.h1
            variants={item}
            id="home-title"
            className="mt-2 text-6xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl"
          >
            {site.nameParts[0]}
            <br />
            {site.nameParts[1]}
          </motion.h1>
          <motion.p variants={item} className="mt-5 font-serif text-2xl text-fg/90 sm:text-3xl">
            {site.role}
          </motion.p>
          <motion.p variants={item} className="mt-5 max-w-md text-base leading-relaxed text-dim sm:text-lg">
            {site.intro}
          </motion.p>
          <motion.p variants={item} className="mt-4 text-xs font-medium tracking-[0.12em] text-bloom/90 sm:text-sm">
            {site.tagline}
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              Explore My Work
              <ArrowRight size={16} aria-hidden />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact me
              <Mail size={16} aria-hidden />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
