"use client";

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { site } from "@/data/site";
import { Section } from "./Section";
import { SocialLinks } from "./SocialLinks";

export function Contact() {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Email address copied.");
    } catch {
      setStatus(`Copy failed. My email is ${site.email}.`);
    }
    window.setTimeout(() => setStatus(""), 3000);
  }

  // No backend needed: the form composes an email in the visitor's own mail app.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app. If nothing happens, copy my address and write to me directly.");
  }

  const copied = status === "Email address copied.";

  return (
    <Section id="contact" title="Say hello" intro="Have a project in mind, or just want to connect? Send me a message." className="md:min-h-[80vh]">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <button type="button" onClick={copyEmail} className="btn-ghost max-w-full">
            <span className="truncate">{site.email}</span>
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            <span className="sr-only">Copy email address</span>
          </button>
          <div className="mt-8">
            <SocialLinks showLabels />
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass space-y-5 rounded-3xl p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-dim">
                Name
              </label>
              <input id="name" name="name" type="text" required autoComplete="name" className="field" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-dim">
                Email
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" className="field" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-dim">
              Message
            </label>
            <textarea id="message" name="message" required rows={5} className="field resize-y" />
          </div>
          <button type="submit" className="btn-primary">
            Send message
            <Send size={16} aria-hidden />
          </button>
        </form>
      </div>
      <p role="status" aria-live="polite" className="mt-6 min-h-[1.25rem] text-sm text-dim">
        {status}
      </p>
    </Section>
  );
}
