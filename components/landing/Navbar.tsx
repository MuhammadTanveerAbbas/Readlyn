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

const ctaClass =
  "min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent)] px-5 font-sans text-[13px] font-bold text-[var(--accent-ink)] transition-[color,background-color,transform] duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98]";

function Bolt() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M9 1L3 9h5.5L7 15l6-8H7.5L9 1z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
    </svg>
  );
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line-subtle)] bg-[var(--surface-base)]">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex min-h-[44px] shrink-0 items-center gap-2 group">
          <img
            src="/Readlyn.png"
            alt="Readlyn"
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <span className="font-sans text-[13px] font-bold tracking-[1px] text-[var(--text-primary)]">
            READLYN
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map(({ label, section }) => {
            const isActive = active === section;
            return (
              <button
                key={label}
                type="button"
                onClick={() => scrollTo(section)}
                className="relative flex min-h-[44px] items-center bg-transparent font-sans text-[13px] text-[var(--text-body)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                style={{ color: isActive ? "var(--accent-text)" : undefined }}
              >
                {label}
                <span
                  className="absolute bottom-1 left-0 h-px bg-[var(--accent-text)] transition-[width] duration-300"
                  style={{ width: isActive ? "100%" : "0%" }}
                />
              </button>
            );
          })}
        </nav>

        <a href="/signup" className={`${ctaClass} hidden md:flex`}>
          <Bolt />
          Start free
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--line-default)] text-[var(--text-primary)] transition-[color,background-color,border-color,transform] duration-200 hover:border-[var(--line-strong)] hover:bg-[var(--fill-subtle)] active:scale-[0.98] md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          style={{
            background: menuOpen ? "var(--accent-soft)" : "var(--surface-base)",
            borderColor: menuOpen ? "var(--accent-line)" : "var(--line-default)",
          }}
        >
          <span className="relative block h-[18px] w-[18px]">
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

      <div
        id="mobile-menu"
        className="absolute right-4 top-full w-[260px] overflow-hidden transition-[max-height,opacity] duration-300 sm:right-6 md:hidden"
        style={{ maxHeight: menuOpen ? "440px" : "0px", opacity: menuOpen ? 1 : 0 }}
      >
        <nav className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--line-default)] bg-[var(--surface-base)] p-2 shadow-[var(--elevation-raised)]">
          <div className="px-3 pb-2 pt-1">
            <span className="font-sans text-[11px] font-semibold text-[var(--text-muted)]">
              Menu
            </span>
          </div>
          {links.map(({ label, section, icon: Icon }) => {
            const isActive = active === section;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  scrollTo(section);
                  setMenuOpen(false);
                }}
                className="flex min-h-[44px] items-center gap-2.5 rounded-[var(--radius-md)] px-3 font-sans text-[13px] transition-colors duration-200 hover:bg-[var(--fill-subtle)]"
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
          <div className="my-2 h-px bg-[var(--line-subtle)]" />
          <a href="/signup" className={`${ctaClass} flex w-full`}>
            <Bolt />
            Start free
          </a>
        </nav>
      </div>
    </header>
  );
}
