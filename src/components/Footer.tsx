import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-line/15 px-6 pb-28 pt-10 sm:px-10 md:pb-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-serif text-lg">{site.name}</p>
          <p className="text-sm text-dim">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
        <SocialLinks />
        <p className="font-serif text-lg italic text-bloom">{site.tagline}</p>
      </div>
    </footer>
  );
}
