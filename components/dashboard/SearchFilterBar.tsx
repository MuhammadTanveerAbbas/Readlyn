"use client";

import { Search, SlidersHorizontal, Grid3x3, LayoutGrid } from "lucide-react";

interface SearchFilterBarProps {
  search: string;
  setSearch: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
}

export default function SearchFilterBar({
  search,
  setSearch,
  sort,
  setSort,
  viewMode,
  setViewMode,
}: SearchFilterBarProps) {

  return (
    <div className="mb-6 pb-2">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-faint)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="h-11 w-full rounded-lg border border-[var(--line-default)] bg-[var(--surface-base)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-[color,background-color,border-color,opacity,box-shadow,transform]"
          />
        </div>

        {/* Sort */}
        <div className="flex gap-2">
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-faint)] pointer-events-none" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-11 appearance-none rounded-lg border border-[var(--line-default)] bg-[var(--surface-base)] pl-10 pr-10 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-[color,background-color,border-color,opacity,box-shadow,transform] cursor-pointer"
            >
              <option value="updated">Last Edited</option>
              <option value="created">Date Created</option>
              <option value="name">Name A-Z</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg
                className="h-4 w-4 text-[var(--text-faint)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {/* View mode toggle */}
          <div className="flex items-center gap-1 rounded-lg border border-[var(--line-default)] bg-[var(--surface-base)] p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex h-9 w-9 items-center justify-center rounded-md transition-[color,background-color,border-color,opacity,box-shadow,transform] ${
                viewMode === "grid"
                  ? "bg-[var(--accent)] text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--fill-default)]"
              }`}
              title="Grid view"
            >
              <Grid3x3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`flex h-9 w-9 items-center justify-center rounded-md transition-[color,background-color,border-color,opacity,box-shadow,transform] ${
                viewMode === "list"
                  ? "bg-[var(--accent)] text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--fill-default)]"
              }`}
              title="List view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active filters indicator */}
      {search && (
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-[var(--text-muted)]">Searching for:</span>
          <div className="flex items-center gap-1.5 rounded-md bg-[var(--accent)]/10 border border-[var(--accent)]/20 px-2 py-1">
            <span className="text-xs font-medium text-[var(--accent-text)]">{search}</span>
            <button
              onClick={() => setSearch("")}
              className="text-[var(--accent-text)] hover:text-[var(--accent-hover)] transition-colors"
            >
              <svg
                className="h-3 w-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
