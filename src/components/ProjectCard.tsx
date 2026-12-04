import type { Project } from "@/data/projects";
import { ProjectArt } from "./ProjectArt";
import { ProjectLinks } from "./ProjectLinks";
import { TechTags } from "./TechTags";

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const featured = index === 0;

  return (
    <article className="glass group relative flex h-full flex-col rounded-3xl p-3 transition-colors duration-300 focus-within:border-bloom/60 hover:border-bloom/50">
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-2xl ${
          featured ? "lg:aspect-auto lg:min-h-[320px] lg:flex-1" : ""
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none">
          <ProjectArt
            title={project.title}
            image={project.image}
            variant={index}
            sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          />
        </div>
        {project.placeholder && (
          <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs text-fg">Placeholder</span>
        )}
      </div>

      <div className="flex flex-col gap-3 px-3 pb-3 pt-5">
        <h3 className={featured ? "text-3xl" : "text-2xl"}>
          {/* The ::after stretches this button over the whole card so the card is one big target */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="rounded-md text-left after:absolute after:inset-0 after:rounded-3xl after:content-['']"
          >
            {project.title}
          </button>
        </h3>
        <p className="text-sm leading-relaxed text-dim">{project.summary}</p>
        <TechTags tech={project.tech} />
        <div className="relative z-10 flex flex-wrap items-center gap-x-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
