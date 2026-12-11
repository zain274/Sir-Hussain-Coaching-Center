"use client";
import { Laptop, BookOpen, Landmark, FlaskConical, ArrowRight } from "lucide-react";

const courses = [
  { t: "O/A Level", s: "Cambridge / Edexcel", level: "O Level", I: Laptop, ic: "bg-green-600", bg: "bg-green-50", bt: "bg-green-100 text-green-800" },
  { t: "Aga Khan Board", s: "(AKU-EB)", level: "Aga Khan Board (AKU-EB)", I: BookOpen, ic: "bg-blue-600", bg: "bg-blue-50", bt: "bg-blue-100 text-blue-800" },
  { t: "Karachi Board", s: "(Sindh Board)", level: "Karachi Board (Sindh)", I: Landmark, ic: "bg-purple-600", bg: "bg-purple-50", bt: "bg-purple-100 text-purple-800" },
  { t: "Science Subjects", s: "Physics, Chemistry, Biology", level: "", I: FlaskConical, ic: "bg-amber-500", bg: "bg-amber-50", bt: "bg-amber-100 text-amber-800" },
];

export default function Courses() {
  const pick = (level: string) => window.dispatchEvent(new CustomEvent("select-course", { detail: level }));
  return (
    <section id="courses" className="bg-navy-800 py-12 sm:py-16">
      <div className="container-x">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Our Courses</h2>
          <p className="mx-auto mt-2 max-w-lg text-white/80">Pick your board. Every course starts with a free demo class.</p>
        </div>
        <div className="mt-12 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map(({ t, s, level, I, ic, bg, bt }) => (
            <article key={t} className={`relative rounded-2xl ${bg} px-4 pb-5 pt-12 text-center`}>
              <span className={`absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full ${ic} text-white ring-4 ring-navy-800`}>
                <I className="h-8 w-8" aria-hidden />
              </span>
              <h3 className="text-lg font-bold text-navy-900">{t}</h3>
              <p className="text-sm text-slate-600">{s}</p>
              <a href="#contact" onClick={() => pick(level)}
                 className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg ${bt} text-sm font-bold transition hover:brightness-95`}>
                Book Free Demo <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
