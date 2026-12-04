"use client";

import { useState } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";

const resumePath = "/resume/jerick-jabol-resume.pdf";

// EDIT: Replace the PDF at public/resume/jerick-jabol-resume.pdf to update the resume.
export function ResumeViewer() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="mt-8 flex flex-wrap gap-3">
      <button type="button" onClick={() => setOpen(true)} className="btn-primary"><FileText size={16} /> View my resume</button>
      <a className="btn-ghost" href={resumePath} target="_blank" rel="noopener noreferrer">Open in new tab <ExternalLink size={15} /></a>
      <a className="btn-ghost" href={resumePath} download="Jerick-Jabol-Resume.pdf">Download PDF <Download size={15} /></a>
    </div>
    {open && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-night/80 p-3 backdrop-blur-md sm:p-6" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="resume-dialog-title" className="glass flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl">
        <header className="flex items-center justify-between gap-3 border-b border-line/20 px-4 py-3 sm:px-6">
          <h3 id="resume-dialog-title" className="font-serif text-xl">Jerick Jabol — Resume</h3>
          <div className="flex items-center gap-2">
            <a href={resumePath} target="_blank" rel="noopener noreferrer" className="btn-ghost min-h-9 px-3 text-xs">New tab <ExternalLink size={13} /></a>
            <a href={resumePath} download="Jerick-Jabol-Resume.pdf" className="btn-ghost min-h-9 px-3 text-xs">Download <Download size={13} /></a>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close resume" className="glass grid h-9 w-9 place-items-center rounded-full"><X size={17} /></button>
          </div>
        </header>
        <iframe title="Jerick Jabol resume PDF" src={resumePath} className="min-h-0 flex-1 bg-white" />
      </section>
    </div>}
  </>;
}
