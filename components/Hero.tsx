import Image from "next/image";
import { Atom, FlaskConical, Sigma, Dna, GraduationCap, PlayCircle, ArrowRight } from "lucide-react";

const boards = [
  { t: "O/A LEVEL", s: "Cambridge / Edexcel", c: "bg-gradient-to-br from-green-600 to-green-700" },
  { t: "AGA KHAN BOARD", s: "(AKU-EB)", c: "bg-gradient-to-br from-blue-600 to-blue-800" },
  { t: "KARACHI BOARD", s: "(Sindh Board)", c: "bg-gradient-to-br from-purple-600 to-purple-800" },
];
const subjects = [
  { n: "Physics", I: Atom, c: "from-blue-500 to-blue-700" },
  { n: "Chemistry", I: FlaskConical, c: "from-green-500 to-green-700" },
  { n: "Mathematics", I: Sigma, c: "from-purple-500 to-purple-700" },
  { n: "Biology", I: Dna, c: "from-orange-400 to-orange-600" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-light via-white to-white">
      <div className="container-x grid items-center gap-8 pb-10 pt-8 lg:grid-cols-[1.15fr_1fr] lg:pt-12">
        <div>
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold shadow-card">
            Build Your Future with Excellence
          </span>
          <h1 className="mt-3 text-5xl font-black leading-[1.05] text-navy-900 sm:text-6xl lg:text-7xl">
            Sir Hussain
            <span className="mt-1 block w-fit rounded-xl bg-sun px-3 pb-1 text-[0.62em] leading-[1.15] sm:text-[0.7em]">
              Coaching Center
            </span>
          </h1>
          <p className="mt-4 text-base font-bold text-navy-900 sm:text-xl">
            Quality Education <span className="px-1 text-navy/40">|</span> Personal Attention{" "}
            <span className="px-1 text-navy/40">|</span> Proven Results
          </p>

          <div className="mt-5 rounded-2xl bg-white/70 p-3 backdrop-blur sm:p-4">
            <p className="text-center text-lg font-bold sm:text-left">We Prepare Students For</p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {boards.map((b) => (
                <div key={b.t} className={`${b.c} rounded-xl px-3 py-2.5 text-center text-white shadow-card`}>
                  <p className="font-extrabold">{b.t}</p>
                  <p className="text-sm opacity-90">{b.s}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {subjects.map(({ n, I, c }) => (
                <div key={n} className="flex flex-col items-center gap-2 rounded-xl bg-white p-3 shadow-card">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${c} text-white`}>
                    <I className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="text-sm font-bold">{n}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#contact" className="btn-sun">
              <GraduationCap className="h-5 w-5" aria-hidden /> Book Free Demo Class <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#gallery" className="btn-outline">
              <PlayCircle className="h-5 w-5" aria-hidden /> See Our Classes
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -right-6 top-6 h-[85%] w-[85%] rounded-full bg-gradient-to-br from-sun to-yellow-300 opacity-90" aria-hidden />
          <p className="absolute right-0 top-0 z-10 hidden -rotate-6 text-right font-script text-3xl font-bold leading-8 text-navy-900 md:block lg:text-4xl lg:leading-9">
            Excellence<br />in Teaching,<br />Excellence<br />in Results
          </p>
          <Image
            src="/images/teacher.png" alt="Dr. Ali Asghar, founder and teacher"
            width={504} height={490} priority sizes="(max-width:1024px) 90vw, 520px"
            className="relative z-[1] h-auto w-full rounded-3xl object-cover"
          />
          <div className="relative z-[2] -mt-8 overflow-hidden rounded-2xl text-center shadow-card sm:-mt-12">
            <div className="bg-navy-900 px-4 py-2">
              <p className="text-2xl font-extrabold text-white sm:text-4xl">Dr. Ali Asghar</p>
            </div>
            <div className="bg-sun px-4 py-2 text-xs font-bold text-navy-900 sm:text-base">
              O/A Level, Agha Khan Board, Karachi Board
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
