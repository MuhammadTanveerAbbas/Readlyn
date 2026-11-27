"use client";

import { useReveal } from "@/hooks/use-reveal";

// ─── accent palette (no purple, no gradients, no glow) ───────────────────────
const ACCENT   = "var(--accent)";        // yellow
const ORANGE   = "var(--orange)";
const BLUE     = "var(--info)";
const GREEN    = "var(--success)";
const SLATE    = "#64748b";              // slate-400 – replaces purple

const features = [
  // ── 01  AI generation (featured wide) ────────────────────────────────────
  {
    index: "01",
    title: "AI generation with Groq",
    description:
      "Describe a topic, pick a layout and theme. Groq returns a validated infographic document with real element positions, streamed onto the canvas.",
    tag: "Groq AI",
    color: ACCENT,
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 2L12.5 7.5H18L13.5 11L15.5 17L10 13.5L4.5 17L6.5 11L2 7.5H7.5L10 2Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
        />
      </svg>
    ),
    visual: (
      <div className="flex flex-col gap-3 w-full">
        {/* mock prompt bar */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ backgroundColor: "rgba(16,17,19,0.04)", border: "1px solid rgba(16,17,19,0.08)" }}
        >
          <span className="font-sans text-[11px] text-(--text-muted)">Prompt</span>
          <div className="flex-1 h-px" style={{ backgroundColor: "rgba(16,17,19,0.06)" }} />
          <span className="font-sans text-[11px] font-semibold" style={{ color: ACCENT }}>Run</span>
        </div>
        {/* mock progress bars */}
        <div className="flex flex-col gap-1.5">
          {[78, 55, 38].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="h-1.25 rounded-full"
                style={{
                  width: `${w}%`,
                  backgroundColor: i === 0 ? "rgba(245,197,24,0.45)" : "rgba(16,17,19,0.07)",
                }}
              />
            </div>
          ))}
        </div>
        {/* layout chips */}
        <div className="flex gap-1.5 flex-wrap">
          {["Steps", "Stats", "Auto"].map((l) => (
            <Badge key={l} label={l} color={ACCENT} />
          ))}
        </div>
      </div>
    ),
  },

  // ── 02  Layouts & themes ──────────────────────────────────────────────────
  {
    index: "02",
    title: "9 layouts, 5 themes",
    description:
      "Steps, Stats, Timeline, Compare, List, Pyramid, Funnel, Cycle, or Auto. Every layout has pre-computed pixel positions, and every theme applies one consistent palette.",
    tag: "Layouts",
    color: ORANGE,
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    visual: (
      <div className="flex flex-col gap-2 w-full">
        <div className="flex flex-wrap gap-1.5">
          {["Steps", "Stats", "Timeline", "Compare", "List", "Pyramid", "Funnel", "Cycle", "Auto"].map(
            (l, i) => <Badge key={l} label={l} color={ORANGE} dim={i !== 0} />
          )}
        </div>
      </div>
    ),
  },

  // ── 03  Canvas editor ─────────────────────────────────────────────────────
  {
    index: "03",
    title: "Interactive canvas editor",
    description:
      "Drag, resize, rotate, group, and edit text on a Fabric.js canvas. Layers, contextual inspector, command palette, right-click menu, and snap-to-grid included.",
    tag: "Editor",
    color: BLUE,
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 8l-3 3 3 3M13 8l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    visual: (
      <div className="flex flex-col gap-2 w-full">
        <div className="flex gap-1.5">
          {["V", "H", "⌘Z"].map((k) => (
            <KeyBadge key={k} label={k} color={BLUE} />
          ))}
        </div>
        <div
          className="rounded-lg p-2 flex flex-col gap-1.5"
          style={{ backgroundColor: "rgba(16,17,19,0.02)", border: "1px solid rgba(16,17,19,0.07)" }}
        >
          {[{ w: "60%", h: 12 }, { w: "80%", h: 7 }, { w: "45%", h: 7 }].map((r, i) => (
            <div
              key={i}
              className="rounded"
              style={{
                width: r.w,
                height: r.h,
                backgroundColor: i === 0 ? "rgba(96,165,250,0.18)" : "rgba(16,17,19,0.05)",
                border: i === 0 ? "1px solid rgba(96,165,250,0.35)" : "none",
              }}
            />
          ))}
        </div>
      </div>
    ),
  },

  // ── 04  Export ────────────────────────────────────────────────────────────
  {
    index: "04",
    title: "Export PNG, SVG, JSON",
    description:
      "Download a high-res PNG, a clean SVG, or the JSON document. Developer Mode also produces CSS, React, and JSON for any selected element.",
    tag: "Export",
    color: GREEN,
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path d="M10 2v10m0 0l-3.5-3.5M10 12l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 13v2.5A1.5 1.5 0 0 0 4.5 17h11a1.5 1.5 0 0 0 1.5-1.5V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    visual: (
      <div className="flex flex-col gap-1.5 w-full">
        {[
          { label: "infographic.png", size: "2.4 MB", color: GREEN },
          { label: "infographic.svg", size: "94 KB",  color: BLUE },
          { label: "infographic.json", size: "18 KB",  color: SLATE },
        ].map((f) => (
          <div
            key={f.label}
            className="flex items-center justify-between px-2.5 py-1.5 rounded-lg"
            style={{ backgroundColor: "rgba(16,17,19,0.03)", border: "1px solid rgba(16,17,19,0.07)" }}
          >
            <span className="font-mono text-[11px]" style={{ color: f.color }}>{f.label}</span>
            <span className="font-sans text-[10px] text-(--text-faint)">{f.size}</span>
          </div>
        ))}
      </div>
    ),
  },

  // ── 05  Generation history ────────────────────────────────────────────────
  {
    index: "05",
    title: "Generation history",
    description:
      "Every AI run is saved. Jump back to any version, duplicate it to a new project, or compare outputs side-by-side without losing your latest edits.",
    tag: "History",
    color: SLATE,
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    visual: (
      <div className="flex flex-col gap-1.5 w-full">
        {[
          { label: "v3 : Solar system overview", time: "2 min ago",  active: true  },
          { label: "v2 : Solar system overview", time: "14 min ago", active: false },
          { label: "v1 : Draft",                 time: "1 hr ago",   active: false },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between px-2.5 py-1.5 rounded-lg"
            style={{
              backgroundColor: item.active ? "rgba(148,163,184,0.08)" : "rgba(16,17,19,0.02)",
              border: item.active ? "1px solid rgba(148,163,184,0.25)" : "1px solid rgba(16,17,19,0.05)",
            }}
          >
            <span className="font-sans text-[11px] truncate" style={{ color: item.active ? SLATE : "var(--text-faint)" }}>
              {item.label}
            </span>
            <span className="font-sans text-[10px] text-(--text-faint) shrink-0 ml-2">{item.time}</span>
          </div>
        ))}
      </div>
    ),
  },
];

