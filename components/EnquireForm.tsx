"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

const EMAIL = "shantifarmsandcamping@gmail.com";
const WHATSAPP = "918903109993";

const field =
  "w-full bg-white/80 border border-se-border rounded-md px-4 py-3 font-body text-[0.95rem] text-se-text placeholder:text-se-muted/60 focus:outline-none focus:border-se-accent focus:ring-1 focus:ring-se-accent/40 transition";
const labelCls =
  "block font-body text-[0.62rem] uppercase tracking-[0.16em] text-se-muted mb-2";

export default function EnquireForm() {
  const [f, setF] = useState({
    name: "",
    email: "",
    when: "",
    length: "",
    count: "",
    message: "",
  });
  const upd =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  const compose = () => {
    const lines: string[] = [];
    if (f.name) lines.push(`Name: ${f.name}`);
    if (f.when) lines.push(`Thinking of coming: ${f.when}`);
    if (f.length) lines.push(`How long: ${f.length}`);
    if (f.count) lines.push(`How many: ${f.count}`);
    lines.push("", f.message || "(a little about me and what draws me here)");
    if (f.email) lines.push("", `Reply to: ${f.email}`);
    return lines.join("\n");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Enquiry about a stay${f.name ? ` — ${f.name}` : ""}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(
      compose()
    )}`;
  };

  const whatsapp = () => {
    const text = encodeURIComponent(
      `Enquiry about a stay at Shanti Earth\n\n${compose()}`
    );
    window.open(
      `https://wa.me/${WHATSAPP}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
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
      <div className="grid sm:grid-cols-3 gap-5">
        <div>
          <label className={labelCls} htmlFor="en-when">When you might come</label>
          <input id="en-when" className={field} value={f.when} onChange={upd("when")} placeholder="Rough dates or season" />
        </div>
        <div>
          <label className={labelCls} htmlFor="en-length">How long</label>
          <input id="en-length" className={field} value={f.length} onChange={upd("length")} placeholder="A few weeks? A month?" />
        </div>
        <div>
          <label className={labelCls} htmlFor="en-count">How many of you</label>
          <input id="en-count" className={field} value={f.count} onChange={upd("count")} placeholder="Just you? A couple?" />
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
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 font-body font-medium text-[0.95rem] tracking-wide text-white bg-se-accent hover:bg-se-accent-hover px-9 py-3.5 rounded-full transition-colors duration-300"
        >
          Send your enquiry
          <span className="text-white/80">→</span>
        </button>
        <button
          type="button"
          onClick={whatsapp}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body font-medium text-[0.95rem] tracking-wide text-se-sage border border-se-sage/40 hover:bg-se-sage hover:text-white px-7 py-3.5 rounded-full transition-colors duration-300"
        >
          <MessageCircle size={17} strokeWidth={1.8} />
          Message on WhatsApp
        </button>
      </div>
      <p className="font-body text-se-muted text-[0.82rem] leading-relaxed">
        The first opens your own email to <span className="text-se-text">{EMAIL}</span> with the details filled in; the second opens WhatsApp. Nothing is sent automatically, and someone replies personally, usually within a few days.
      </p>
    </form>
  );
}
