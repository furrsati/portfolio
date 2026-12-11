"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const modes = [
  ["build", "A system to build"],
  ["hire", "A role to fill"],
] as const;

type Mode = (typeof modes)[number][0];
type State = "idle" | "sending" | "sent" | "error";

// 16px text everywhere so iOS never zooms into a field.
const field =
  "w-full rounded-2xl border border-line bg-white/[0.03] px-4 text-[16px] text-text outline-none transition-colors placeholder:text-text-3 focus:border-white/30 focus:bg-white/[0.05] aria-[invalid=true]:border-[#ff8a7a]/70";

export default function ContactForm() {
  const [mode, setMode] = useState<Mode>("build");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState<"email" | "message" | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const email = (data.email ?? "").trim();
    const message = (data.message ?? "").trim();

    if (!EMAIL_RE.test(email)) {
      setInvalid("email");
      setError(email ? "That email doesn’t look right. Check it so I can reply." : "Add your email so I can reply.");
      setState("error");
      (form.elements.namedItem("email") as HTMLInputElement | null)?.focus();
      return;
    }
    if (!message) {
      setInvalid("message");
      setError("Tell me what has to work, even one line.");
      setState("error");
      (form.elements.namedItem("message") as HTMLTextAreaElement | null)?.focus();
      return;
    }

    setInvalid(null);
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, mode }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setError(`It didn’t send. Email me at ${contact.email} and I’ll reply from there.`);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-center">
        <p className="text-[28px] font-semibold tracking-[-0.02em]">Thank you. It’s with me.</p>
        <p className="mt-3 text-[17px] text-text-2">I’ll reply to the email you gave within a working day.</p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-6 inline-flex h-11 items-center self-start text-[15px] text-text-2 underline underline-offset-4 hover:text-text"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <fieldset>
        <legend className="mb-2 text-[14px] text-text-2">What is it about?</legend>
        <div className="grid grid-cols-2 gap-1 rounded-full border border-line p-1">
          {modes.map(([key, label]) => (
            <label
              key={key}
              className={`flex h-10 cursor-pointer items-center justify-center rounded-full text-[15px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-white ${
                mode === key ? "bg-text text-black" : "text-text-2 hover:text-text"
              }`}
            >
              <input type="radio" name="mode-choice" value={key} checked={mode === key} onChange={() => setMode(key)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2 text-[14px] text-text-2">
        Your name
        <input name="name" autoComplete="name" className={`${field} h-12`} />
      </label>
      <label className="flex flex-col gap-2 text-[14px] text-text-2">
        Email
        <input
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          aria-invalid={invalid === "email"}
          aria-describedby={invalid === "email" ? "contact-error" : undefined}
          className={`${field} h-12`}
        />
      </label>
      <label className="flex flex-col gap-2 text-[14px] text-text-2">
        {mode === "build" ? "What has to work?" : "The role"}
        <textarea
          name="message"
          rows={5}
          required
          aria-invalid={invalid === "message"}
          aria-describedby={invalid === "message" ? "contact-error" : undefined}
          placeholder={
            mode === "build"
              ? "The workflow, the system, or the one thing that can’t fail."
              : "Role, team, remote or on-site, and a link if you have one."
          }
          className={`${field} resize-y py-3 leading-relaxed`}
        />
      </label>
      {/* Bots fill hidden fields; people never see this one. */}
      <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <p id="contact-error" role="alert" className="min-h-[1.5em] text-[14px] text-[#ff8a7a]">
        {state === "error" ? error : ""}
      </p>

      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex h-12 items-center justify-center rounded-full bg-text px-6 text-[16px] font-medium text-black transition-opacity hover:opacity-90 active:opacity-80 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
