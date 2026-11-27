"use client";

import { useReveal } from "@/hooks/use-reveal";

const steps = [
  {
    number: "01",
    title: "Describe your topic",
    description:
      "Type any topic or paste your content. Pick a layout archetype (Steps, Stats, Timeline, etc.) and a color theme.",
    color: "var(--accent-text)",
    detail: "Seconds",
  },
  {
    number: "02",
    title: "AI builds the infographic",
    description:
      "Groq returns a validated infographic document with real element positions, streamed live to your canvas.",
    color: "var(--orange)",
    detail: "Streamed live",
  },
  {
    number: "03",
    title: "Edit and export",
    description:
      "Drag, resize, recolor, and edit text on the Fabric.js canvas. Export as PNG, SVG, or JSON, or generate a multi-size ZIP.",
    color: "var(--success)",
    detail: "PNG, SVG, JSON",
  },
];

export default function HowItWorks() {
  const ref = useReveal() as React.RefObject<HTMLElement>;

  return (
    <section
      ref={ref as React.RefObject<HTMLDivElement>}
      className="flex flex-col w-full bg-[var(--surface-base)] py-16 px-6 md:py-24 md:px-[80px] lg:px-[120px] gap-10 md:gap-14"
    >
      <div className="flex flex-col gap-4 max-w-[640px]">
        <span className="font-sans text-[12px] font-semibold text-[var(--accent-text)]">
          How it works
        </span>
        <h2
          className="font-display font-bold text-[var(--text-primary)] leading-[1.1]"
          style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "-0.03em" }}
        >
          Three steps. Prompt to export.
        </h2>
        <p className="font-sans text-[14px] leading-[1.6] text-[var(--text-body)]">
          No design skills needed. Just describe what you want.
        </p>
      </div>

      <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-5 top-4 w-px bg-[var(--line-default)] md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute left-6 right-6 top-5 hidden h-px bg-[var(--line-default)] md:block"
        />

        {steps.map((step) => (
          <div key={step.number} className="relative flex gap-5 md:block">
            <div
              className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-full)] border bg-[var(--surface-base)] font-sans text-[13px] font-bold"
              style={{
                borderColor: `color-mix(in srgb, ${step.color} 40%, transparent)`,
                color: step.color,
              }}
            >
              {step.number}
            </div>
            <div className="flex flex-col gap-3 md:mt-7">
              <span
                className="font-sans text-[12px] font-semibold"
                style={{ color: step.color }}
              >
                {step.detail}
              </span>
              <h3 className="font-display text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="font-sans text-[14px] leading-[1.6] text-[var(--text-body)]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
