"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Sparkles,
  GitCompareArrows,
  Images,
  CircleQuestionMark,
  Tag,
} from "lucide-react";

const links = [
  { label: "Features", section: "features", icon: Sparkles },
  { label: "Compare", section: "comparison", icon: GitCompareArrows },
  { label: "Showcase", section: "showcase", icon: Images },
  { label: "FAQ", section: "faq", icon: CircleQuestionMark },
  { label: "Pricing", section: "pricing", icon: Tag },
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

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    window.addEventListener("scroll", close, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", close, true);
  }, [menuOpen]);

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

        {/* Mobile menu button */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--line-default)] bg-[var(--surface-base)] text-[var(--text-primary)] hover:border-[var(--line-strong)] hover:bg-[var(--fill-subtle)] active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-200 cursor-pointer"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          style={{
            background: menuOpen ? "var(--accent-soft)" : "var(--surface-base)",
            borderColor: menuOpen ? "var(--accent-line)" : "var(--line-default)",
          }}
        >
          <span className="relative block w-[18px] h-[18px]">
            <Menu
              size={18}
              strokeWidth={1.8}
              className="absolute inset-0 transition-[opacity,transform] duration-200"
              style={{ opacity: menuOpen ? 0 : 1, transform: menuOpen ? "rotate(90deg) scale(0.7)" : "none" }}
              aria-hidden="true"
            />
            <X
              size={18}
              strokeWidth={1.8}
              className="absolute inset-0 transition-[opacity,transform] duration-200"
              style={{ opacity: menuOpen ? 1 : 0, transform: menuOpen ? "none" : "rotate(-90deg) scale(0.7)" }}
              aria-hidden="true"
            />
          </span>
        </button>
      </div>

      {/* Mobile mini sidebar */}
      <div
        id="mobile-menu"
        className="md:hidden absolute right-0 top-full w-[252px] overflow-hidden transition-[max-height,opacity] duration-300"
        style={{ maxHeight: menuOpen ? "420px" : "0px", opacity: menuOpen ? 1 : 0 }}
      >
        <nav className="flex flex-col gap-1 p-3 rounded-bl-xl border-l border-b border-[var(--line-default)] bg-[var(--surface-base)] shadow-[var(--elevation-raised)]">
          <div className="px-2 pb-2 pt-1 mb-2 border-b border-[var(--line-subtle)]">
            <span className="font-sans text-[10px] font-semibold tracking-[1.5px] text-[var(--text-faint)]">
              MENU
            </span>
          </div>
          {links.map(({ label, section, icon: Icon }) => {
            const isActive = active === section;
            return (
              <button
                key={label}
                onClick={() => {
                  scrollTo(section);
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2.5 w-full font-sans text-[12px] tracking-[0.3px] px-3 py-2.5 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-[var(--fill-subtle)]"
                style={{
                  background: isActive ? "var(--accent-soft)" : "transparent",
                  color: isActive ? "var(--text-primary)" : "var(--text-body)",
                }}
              >
                <Icon
                  size={16}
                  strokeWidth={1.8}
                  className="shrink-0"
                  style={{ opacity: isActive ? 1 : 0.6 }}
                  aria-hidden="true"
                />
                <span className="flex-1 text-left">{label}</span>
              </button>
            );
          })}
          <div className="h-px bg-[var(--line-subtle)] my-2" />
          <a
            href="/signup"
            className="flex items-center justify-center gap-[7px] font-sans text-[12px] font-bold text-[var(--accent-ink)] bg-[var(--accent)] tracking-[0.3px] px-[18px] py-[11px] text-center rounded-lg hover:bg-[var(--accent-hover)] active:scale-[0.98] transition-[color,background-color,transform] duration-200"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M9 1L3 9h5.5L7 15l6-8H7.5L9 1z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" strokeLinejoin="round"/>
            </svg>
            Start free
          </a>
        </nav>
      </div>
    </header>
  );
}
