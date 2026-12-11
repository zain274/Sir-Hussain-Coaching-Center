import { Facebook, MessageCircle, ArrowRight, GraduationCap, UserCheck, CalendarClock, ClipboardCheck } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

const reasons = [
  { I: UserCheck, t: "Personal attention", s: "Small focus on every student, with one-to-one guidance." },
  { I: ClipboardCheck, t: "Practice and tests", s: "Concepts first, then regular practice and exam-style tests." },
  { I: CalendarClock, t: "Flexible timing", s: "Online classes that fit around school and tuition hours." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-brand-light py-12 sm:py-16">
      <div className="container-x grid items-stretch gap-6 lg:grid-cols-2">
        <div>
          <span className="tag">Why Sir Hussain</span>
          <h2 className="mt-2 text-3xl font-extrabold text-navy-900">Why Students Stay With Us</h2>
          <ul className="mt-5 space-y-3">
            {reasons.map(({ I, t, s }) => (
              <li key={t} className="flex gap-4 rounded-xl bg-white p-4 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy text-white"><I className="h-5 w-5" aria-hidden /></span>
                <span><span className="block font-bold">{t}</span><span className="text-slate-600">{s}</span></span>
              </li>
            ))}
          </ul>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5">
            <Facebook className="h-5 w-5" aria-hidden /> Read student comments on Facebook
          </a>
        </div>

        <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl bg-navy-800 p-6 text-white sm:p-8">
          <GraduationCap className="absolute -bottom-6 -right-6 h-44 w-44 text-white/10" aria-hidden />
          <h2 className="relative text-2xl font-extrabold sm:text-3xl">
            Start Your Learning Journey <span className="text-sun">Today!</span>
          </h2>
          <p className="relative mt-2 max-w-sm text-white/90">Join Sir Hussain Coaching Center and take the first step towards a bright future.</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-sun relative mt-5 w-fit">
            <MessageCircle className="h-5 w-5 text-green-700" aria-hidden /> Contact Us on WhatsApp <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
