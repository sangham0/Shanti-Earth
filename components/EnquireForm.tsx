"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

const EMAIL = "shantifarmsandcamping@gmail.com";
const WHATSAPP = "918903109993";
// Formsubmit relays the enquiry to EMAIL with no backend of our own. The AJAX
// endpoint is CORS-enabled and returns JSON, so we stay on the page.
const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const field =
  "w-full bg-white/80 border border-se-border rounded-md px-4 py-3 font-body text-[0.95rem] text-se-text placeholder:text-se-muted/60 focus:outline-none focus:border-se-accent focus:ring-1 focus:ring-se-accent/40 transition";
const labelCls =
  "block font-body text-[0.62rem] uppercase tracking-[0.16em] text-se-muted mb-2";

type Status = "idle" | "sending" | "sent" | "error";

export default function EnquireForm() {
  const [f, setF] = useState({
    name: "",
    email: "",
    when: "",
    length: "",
    count: "",
    message: "",
  });
  const [hp, setHp] = useState(""); // honeypot — humans never fill this
  const [status, setStatus] = useState<Status>("idle");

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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    // Bot tripped the honeypot: pretend success, send nothing.
    if (hp) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: f.name,
          email: f.email, // Formsubmit sets reply-to from this field
          "Thinking of coming": f.when,
          "How long": f.length,
          "How many": f.count,
          message: f.message,
          _subject: `Enquiry about a stay${f.name ? ` — ${f.name}` : ""}`,
          _template: "table",
          _captcha: "false",
          _honey: hp,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data?.success === "true" || data?.success === true);
      setStatus(ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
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

  if (status === "sent") {
    return (
      <div className="text-center py-8">
        <p className="font-display italic text-se-text text-[1.9rem] leading-tight mb-3">
          Thank you.
        </p>
        <p className="font-body font-light text-se-muted text-[0.95rem] leading-[1.8] max-w-sm mx-auto mb-7">
          Your enquiry is on its way. Someone will read it and reply personally,
          usually within a few days. If it is easier, you are always welcome to
          message us on WhatsApp.
        </p>
        <button
          type="button"
          onClick={whatsapp}
          className="inline-flex items-center justify-center gap-2 font-body font-medium text-[0.95rem] tracking-wide text-se-sage border border-se-sage/40 hover:bg-se-sage hover:text-white px-7 py-3 rounded-full transition-colors duration-300"
        >
          <MessageCircle size={17} strokeWidth={1.8} />
          Message on WhatsApp
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="text-left space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor="en-name">Your name</label>
          <input id="en-name" required className={field} value={f.name} onChange={upd("name")} placeholder="Who you are" />
        </div>
        <div>
          <label className={labelCls} htmlFor="en-email">Email</label>
          <input id="en-email" type="email" required className={field} value={f.email} onChange={upd("email")} placeholder="So we can reply" />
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
          required
          className={`${field} resize-none`}
          value={f.message}
          onChange={upd("message")}
          placeholder="What draws you here, and anything we should know: dietary needs, mobility, children, questions."
        />
      </div>

      {/* Honeypot: kept off-screen, never seen or filled by a person */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            value={hp}
            onChange={(e) => setHp(e.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 font-body font-medium text-[0.95rem] tracking-wide text-white bg-se-accent hover:bg-se-accent-hover px-9 py-3.5 rounded-full transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "sending" ? "Sending…" : "Send your enquiry"}
          {status !== "sending" && <span className="text-white/80">→</span>}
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

      {status === "error" && (
        <p className="font-body text-se-accent text-[0.85rem] leading-relaxed">
          Something went wrong sending that. Please try once more, or write to us
          directly at{" "}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-2">{EMAIL}</a>{" "}
          or on WhatsApp.
        </p>
      )}

      <p className="font-body text-se-muted text-[0.82rem] leading-relaxed">
        <span className="text-se-text">Send your enquiry</span> delivers it
        straight to our inbox; WhatsApp opens a message instead. Either way,
        someone reads it and replies personally, usually within a few days.
      </p>
    </form>
  );
}
