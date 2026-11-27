export default function Logos() {
  const specs = [
    {
      value: "$0",
      title: "Free to start",
      detail:
        "No credit card and no trial timer. Every feature is open during early access.",
    },
    {
      value: "9",
      title: "Layouts, 5 themes",
      detail:
        "Steps, timeline, compare, funnel and more. Pick a structure, then edit every element on the canvas.",
    },
    {
      value: "4",
      title: "Ways to export",
      detail:
        "PNG, SVG, JSON, or a ZIP with five ready sizes. The source leaves with you.",
    },
  ];

  return (
    <section className="w-full border-y border-[var(--line-subtle)] bg-[var(--surface-base)] px-6 md:px-[80px] lg:px-[120px]">
      <div className="mx-auto grid w-full max-w-[1000px] grid-cols-1 md:grid-cols-3">
        {specs.map((spec) => (
          <div
            key={spec.title}
            className="flex flex-col gap-2 border-b border-[var(--line-subtle)] py-8 last:border-b-0 md:border-b-0 md:border-r md:py-12 md:pl-8 md:first:pl-0 md:last:border-r-0"
          >
            <span className="font-display text-[40px] font-bold leading-none tracking-[-0.03em] text-[var(--text-primary)] md:text-[44px]">
              {spec.value}
            </span>
            <span className="font-sans text-[14px] font-semibold text-[var(--text-secondary)]">
              {spec.title}
            </span>
            <p className="font-sans text-[14px] leading-[1.6] text-[var(--text-muted)]">
              {spec.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
