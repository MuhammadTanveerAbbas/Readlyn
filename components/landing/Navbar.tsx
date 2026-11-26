"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Features", section: "features" },
  { label: "Compare", section: "comparison" },
  { label: "Showcase", section: "showcase" },
  { label: "FAQ", section: "faq" },
  { label: "Pricing", section: "pricing" },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = links.map((l) => l.section).filter(Boolean);
    const obs: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const o = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-35% 0px -60% 0px" },
      );
      o.observe(el);
      obs.push(o);
    });
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-500"
        style={{
          background: "var(--surface-base)",
          borderBottom: "1px solid var(--line-subtle)",
          boxShadow: "0 1px 2px rgba(17,17,19,0.04)",
        }}
    >
      <div className="flex items-center justify-between h-[64px] px-6 md:px-[48px] max-w-[1400px] mx-auto">
        {/* Logo */}
        <a href="/" className="flex items-center gap-[10px] shrink-0 group">
          <div className="relative">
            <img
              src="/Readlyn.png"
              alt="Readlyn"
              width={32}
              height={32}
              className="transition-transform duration-200 object-contain"
            />
          </div>
          <span className="font-sans text-[13px] font-bold text-[var(--text-primary)] tracking-[2.5px]">
            READLYN
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-[28px]">
          {links.map(({ label, section }) => {
            const isActive = active === section;
            return (
              <button
                key={label}
                onClick={() => scrollTo(section)}
                className="relative font-sans text-[11px] tracking-[1.5px] transition-colors duration-200 bg-transparent border-none cursor-pointer py-1"
                style={{ color: isActive ? "var(--accent)" : "var(--text-body)" }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = isActive
                    ? "var(--accent)"
                    : "var(--text-body)";
                }}
              >
                {label}
                <span
                  className="absolute left-0 -bottom-[2px] h-[1px] bg-[var(--accent)] transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-300"
                  style={{ width: isActive ? "100%" : "0%" }}
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-[16px]">
          <a
            href="/signup"
            className="relative flex items-center gap-[7px] px-5 py-2 rounded-lg text-[12px] font-bold text-[var(--accent-ink)]
                       bg-[var(--accent)] hover:bg-[var(--accent-hover)]
                       transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-200
                      
                      
                       active:scale-[0.98] font-sans tracking-wide"
          >
            {/* Spark / bolt icon */}
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M9 1L3 9h5.5L7 15l6-8H7.5L9 1z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" strokeLinejoin="round"/>
            </svg>
            Start free
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 -mr-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-[20px] h-[1.5px] bg-[var(--text-primary)] transition-transform duration-200 origin-center"
            style={{
              transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="block w-[20px] h-[1.5px] bg-[var(--text-primary)] transition-opacity duration-200"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-[20px] h-[1.5px] bg-[var(--text-primary)] transition-transform duration-200 origin-center"
            style={{
              transform: menuOpen
                ? "translateY(-6.5px) rotate(-45deg)"
                : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className="md:hidden overflow-hidden transition-[max-height] duration-300"
        style={{
          maxHeight: menuOpen ? "400px" : "0px",
          background: "var(--surface-base)",
          borderBottom: menuOpen ? "1px solid var(--line-subtle)" : "none",
        }}
      >
        <nav className="flex flex-col px-6 py-5 gap-0">
          {links.map(({ label, section }) => {
            const isActive = active === section;
            return (
              <button
                key={label}
                onClick={() => {
                  scrollTo(section);
                  setMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full font-sans text-[12px] tracking-[1px] py-[14px] border-b border-[var(--line-subtle)] transition-colors bg-transparent border-x-0 border-t-0 cursor-pointer"
                style={{ color: isActive ? "var(--accent)" : "var(--text-body)" }}
              >
                <span
                  className="w-[4px] h-[4px] rounded-full shrink-0 transition-colors"
                  style={{ background: isActive ? "var(--accent)" : "var(--line-strong)" }}
                />
                {label}
              </button>
            );
          })}
          <div className="flex flex-col gap-[10px] pt-5">
            <a
              href="/signup"
              className="flex items-center justify-center gap-[7px] font-sans text-[12px] font-bold text-[var(--accent-ink)] bg-[var(--accent)] tracking-[1px] px-[18px] py-[11px] text-center rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M9 1L3 9h5.5L7 15l6-8H7.5L9 1z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" strokeLinejoin="round"/>
              </svg>
              Start free
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
