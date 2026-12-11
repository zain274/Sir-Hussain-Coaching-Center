import type { Metadata, Viewport } from "next";
import { Poppins, Source_Sans_3, Caveat } from "next/font/google";
import "./globals.css";

const display = Poppins({ subsets: ["latin"], weight: ["600","700","800"], variable: "--font-display", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const script = Caveat({ subsets: ["latin"], variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  title: "Sir Hussain Coaching Center | O/A Level, Aga Khan Board & Karachi Board",
  openGraph: { title: "Sir Hussain Coaching Center", description: "Online O/A Level, Aga Khan Board and Karachi Board coaching. Free demo class.", images: ["/images/gallery/poster-3.jpg"], type: "website" },
  description:
    "Quality education, personal attention, proven results. Online classes for O/A Level, Aga Khan Board and Karachi Board — Physics, Chemistry, Mathematics, Biology.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0A2472" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
