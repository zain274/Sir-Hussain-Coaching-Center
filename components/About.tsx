import Image from "next/image";
import { CheckCircle2, Trophy, Star, Users, ArrowRight } from "lucide-react";

const points = ["Experienced Teacher", "Personal Attention", "Result-Oriented Approach", "Modern Teaching Methods"];
const stats = [
  { I: Trophy, n: "1000+", l: "Successful Students" },
  { I: Star, n: "98%", l: "Success Rate" },
  { I: Users, n: "15+", l: "Years of Excellence" },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-10 sm:py-14">
      <div className="container-x grid items-center gap-8 lg:grid-cols-[1fr_1.2fr_0.7fr]">
        <div className="rounded-3xl border-4 border-sun p-1.5 shadow-card">
          <Image src="/images/students.jpg" alt="Students studying in class" width={376} height={246}
                 sizes="(max-width:1024px) 90vw, 30vw" className="h-auto w-full rounded-2xl object-cover" />
        </div>
        <div>
          <span className="tag">About Us</span>
          <h2 className="mt-2 text-3xl font-black text-navy-900 sm:text-4xl">
            Your Success is <span className="text-brand">Our Mission</span>
          </h2>
          <p className="mt-3 text-slate-700">
            Sir Hussain Coaching Center is dedicated to providing high-quality education and expert guidance to help
            every student achieve their academic goals. With years of experience and a proven teaching method, we
            ensure conceptual understanding and excellent results.
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-sun-dark" aria-hidden /> {p}
              </li>
            ))}
          </ul>
          <a href="#courses" className="btn-navy mt-5">Learn More <ArrowRight className="h-4 w-4" aria-hidden /></a>
        </div>
        <div id="results" className="divide-y divide-sun/40 rounded-2xl bg-amber-50 p-4 shadow-card">
          {stats.map(({ I, n, l }) => (
            <div key={l} className="flex items-center gap-4 py-3">
              <I className="h-11 w-11 shrink-0 text-sun-dark" aria-hidden />
              <div>
                <p className="text-3xl font-extrabold text-navy-900">{n}</p>
                <p className="text-sm text-slate-600">{l}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
