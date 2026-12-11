"use client";
import { useEffect, useState } from "react";
import { Send, Phone, Facebook, MessageCircle, User, BookOpen } from "lucide-react";
import { SITE, PHONE_DISPLAY } from "@/lib/site";

const classes = ["O Level", "A Level", "Aga Khan Board (AKU-EB)", "Karachi Board (Sindh)"];
const subjects = ["Physics", "Chemistry", "Mathematics", "Biology"];

type Errors = Partial<Record<"name" | "phone" | "level", string>>;

export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", level: "", subject: [] as string[], message: "" });
  const [err, setErr] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const h = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (v) setF((p) => ({ ...p, level: v }));
    };
    window.addEventListener("select-course", h);
    return () => window.removeEventListener("select-course", h);
  }, []);

  const toggle = (s: string) =>
    setF((p) => ({ ...p, subject: p.subject.includes(s) ? p.subject.filter((x) => x !== s) : [...p.subject, s] }));

  function validate(): Errors {
    const e: Errors = {};
    if (f.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[+\d][\d\s-]{8,15}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number, e.g. 0333 1234567.";
    if (!f.level) e.level = "Please select your class / board.";
    return e;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) return;
    const text = [
      "Assalam o Alaikum! New enquiry from website:",
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Class / Board: ${f.level}`,
      `Subjects: ${f.subject.length ? f.subject.join(", ") : "Not selected"}`,
      f.message.trim() ? `Message: ${f.message.trim()}` : "",
      "I want to book a free demo class.",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field = "min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-base outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";

  return (
    <section id="contact" className="bg-brand-light py-12 sm:py-16">
      <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="tag">Contact</span>
          <h2 className="mt-2 text-3xl font-black text-navy-900 sm:text-4xl">Book Your Free Demo Class</h2>
          <p className="mt-3 max-w-md text-slate-700">
            Fill in the form. Your details open in WhatsApp, and Sir Hussain&apos;s team will reply to you directly.
          </p>
          <ul className="mt-6 space-y-3">
            <li><a href={`tel:+${SITE.whatsappNumber}`} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-card transition hover:-translate-y-0.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white"><Phone className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-xs text-slate-500">Call us</span><span className="font-bold">{PHONE_DISPLAY}</span></span>
            </a></li>
            <li><a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-card transition hover:-translate-y-0.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-500 text-white"><MessageCircle className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-xs text-slate-500">WhatsApp</span><span className="font-bold">{PHONE_DISPLAY}</span></span>
            </a></li>
            <li><a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-card transition hover:-translate-y-0.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] text-white"><Facebook className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-xs text-slate-500">Facebook</span><span className="font-bold">Sir Hussain Coaching Center</span></span>
            </a></li>
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold"><User className="h-4 w-4 text-brand" aria-hidden /> Student name *</label>
              <input id="name" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })}
                aria-invalid={!!err.name} aria-describedby={err.name ? "name-err" : undefined} placeholder="Your full name" className={field} />
              {err.name && <p id="name-err" role="alert" className="mt-1 text-sm text-red-600">{err.name}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold"><Phone className="h-4 w-4 text-brand" aria-hidden /> Phone number *</label>
              <input id="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })}
                aria-invalid={!!err.phone} aria-describedby={err.phone ? "phone-err" : undefined} placeholder="0333 1234567" className={field} />
              {err.phone && <p id="phone-err" role="alert" className="mt-1 text-sm text-red-600">{err.phone}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="level" className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold"><BookOpen className="h-4 w-4 text-brand" aria-hidden /> Class / Board *</label>
            <select id="level" value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })}
              aria-invalid={!!err.level} aria-describedby={err.level ? "level-err" : undefined} className={field}>
              <option value="">Select class / board</option>
              {classes.map((c) => <option key={c}>{c}</option>)}
            </select>
            {err.level && <p id="level-err" role="alert" className="mt-1 text-sm text-red-600">{err.level}</p>}
          </div>

          <fieldset className="mt-4">
            <legend className="mb-1.5 text-sm font-semibold">Subjects</legend>
            <div className="flex flex-wrap gap-2">
              {subjects.map((s) => {
                const on = f.subject.includes(s);
                return (
                  <label key={s} className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border-2 px-4 text-sm font-semibold transition focus-within:ring-4 focus-within:ring-brand/20 ${on ? "border-navy bg-navy text-white" : "border-slate-300 bg-white hover:border-brand"}`}>
                    <input type="checkbox" checked={on} onChange={() => toggle(s)} className="sr-only" />
                    {s}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-4">
            <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Message (optional)</label>
            <textarea id="message" rows={3} maxLength={500} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })}
              placeholder="Preferred timing, questions…" className={`${field} py-3`} />
          </div>

          <button type="submit" className="btn-sun mt-5 w-full text-lg">
            <Send className="h-5 w-5" aria-hidden /> Send on WhatsApp
          </button>
          <p className="mt-3 text-center text-sm text-slate-500" aria-live="polite">
            {sent ? "WhatsApp opened. Just press send there. If it did not open, call us on " + PHONE_DISPLAY + "." : "Your message opens in WhatsApp. Nothing is sent until you press send."}
          </p>
        </form>
      </div>
    </section>
  );
}
