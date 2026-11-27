"use client";

import { useReveal } from "@/hooks/use-reveal";

const items = [
  {
    title: "AI content generation",
    description:
      "Groq returns a validated infographic document, streamed element by element onto the canvas. Real positions, real copy, no placeholder blocks.",
    tag: "Groq AI",
    accent: "var(--accent)",
    featured: true,
  },
  {
    title: "Layers panel",
    description:
      "Full layer management with visibility toggle, lock and unlock, reorder, and per-layer deletion. See every element at a glance.",
    tag: "Editor",
    accent: "var(--accent)",
    featured: false,
  },
  {
    title: "Properties panel",
    description:
      "Edit X, Y, width, height, rotation, opacity, fill, stroke, border radius, line height, and typography per element.",
    tag: "Inspect",
    accent: "var(--orange)",
    featured: false,
  },
  {
    title: "Export PNG, SVG, JSON",
    description:
      "Download a high-res PNG, a clean SVG, or the JSON document. Multi-format ZIP export adds A4, square, wide, story, and LinkedIn frames.",
    tag: "Export",
    accent: "var(--success)",
    featured: false,
  },
  {
    title: "Command palette",
    description:
      "Press Ctrl+K to search every editor command. Right-click a selected element to duplicate it, change its order, or delete it without leaving the canvas.",
    tag: "Editor",
    accent: "var(--orange)",
    featured: false,
  },
  {
    title: "Generation history",
    description:
      "Every generation is saved per project. Browse past versions by thumbnail, restore a previous canvas, or delete entries you no longer need.",
    tag: "History",
    accent: "var(--info)",
    featured: false,
  },
  {
    title: "Developer mode",
    description:
      "Copy CSS, React, SVG, and JSON for any selected element. Design tokens and the brand kit keep colors and type consistent across exports.",
    tag: "Developer",
    accent: "var(--orange)",
    featured: false,
  },
];

export default function Bento() {
  const ref = useReveal() as React.RefObject<HTMLElement>;

  return (
    <section
      ref={ref as React.RefObject<HTMLDivElement>}
      className="flex flex-col w-full bg-[var(--surface-base)] py-16 px-6 md:py-24 md:px-[80px] lg:px-[120px] gap-10 md:gap-12"
    >
      <div className="flex flex-col gap-4 max-w-[640px]">
        <span className="font-sans text-[12px] font-semibold text-[var(--accent-text)]">
          Capabilities
        </span>
        <h2
          className="font-display font-bold text-[var(--text-primary)] leading-[1.1]"
          style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "-0.03em" }}
        >
          What&apos;s inside the editor.
        </h2>
        <p className="font-sans text-[14px] leading-[1.6] text-[var(--text-body)]">
          A focused canvas with the controls you need and nothing you don&apos;t.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <BentoCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}

function BentoCard({ item }: { item: (typeof items)[0] }) {
  return (
    <div
      className={`flex min-h-[220px] flex-col gap-5 rounded-[var(--radius-lg)] border p-6 md:p-7 ${
        item.featured ? "md:col-span-2 lg:col-span-3" : ""
      }`}
      style={{
        backgroundColor: item.featured ? "var(--accent)" : "var(--surface-base)",
        borderColor: item.featured
          ? "var(--accent-line)"
          : "var(--line-default)",
      }}
    >
      <h3
        className="font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em]"
        style={{ color: item.featured ? "var(--accent-ink)" : "var(--text-primary)" }}
      >
        {item.title}
      </h3>
      <p
        className="max-w-[720px] font-sans text-[14px] leading-[1.6]"
        style={{ color: item.featured ? "var(--accent-ink)" : "var(--text-body)" }}
      >
        {item.description}
      </p>
      <span
        className="mt-auto self-start font-sans text-[12px] font-semibold"
        style={{
          color: item.featured
            ? "var(--accent-ink)"
            : item.accent === "var(--accent)"
              ? "var(--accent-text)"
              : item.accent,
        }}
      >
        {item.tag}
      </span>
    </div>
  );
}
