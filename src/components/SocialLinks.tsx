import { Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { site } from "@/data/site";

const linkClass = "inline-flex min-h-[44px] items-center gap-3 rounded-full text-dim transition-colors hover:text-bloom";

// EDIT: SOCIAL LINKS are controlled from src/data/site.ts.
export function SocialLinks({ showLabels = false }: { showLabels?: boolean }) {
  const items = [
    { label: "GitHub", href: site.socials.github, icon: <FaGithub size={20} aria-hidden />, external: true },
    ...(site.socials.linkedin ? [{ label: "LinkedIn", href: site.socials.linkedin, icon: <span aria-hidden>in</span>, external: true }] : []),
    { label: "Email", href: `mailto:${site.email}`, icon: <Mail size={20} aria-hidden />, external: false },
  ];
  return (
    <ul className={showLabels ? "flex flex-col gap-1" : "flex items-center gap-1"}>
      {items.map((item) => (
        <li key={item.label}>
          <a href={item.href} aria-label={showLabels ? undefined : item.label} title={showLabels ? undefined : item.label}
            className={`${linkClass} ${showLabels ? "" : "min-w-[44px] justify-center"}`}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {item.icon}{showLabels && <span className="text-sm">{item.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
