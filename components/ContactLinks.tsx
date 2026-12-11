"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/site";

const pill =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-[15px] transition-colors active:bg-black/[0.05]";

/** Email (tap to copy, with a mailto beside it), LinkedIn and GitHub. */
export default function ContactLinks({
  labels = { copy: "Copy email address", copied: "Copied", email: "Email me" },
}: {
  labels?: { copy: string; copied: string; email: string };
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copy} aria-label={`${labels.copy}: ${contact.email}`} className={`${pill} border-line-strong bg-card text-text hover:bg-black/[0.04]`}>
          {copied ? (
            <Check className="h-4 w-4 text-[#1f9d55]" strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-text-3" strokeWidth={1.8} aria-hidden="true" />
          )}
          {copied ? labels.copied : <span dir="ltr">{contact.email}</span>}
        </button>
        <a href={`mailto:${contact.email}`} className={`${pill} border-line bg-card text-text-2 hover:text-text`}>
          {labels.email}
        </a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer" className={`${pill} border-line bg-card text-text-2 hover:text-text`}>
          LinkedIn
        </a>
        <a href={contact.github} target="_blank" rel="noreferrer" className={`${pill} border-line bg-card text-text-2 hover:text-text`}>
          GitHub
        </a>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
