import Link from "next/link";
import type { ReactNode } from "react";
import { Github } from "lucide-react";

type FooterLink = {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
};

const iconProps = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const productLinks: FooterLink[] = [
  {
    label: "Features",
    href: "#features",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    label: "Compare",
    href: "#comparison",
    icon: (
      <svg {...iconProps}>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    label: "Showcase",
    href: "#showcase",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
  },
  {
    label: "FAQ",
    href: "#faq",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    label: "Pricing",
    href: "#pricing",
    icon: (
      <svg {...iconProps}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

const openSourceLinks: FooterLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/MuhammadTanveerAbbas/Readlyn",
    external: true,
    icon: <Github {...iconProps} />,
  },
  {
    label: "Report an issue",
    href: "https://github.com/MuhammadTanveerAbbas/Readlyn/issues",
    external: true,
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
];

const legalLinks: FooterLink[] = [
  {
    label: "Privacy",
    href: "/privacy",
    icon: (
      <svg {...iconProps}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    label: "Terms",
    href: "/terms",
    icon: (
      <svg {...iconProps}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
];

function LinkItem({ link }: { link: FooterLink }) {
  const className =
    "group flex min-h-[44px] items-center gap-2 font-sans text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200 w-fit";
  const icon = (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line-subtle)] text-[var(--text-faint)] transition-colors duration-200 group-hover:border-[var(--accent-line)] group-hover:text-[var(--accent-text)]">
      {link.icon}
    </span>
  );

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {icon}
        {link.label}
      </a>
    );
  }

  if (link.href.startsWith("#")) {
    return (
      <a href={link.href} className={className}>
        {icon}
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {icon}
      {link.label}
    </Link>
  );
}

function LinkGroup({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-sans text-[11px] font-semibold text-[var(--text-muted)]">
        {title}
      </span>
      <div className="flex flex-col">
        {links.map((link) => (
          <LinkItem key={link.label} link={link} />
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative flex w-full flex-col bg-[var(--surface-base)]">
      <div className="h-px w-full bg-[var(--line-default)]" />

      <div className="grid w-full grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 md:px-10 lg:grid-cols-4 lg:px-[120px] lg:py-12">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-1 lg:pr-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/Readlyn.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <span className="font-sans text-[13px] font-bold tracking-[2px] text-[var(--text-primary)]">
              READLYN
            </span>
          </div>
          <p className="max-w-[240px] font-sans text-[12px] leading-[1.6] text-[var(--text-muted)]">
            AI infographic generator. Describe a topic, get a structured visual in seconds.
          </p>
        </div>

        <LinkGroup title="Product" links={productLinks} />
        <LinkGroup title="Open Source" links={openSourceLinks} />
        <div className="col-span-2 sm:col-span-1">
          <LinkGroup title="Legal" links={legalLinks} />
        </div>
      </div>

      <div className="h-px w-full bg-[var(--line-default)]" />

      <div className="flex flex-col items-center justify-center gap-3 px-6 py-5 text-center sm:flex-row sm:flex-wrap sm:justify-center lg:justify-between lg:px-[120px]">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="font-sans text-[11px] text-[var(--text-muted)]">
            © 2026 Readlyn
          </span>
          <span className="h-3 w-px bg-[var(--line-default)]" />
          <span className="font-sans text-[11px] text-[var(--text-body)]">
            Built in public. MIT License.
          </span>
        </div>
        <a
          href="https://muhammadtanveerabbas.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center font-sans text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200"
        >
          Built by Tanveer
        </a>
      </div>
    </footer>
  );
}
