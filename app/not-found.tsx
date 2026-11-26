import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--surface-sunken)] flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 max-w-md text-center px-6">
        <p className="font-sans text-[11px] text-[var(--accent-text)]">
          404
        </p>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
          Page not found
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--text-primary)] text-sm font-semibold transition-[color,background-color,border-color,opacity,box-shadow,transform]"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
