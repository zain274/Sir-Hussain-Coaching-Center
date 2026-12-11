"use client";
import { useState } from "react";
import { ChevronDown, Menu, X, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { SITE, waLink } from "@/lib/site";

const links: { label: string; href: string; caret?: boolean; external?: boolean }[] = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses", caret: true },
  { label: "About Us", href: "#about" },
  { label: "Results", href: "#results" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-navy-900 shadow-lg">
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                i === 0 ? "bg-sun text-navy-900" : "text-white hover:bg-white/10"
              }`}
            >
              {l.label}
              {l.caret && <ChevronDown className="h-3.5 w-3.5" aria-hidden />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer"
             className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-sun px-4 text-sm font-bold text-navy-900 transition hover:bg-sun-dark sm:inline-flex">
            <MessageCircle className="h-5 w-5 text-green-700" aria-hidden /> Chat on WhatsApp
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-navy-900 lg:hidden" aria-label="Mobile">
          <div className="container-x flex flex-col py-3">
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                 {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                 className="rounded-lg px-3 py-3 font-semibold text-white hover:bg-white/10">
                {l.label}
              </a>
            ))}
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-sun mt-2 sm:hidden">
              <MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
