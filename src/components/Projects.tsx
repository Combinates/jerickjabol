"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Section } from "./Section";

// EDIT: PROJECT GRID — add/remove project entries in src/data/projects.ts.
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const selectedIndex = selected ? Math.max(0, projects.findIndex((p) => p.slug === selected.slug)) : 0;

  return (
    <Section id="projects" title="Projects" intro="Select a project to read more about it.">
      {projects.length === 0 ? (
        <p className="text-dim">No projects yet. Add one in src/data/projects.ts.</p>
      ) : (
        // The first project is the large one; the rest tile around it.
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.slug} className={i === 0 ? "md:col-span-2 lg:row-span-2" : ""}>
              <ProjectCard project={project} index={i} onOpen={setSelected} />
            </li>
          ))}
        </ul>
      )}
      <AnimatePresence>
        {selected && <ProjectModal key={selected.slug} project={selected} index={selectedIndex} onClose={close} />}
      </AnimatePresence>
    </Section>
  );
}
