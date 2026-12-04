"use client";

import { Cpu, FolderGit2, Home, Mail, User, Award } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { navIds, site } from "@/data/site";
import type { NavId } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ThemeToggle } from "./ThemeToggle";

// EDIT: Add one icon for each NavId in src/data/site.ts.
const icons: Record<NavId, LucideIcon> = {
  home: Home, about: User, skills: Cpu, projects: FolderGit2,
  certifications: Award, contact: Mail
};

// The petal is the active-section signature; it remains part of the glass dock.
function PetalMark({ active }: { active: boolean }) {
  return <svg viewBox="0 0 24 24" className={`h-3 w-3 transition-transform duration-300 ${active ? "scale-110" : "opacity-65 group-hover:scale-110"}`} aria-hidden>
    <path d="M12 2C17 7 18 14 12 22C6 14 7 7 12 2Z" transform="rotate(35 12 12)" fill={active ? "rgb(var(--bloom))" : "none"} stroke="rgb(var(--bloom))" strokeWidth="1.6" />
  </svg>;
}

export function Navigation() {
  const active = useActiveSection(navIds);
  return <>
    {/* EDIT: Small brand mark at top-left; independent of the navigation dock. */}
    <a href="#home" aria-label={`${site.name}, back to top`} className="glass fixed left-4 top-4 z-50 grid h-11 w-11 place-items-center rounded-full font-serif text-base font-semibold text-fg transition-colors hover:border-bloom/60 hover:text-bloom md:left-5 md:top-5">{site.initials}</a>
    <ThemeToggle className="fixed right-4 top-4 z-50 md:right-5 md:top-5" />

    {/* DESKTOP: compact iOS-inspired liquid-glass dock, fixed on the RIGHT. */}
    <nav aria-label="Primary" className="liquid-nav fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 md:block md:right-5">
      <ul className="flex flex-col items-center gap-1">
        {site.nav.map((item) => {
          const Icon = icons[item.id]; const isActive = active === item.id;
          return <li key={item.id} className="w-full">
            <a href={`#${item.id}`} aria-current={isActive ? "location" : undefined} aria-label={item.label}
              className={`group relative flex min-h-[54px] w-[76px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-all duration-300 ${isActive ? "liquid-nav-active" : "text-dim hover:bg-white/10 hover:text-fg"}`}>
              <span className={`grid h-5 w-5 place-items-center transition-transform duration-300 ${isActive ? "-translate-y-0.5" : "group-hover:-translate-y-0.5"}`}><Icon size={18} strokeWidth={1.65} aria-hidden /></span>
              <span className="text-[9px] leading-tight tracking-wide">{item.label}</span>
              <span className={`absolute right-1 top-1 transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}><PetalMark active={isActive} /></span>
            </a>
          </li>;
        })}
      </ul>
      <div className="liquid-nav-shine" aria-hidden />
    </nav>

    {/* MOBILE: compact bottom dock; labels are shortened only to fit small screens. */}
    <nav aria-label="Primary" className="liquid-mobile-nav fixed inset-x-2 bottom-2 z-40 pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-6">
        {site.nav.map((item) => {
          const Icon = icons[item.id]; const isActive = active === item.id;
          const label = item.id === "certifications" ? "Certs" : item.label;
          return <li key={item.id}>
            <a href={`#${item.id}`} aria-current={isActive ? "location" : undefined} aria-label={item.label}
              className={`relative flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl text-[9px] transition-colors ${isActive ? "text-fg" : "text-dim"}`}>
              <Icon size={18} strokeWidth={1.7} aria-hidden />{label}
              {isActive && <span className="absolute right-1 top-1"><PetalMark active /></span>}
            </a>
          </li>;
        })}
      </ul>
    </nav>
  </>;
}
