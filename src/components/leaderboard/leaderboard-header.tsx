"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { SeccionFilter } from "@/types/alumno";
import {
  AnimatedSearchIcon,
  AnimatedTrophy,
  LiveIndicator,
} from "@/components/leaderboard/animated-icons";
import { cn } from "@/lib/utils";

interface LeaderboardHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  section: SeccionFilter;
  onSectionChange: (value: SeccionFilter) => void;
  totalCount: number;
}

const sections: {
  value: SeccionFilter;
  label: string;
  shortLabel: string;
}[] = [
  { value: "all", label: "Todos", shortLabel: "Todos" },
  { value: "A", label: "Sección A", shortLabel: "Sec. A" },
  { value: "B", label: "Sección B", shortLabel: "Sec. B" },
];

export function LeaderboardHeader({
  search,
  onSearchChange,
  section,
  onSectionChange,
  totalCount,
}: LeaderboardHeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-4"
    >
      {/* Hero */}
      <div className="glass-panel rounded-3xl px-5 py-5 sm:px-6 sm:py-6">
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.05, type: "spring", stiffness: 320 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-100 to-yellow-50 px-3.5 py-1.5 text-xs font-bold text-amber-900 ring-1 ring-amber-200/60"
        >
          <AnimatedTrophy size="sm" />
          Clasificación oficial
        </motion.div>

        <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-stone-900 sm:text-4xl">
          Liga de Puntos
        </h1>

        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-500">
          <span className="font-medium text-stone-700">
            {totalCount} estudiantes
          </span>
          <span className="hidden text-stone-300 sm:inline">·</span>
          <LiveIndicator />
        </p>
      </div>

      {/* Toolbar: filters + search */}
      <div className="glass-panel space-y-3 rounded-3xl p-3 sm:p-4 lg:flex lg:items-center lg:gap-4 lg:space-y-0">
        <nav
          className="segmented-control w-full shrink-0 lg:max-w-sm"
          aria-label="Filtrar por sección"
        >
          {sections.map((item) => {
            const isActive = section === item.value;
            return (
              <motion.button
                key={item.value}
                type="button"
                onClick={() => onSectionChange(item.value)}
                whileTap={{ scale: 0.96 }}
                className={cn(
                  "segment-btn px-2 sm:px-4",
                  isActive ? "segment-btn-active" : "segment-btn-inactive",
                )}
                aria-pressed={isActive}
              >
                <span className="sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>

        <div
          className={cn(
            "search-field relative flex w-full flex-1 items-center",
            searchFocused && "ring-0",
          )}
        >
          <AnimatedSearchIcon active={searchFocused || search.length > 0} />
          <input
            type="search"
            placeholder="Buscar estudiante..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            aria-label="Buscar estudiante"
            className="h-11 w-full rounded-full bg-transparent py-2 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none sm:h-11"
            autoComplete="off"
            enterKeyHint="search"
          />
        </div>
      </div>
    </motion.header>
  );
}

export function LeaderboardHeaderSkeleton() {
  return (
    <div className="space-y-4">
      <div className="glass-panel space-y-3 rounded-3xl p-5 sm:p-6">
        <div className="h-7 w-40 animate-pulse rounded-full bg-stone-200/80" />
        <div className="h-9 w-56 animate-pulse rounded-xl bg-stone-200/80 sm:h-10 sm:w-64" />
        <div className="h-4 w-44 animate-pulse rounded bg-stone-200/60" />
      </div>
      <div className="glass-panel space-y-3 rounded-3xl p-3 sm:p-4">
        <div className="h-11 animate-pulse rounded-full bg-stone-200/80" />
        <div className="h-11 animate-pulse rounded-full bg-stone-200/80" />
      </div>
    </div>
  );
}

export function PodiumSkeleton() {
  return (
    <div className="glass-panel flex items-end justify-center gap-2 rounded-3xl px-3 py-8 sm:gap-4 sm:px-6 md:gap-6">
      {[88, 120, 72].map((h, i) => (
        <div key={i} className="flex flex-col items-center gap-3">
          <div className="h-14 w-14 animate-pulse rounded-full bg-stone-200/80 sm:h-16 sm:w-16" />
          <div
            className="w-20 animate-pulse rounded-t-2xl bg-stone-200/80 sm:w-24 md:w-28"
            style={{ height: h }}
          />
        </div>
      ))}
    </div>
  );
}

export function RankingListSkeleton() {
  return (
    <div className="glass-card overflow-hidden rounded-3xl">
      <div className="border-b border-stone-100 px-5 py-3.5">
        <div className="h-4 w-36 animate-pulse rounded bg-stone-200/80" />
      </div>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 border-b border-stone-100 px-4 py-4 last:border-0 sm:gap-4 sm:px-5"
        >
          <div className="h-9 w-9 animate-pulse rounded-full bg-stone-200/80" />
          <div className="h-11 w-11 animate-pulse rounded-full bg-stone-200/80" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-36 animate-pulse rounded bg-stone-200/80 sm:w-44" />
            <div className="h-3 w-20 animate-pulse rounded bg-stone-200/60" />
          </div>
          <div className="h-8 w-14 animate-pulse rounded-full bg-stone-200/80" />
        </div>
      ))}
    </div>
  );
}
