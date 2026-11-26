"use client";

import { useEffect } from "react";

export default function ProtectedError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to error tracking service in production
    console.error("[protected] render error:", error.message);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--surface-sunken)] flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 max-w-md text-center px-6">
        <div
          className="flex items-center justify-center w-16 h-16 rounded-2xl"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="var(--danger)" strokeWidth="1.5" />
            <path
              d="M12 7v5M12 15v1"
              stroke="var(--danger)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            An unexpected error occurred. Your work is safe, try refreshing the
            page.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={reset}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--text-primary)] text-sm font-semibold transition-[color,background-color,border-color,opacity,box-shadow,transform]"
          >
            Try again
          </button>
          <a
            href="/dashboard"
            className="px-4 py-2 rounded-lg border border-[var(--line-default)] text-[var(--text-body)] hover:text-[var(--text-primary)] text-sm transition-[color,background-color,border-color,opacity,box-shadow,transform]"
          >
            Go to dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
