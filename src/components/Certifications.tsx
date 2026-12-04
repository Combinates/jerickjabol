import Image from "next/image";
import { ExternalLink, FileDown, Award } from "lucide-react";
import { Section } from "./Section";

// EDIT: Add future credentials by adding another certificate card here.
export function Certifications() {
  return <Section id="certifications" title="Certifications" intro="Courses and credentials that support my continued learning.">
    <article className="glass grid gap-6 overflow-hidden rounded-3xl p-4 sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <a href="/certifications/javascript-essentials-1.pdf" target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-2xl border border-line/30 bg-white transition-colors hover:border-bloom/60" aria-label="Open JavaScript Essentials 1 certificate in a new tab">
        <Image src="/certifications/javascript-essentials-1-preview.png" alt="Cisco Networking Academy JavaScript Essentials 1 certificate awarded to Jerick Jabol" width={1680} height={1138} className="h-auto w-full object-contain" />
        <span className="absolute bottom-3 right-3 rounded-full bg-night/80 px-3 py-2 text-xs text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">Open certificate <ExternalLink size={12} className="ml-1 inline" /></span>
      </a>
      <div className="px-1 py-2">
        <span className="inline-flex items-center gap-2 text-sm text-bloom"><Award size={16} /> Cisco Networking Academy</span>
        <h3 className="mt-3 font-serif text-3xl">JavaScript Essentials 1</h3>
        <p className="mt-3 leading-relaxed text-dim">Successfully completed through the Cisco Networking Academy program.</p>
        <dl className="mt-6 space-y-3 border-t border-line/20 pt-5 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-dim">Issued to</dt><dd className="text-right text-fg">Jerick Jabol</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-dim">Completion date</dt><dd className="text-right text-fg">23 May 2026</dd></div>
          <div className="flex flex-col gap-1"><dt className="text-dim">Certificate ID</dt><dd className="break-all text-xs text-fg">b9117204-b801-4098-8a8c-dd775388aa45</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn-primary" href="/certifications/javascript-essentials-1.pdf" target="_blank" rel="noopener noreferrer">View certificate <ExternalLink size={15} /></a>
          <a className="btn-ghost" href="/certifications/javascript-essentials-1.pdf" download="Jerick-Jabol-JavaScript-Essentials-1.pdf">Download PDF <FileDown size={15} /></a>
        </div>
      </div>
    </article>
  </Section>;
}
