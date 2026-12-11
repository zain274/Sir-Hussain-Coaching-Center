import { MonitorPlay, Clock, Users, TrendingUp, BadgeCheck } from "lucide-react";

const items = [
  { I: MonitorPlay, t: "Online Classes", s: "Learn from Anywhere" },
  { I: Clock, t: "Flexible Timing", s: "For Every Student" },
  { I: Users, t: "One-to-One", s: "Counselling & Guidance" },
  { I: TrendingUp, t: "Concept Based", s: "Teaching with Practice & Tests" },
  { I: BadgeCheck, t: "Proven Results", s: "1000+ Students" },
];
export default function Features() {
  return (
    <section className="bg-navy-800 text-white" aria-label="Highlights">
      <div className="container-x grid grid-cols-1 gap-x-4 gap-y-5 py-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
        {items.map(({ I, t, s }, i) => (
          <div key={t} className={`flex items-center gap-3 lg:px-4 ${i > 0 ? "lg:border-l lg:border-white/20" : ""}`}>
            <I className="h-9 w-9 shrink-0" strokeWidth={1.6} aria-hidden />
            <div className="leading-tight">
              <p className="font-semibold">{t}</p>
              <p className="text-sm text-white/80">{s}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
