import { skillCategories } from "@/data/skills";
import { Section } from "./Section";
import { TechIcon } from "./TechIcon";

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="The tools I use and am still learning.">
      <div className="glass divide-y divide-line/15 rounded-3xl px-6 sm:px-10">
        {skillCategories.map((category) => (
          <div key={category.title} className="grid gap-5 py-8 md:grid-cols-[240px_1fr] md:items-center">
            <h3 className="text-xl">{category.title}</h3>
            {category.skills.length > 0 ? (
              <ul className="flex flex-wrap gap-x-10 gap-y-5">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="group flex items-center gap-3">
                    {skill.icon ? <TechIcon name={skill.icon} /> : <span className="grid h-6 w-6 place-items-center rounded-md border border-line/30 text-[10px] text-dim">{skill.name.slice(0, 2).toUpperCase()}</span>}
                    <span className="text-sm text-fg">{skill.name}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-dim">Nothing listed yet. Add skills in src/data/skills.ts.</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
