import { Facebook, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { SITE, waLink } from "@/lib/site";

const nav = [
  ["Home", "#home"], ["Courses", "#courses"], ["About Us", "#about"], ["Results", "#results"],
  ["Gallery", "#gallery"], ["Testimonials", "#testimonials"], ["Contact", "#contact"],
];
const socials = [
  { I: Facebook, l: "Facebook", h: SITE.facebook, c: "bg-[#1877F2]" },
  { I: MessageCircle, l: "WhatsApp", h: waLink(), c: "bg-green-500" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-8 lg:flex-row">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-1 gap-y-1 text-sm">
          {nav.map(([l, h]) => (
            <a key={l} href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
               className="rounded px-3 py-2 hover:text-sun">{l}</a>
          ))}
        </nav>
        <div className="flex gap-3">
          {socials.map(({ I, l, h, c }) => (
            <a key={l} href={h} target="_blank" rel="noopener noreferrer" aria-label={l}
               className={`${c} flex h-11 w-11 items-center justify-center rounded-full transition hover:scale-110`}>
              <I className="h-5 w-5" aria-hidden />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-4 pb-24 text-sm sm:flex-row lg:pb-4">
          <p className="text-white/80">© 2025 Sir Hussain Coaching Center. All Rights Reserved.</p>
          <p className="font-script text-2xl text-sun">Learn Today... Achieve Tomorrow...</p>
        </div>
      </div>
    </footer>
  );
}