// ─── shared micro-components ─────────────────────────────────────────────────

function Badge({ label, color, dim = false }: { label: string; color: string; dim?: boolean }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.75 rounded-md font-sans text-[11px] font-semibold tracking-wide"
      style={{
        backgroundColor: dim ? "rgba(16,17,19,0.04)" : `${color}14`,
        border: dim ? "1px solid rgba(16,17,19,0.07)" : `1px solid ${color}30`,
        color: dim ? "var(--text-faint)" : color,
      }}
    >
      {label}
    </span>
  );
}

function KeyBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center justify-center h-6 min-w-6 px-2 rounded-md font-mono text-[11px] font-bold"
      style={{
        backgroundColor: `${color}10`,
        border: `1px solid ${color}28`,
        color,
      }}
    >
      {label}
    </span>
  );
}

// ─── section ─────────────────────────────────────────────────────────────────

export default function Features() {
  const ref = useReveal() as React.RefObject<HTMLElement>;

  return (
    <section
      id="features"
      ref={ref as React.RefObject<HTMLDivElement>}
      className="flex flex-col w-full bg-[var(--surface-base)] py-16 px-6 md:py-24 md:px-[80px] lg:px-[120px] gap-10 md:gap-12"
    >
      <div className="flex flex-col gap-4 max-w-[640px]">
        <span className="font-sans text-[12px] font-semibold text-[var(--accent-text)]">
          Features
        </span>
        <h2
          className="font-display font-bold text-(--text-primary) leading-[1.1]"
          style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "-0.03em" }}
        >
          Everything you need. Nothing you don&apos;t.
        </h2>
        <p className="font-sans text-[14px] leading-[1.6] text-(--text-body)">
          From prompt to exported file. AI generation, a full canvas editor, and
          multiple export formats in one tool.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="md:col-span-2 flex flex-col gap-6 p-6 md:p-8 rounded-[var(--radius-lg)] border border-[var(--accent-line)] bg-[var(--surface-raised)]">
          <div className="flex flex-col gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--accent-line)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
              {features[0].icon}
            </div>
            <h3 className="font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-(--text-primary)">
              {features[0].title}
            </h3>
            <p className="max-w-[640px] font-sans text-[14px] leading-[1.6] text-(--text-body)">
              {features[0].description}
            </p>
          </div>
          {features[0].visual}
        </div>

        {features.slice(1).map((feature) => (
          <SmallCard key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  );
}

function SmallCard({ feature }: { feature: typeof features[0] }) {
  return (
    <div className="flex flex-col gap-5 p-6 rounded-[var(--radius-lg)] border border-[var(--line-default)] bg-[var(--surface-base)]">
      <div
        className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border"
        style={{ borderColor: `color-mix(in srgb, ${feature.color} 30%, transparent)`, color: feature.color }}
      >
        {feature.icon}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-(--text-primary)">
          {feature.title}
        </h3>
        <p className="font-sans text-[13px] leading-[1.6] text-(--text-body)">
          {feature.description}
        </p>
      </div>
      {feature.visual}
    </div>
  );
}
