import type { IconType } from "react-icons";
import { FaGithub, FaJava } from "react-icons/fa";
import { SiCplusplus, SiJavascript, SiNextdotjs, SiPython, SiTypescript } from "react-icons/si";
import type { IconKey } from "@/data/skills";

// EDIT: ICON REGISTRY — add a new icon here if you add a new IconKey in data/skills.ts.
const registry: Record<IconKey, { Icon: IconType; brand: string }> = {
  javascript: { Icon: SiJavascript, brand: "#F7DF1E" },
  python: { Icon: SiPython, brand: "#4B8BBE" },
  java: { Icon: FaJava, brand: "#E76F00" },
  cplusplus: { Icon: SiCplusplus, brand: "#659AD2" },
  nextjs: { Icon: SiNextdotjs, brand: "rgb(var(--fg))" },
  github: { Icon: FaGithub, brand: "rgb(var(--fg))" },
  typescript: { Icon: SiTypescript, brand: "#3178C6" },
};

export function TechIcon({ name, size = 24 }: { name: IconKey; size?: number }) {
  const { Icon, brand } = registry[name];
  return (
    <span aria-hidden className="inline-flex text-dim transition-colors duration-200 group-hover:text-[var(--brand)]" style={{ "--brand": brand } as React.CSSProperties}>
      <Icon size={size} />
    </span>
  );
}