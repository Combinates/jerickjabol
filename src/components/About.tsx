import Image from "next/image";
import { site } from "@/data/site";
import { BlossomMark } from "./BlossomMark";
import { ResumeViewer } from "./ResumeViewer";
import { Section } from "./Section";

// EDIT: ABOUT SECTION — update the text and quick facts in src/data/site.ts.
export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <p className="font-serif text-4xl italic leading-tight text-bloom sm:text-5xl">{site.about.quote}</p>
          <div className="glass relative mt-10 aspect-[3/4] w-48 overflow-hidden rounded-[2rem] border border-white/25 p-2 shadow-2xl sm:w-56">
            {site.avatar ? (
              <Image src={site.avatar} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 640px) 224px, 192px" className="rounded-[1.55rem] object-cover object-top" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-[1.55rem]">
                <BlossomMark className="h-20 w-20" />
                <span className="text-[9px] tracking-widest text-dim">ADD PHOTO</span>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-2xl">
          <div className="space-y-5 text-lg leading-relaxed text-fg/90">
            {site.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 grid gap-6 border-t border-line/20 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {site.about.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-dim">{f.label}</dt>
                <dd className="mt-1 font-medium text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
          <ResumeViewer />
        </div>
      </div>
    </Section>
  );
}
