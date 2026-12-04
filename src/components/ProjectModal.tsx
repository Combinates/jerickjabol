"use client";

import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { useDialog } from "@/hooks/useDialog";
import { ProjectArt } from "./ProjectArt";
import { ProjectLinks } from "./ProjectLinks";
import { TechTags } from "./TechTags";

export function ProjectModal({
  project,
  index,
  onClose,
}: {
  project: Project;
  index: number;
  onClose: () => void;
}) {
  const ref = useDialog<HTMLDivElement>(onClose);
  const reduce = useReducedMotion();
  const t = reduce ? { duration: 0 } : { duration: 0.24, ease: "easeOut" as const };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={t}
    >
      <div className="absolute inset-0 bg-night/75 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        tabIndex={-1}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line/25 bg-dusk sm:rounded-3xl"
        initial={{ opacity: 0, y: reduce ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : 20 }}
        transition={t}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="glass absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full text-fg hover:text-bloom"
        >
          <X size={20} aria-hidden />
        </button>

        <div className="relative m-3 aspect-[16/9] overflow-hidden rounded-2xl">
          <ProjectArt title={project.title} image={project.image} variant={index} sizes="672px" />
        </div>
        {project.images && project.images.length > 0 && (
          <div className="grid grid-cols-2 gap-3 px-6 sm:px-8">
            {project.images.filter((src) => src !== project.image).map((src, imageIndex) => (
              <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-line/25 bg-night/30">
                <Image src={src} alt={`${project.title} screenshot ${imageIndex + 1}`} fill sizes="(min-width: 640px) 300px, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </a>
            ))}
          </div>
        )}

        <div className="space-y-6 px-6 pb-8 pt-3 sm:px-8">
          <div>
            <h3 id="project-dialog-title" className="text-3xl">
              {project.title}
            </h3>
            {project.placeholder && (
              <p className="mt-2 text-sm text-dim">Placeholder content. Replace it in src/data/projects.ts.</p>
            )}
          </div>
          <p className="leading-relaxed text-fg/90">{project.details}</p>
          <TechTags tech={project.tech} />
          <div className="flex flex-wrap items-center gap-x-6 border-t border-line/20 pt-4">
            <ProjectLinks project={project} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
