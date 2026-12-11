import { GraduationCap } from "lucide-react";
export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2.5" aria-label="Sir Hussain Coaching Center home">
      <GraduationCap className="h-10 w-10 text-sun sm:h-11 sm:w-11" strokeWidth={1.8} aria-hidden />
      <span className="leading-tight">
        <span className="block text-lg font-extrabold text-white sm:text-xl">Sir Hussain</span>
        <span className="block text-sm font-bold text-sun sm:text-base">Coaching Center</span>
      </span>
    </a>
  );
}
