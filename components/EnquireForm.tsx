"use client";

import { useState } from "react";

const field =
  "w-full bg-white/80 border border-se-border rounded-md px-4 py-3 font-body text-[0.95rem] text-se-text placeholder:text-se-muted/60 focus:outline-none focus:border-se-accent focus:ring-1 focus:ring-se-accent/40 transition";
const labelCls =
  "block font-body text-[0.62rem] uppercase tracking-[0.16em] text-se-muted mb-2";

export default function EnquireForm() {
  const [f, setF] = useState({ name: "", email: "", when: "", length: "", message: "" });
  const upd =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Enquiry about a stay${f.name ? ` — ${f.name}` : ""}`
    );
    const lines: string[] = [];
    if (f.name) lines.push(`Name: ${f.name}`);
    if (f.when) lines.push(`Thinking of coming: ${f.when}`);
    if (f.length) lines.push(`How long: ${f.length}`);
    lines.push("", f.message || "(a little about me and what draws me here)");
    if (f.email) lines.push("", `Reply to: ${f.email}`);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:bookings@shanti.earth?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="text-left space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor="en-name">Your name</label>
          <input id="en-name" className={field} value={f.name} onChange={upd("name")} placeholder="Who you are" />
        </div>
        <div>
          <label className={labelCls} htmlFor="en-email">Email</label>
          <input id="en-email" type="email" className={field} value={f.email} onChange={upd("email")} placeholder="So we can reply" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor="en-when">When you might come</label>
          <input id="en-when" className={field} value={f.when} onChange={upd("when")} placeholder="Rough dates or season" />
        </div>
        <div>
          <label className={labelCls} htmlFor="en-length">How long</label>
          <input id="en-length" className={field} value={f.length} onChange={upd("length")} placeholder="A few weeks? A month?" />
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="en-message">A little about you</label>
        <textarea
          id="en-message"
          rows={4}
          className={`${field} resize-none`}
          value={f.message}
          onChange={upd("message")}
          placeholder="What draws you here, and anything we should know: dietary needs, mobility, children, questions."
        />
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 font-body font-medium text-[0.95rem] tracking-wide text-white bg-se-accent hover:bg-se-accent-hover px-9 py-3.5 rounded-full transition-colors duration-300"
      >
        Send your enquiry
        <span className="text-white/80">→</span>
      </button>
      <p className="font-body text-se-muted text-[0.82rem] leading-relaxed">
        This opens your own email to <span className="text-se-text">bookings@shanti.earth</span> with the details filled in. Nothing is sent automatically, and someone replies personally, usually within a few days.
      </p>
    </form>
  );
}
