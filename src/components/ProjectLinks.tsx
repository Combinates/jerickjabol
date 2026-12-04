import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";

const linkClass =
  "inline-flex min-h-[44px] items-center gap-2 rounded-[3px] text-sm text-dim transition-colors hover:text-bloom";

/** Renders only the links a project actually has. */
export function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.demo) {
    return <span className="text-sm text-dim">Links coming soon</span>;
  }
  return (
    <>
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <FaGithub size={16} aria-hidden />
          <span>
            Code<span className="sr-only"> for {project.title} on GitHub</span>
          </span>
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <ExternalLink size={16} aria-hidden />
          <span>
            Live demo<span className="sr-only"> of {project.title}</span>
          </span>
        </a>
      )}
    </>
  );
}
