"use client";

import { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { Github, Linkedin, Mail, Phone, Download } from "lucide-react";

// Lazy-load Three.js — no SSR, loads after page paint
const ParticleNetwork = dynamic(
  () =>
    import("@/components/effects/ParticleNetwork").then(
      (mod) => mod.ParticleNetwork
    ),
  { ssr: false }
);

const navLinks = [
  { label: "About", href: "#about", section: "about" },
  { label: "Experience", href: "#experience", section: "experience" },
  { label: "Projects", href: "#projects", section: "projects" },
  { label: "Skills", href: "#skills", section: "skills" },
  { label: "Contact", href: "#contact", section: "contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/surajsomc", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/suraj-somarajan21", label: "LinkedIn" },
  { icon: Mail, href: "mailto:surajsomc@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+16692049415", label: "Phone" },
];

export function Sidebar() {
  const [active, setActive] = useState("about");
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
      );
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.15, rootMargin: "-10% 0px -70% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="hidden md:flex sticky top-0 w-[420px] h-screen flex-shrink-0 flex-col justify-between py-24 relative">
      {/* ── Three.js particle network behind sidebar content ── */}
      <div className="absolute inset-0 -left-12 -right-4 overflow-hidden opacity-60">
        <Suspense fallback={null}>
          <ParticleNetwork />
        </Suspense>
        {/* Fade edges so particles blend into page */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#080b11] via-transparent to-[#080b11]" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#080b11] via-transparent to-[#080b11]" />
      </div>

      {/* Top — content sits above particles */}
      <div className="relative z-10">
        <h1 className="font-heading text-[3rem] font-bold tracking-[-0.04em] leading-none mb-3.5">
          Suraj Somarajan
        </h1>
        <p className="text-lg font-medium text-[#818cf8] mb-4 tracking-[-0.01em]">
          Software Engineer @ AWS (RDS/Aurora)
        </p>
        <p className="text-[0.95rem] text-muted-foreground leading-relaxed max-w-[340px] mb-10">
          I love building backend systems, diving deep into PostgreSQL internals, and working on infrastructure problems that keep me up at night.
        </p>

        {/* Resume download */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download
          className="inline-flex items-center gap-2 px-6 py-2.5 border border-white/[0.14] text-sm font-semibold tracking-[0.06em] uppercase text-foreground clip-corners-sm hover:border-[#818cf8] hover:text-[#818cf8] hover:bg-white/[0.02] transition-all mb-10"
        >
          <Download className="w-3.5 h-3.5" />
          Resume
        </a>

        {/* Nav */}
        <nav>
          <ul className="space-y-0.5">
            {navLinks.map((link) => (
              <li key={link.section}>
                <a
                  href={link.href}
                  className={`group flex items-center gap-3.5 py-2.5 text-[0.8rem] font-semibold tracking-[0.1em] uppercase transition-all ${
                    active === link.section
                      ? "text-foreground"
                      : "text-[#6b7280] hover:text-foreground"
                  }`}
                >
                  <span
                    className={`block h-px transition-all ${
                      active === link.section
                        ? "w-14 bg-foreground"
                        : "w-7 bg-[#6b7280] group-hover:w-14 group-hover:bg-foreground"
                    }`}
                  />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom */}
      <div className="relative z-10">
        {/* Status readout */}
        <div className="border-t border-white/[0.07] pt-3.5 pb-5 font-mono text-[0.72rem] text-[#6b7280] leading-[2.2]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] shadow-[0_0_8px_rgba(52,211,153,0.5)] animate-pulse" />
            <span className="text-[#34d399] font-medium">AVAILABLE FOR WORK</span>
          </div>
          <div>LOC.TIME: {time}</div>
        </div>

        {/* Social */}
        <div className="flex gap-1">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-transparent text-[#6b7280] hover:text-foreground hover:border-white/[0.07] hover:bg-white/[0.02] transition-all"
            >
              <link.icon className="w-[18px] h-[18px]" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
