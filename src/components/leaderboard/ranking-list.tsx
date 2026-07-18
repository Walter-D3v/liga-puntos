"use client";

import { motion } from "framer-motion";
import type { RankedAlumno } from "@/types/alumno";
import {
  AnimatedAvatar,
  AnimatedEmoji,
  AnimatedRankIcon,
} from "@/components/leaderboard/animated-icons";
import {
  formatPoints,
  getDisplayName,
  getRankTier,
} from "@/utils/ranks";
import { getAvatarColor, getInitials } from "@/utils/stats";
import { cn } from "@/lib/utils";

interface LeaderboardItemProps {
  student: RankedAlumno;
  index: number;
}

export function LeaderboardItem({ student, index }: LeaderboardItemProps) {
  const tier = getRankTier(student.puntos, student.rank);

  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.5), duration: 0.35, ease: "easeOut" }}
      className={cn(
        "rank-row grid grid-cols-[auto_auto_1fr_auto] items-center gap-x-3 gap-y-0 px-4 py-3.5 sm:grid-cols-[auto_auto_1fr_auto_auto] sm:gap-x-4 sm:px-5 sm:py-4",
        student.rank <= 3 && "bg-amber-50/50",
      )}
    >
      <AnimatedRankIcon rank={student.rank} />

      <AnimatedAvatar
        delay={index * 0.02}
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-sm sm:h-11 sm:w-11 sm:text-sm",
          getAvatarColor(student.alumno),
        )}
      >
        {getInitials(student.alumno)}
      </AnimatedAvatar>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-stone-900 sm:text-base">
          {getDisplayName(student.alumno)}
        </p>
        <p className="truncate text-xs text-stone-500">
          Sección {student.seccion}
        </p>
      </div>

      {/* Tier — tablet+ */}
      <div className="hidden items-center gap-1.5 sm:flex">
        <AnimatedEmoji emoji={tier.emoji} index={index} />
        <span className="max-w-[7rem] truncate text-xs font-medium text-stone-500 lg:max-w-none">
          {tier.label}
        </span>
      </div>

      {/* Points */}
      <div className="flex items-center gap-1.5 text-right sm:gap-2">
        <span className="text-sm sm:hidden">
          <AnimatedEmoji emoji={tier.emoji} index={index} />
        </span>
        <div>
          <p className="text-base font-bold tabular-nums leading-none text-stone-900 sm:text-lg">
            {formatPoints(student.puntos)}
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-stone-400">
            pts
          </p>
        </div>
      </div>
    </motion.li>
  );
}

interface RankingListProps {
  students: RankedAlumno[];
}

export function RankingList({ students }: RankingListProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      className="glass-card overflow-hidden rounded-3xl"
    >
      <div className="flex items-center justify-between border-b border-stone-100/80 px-4 py-3.5 sm:px-5">
        <h2 className="text-sm font-bold text-stone-800">
          Clasificación completa
        </h2>
        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-500">
          {students.length}
        </span>
      </div>

      {/* Column headers — desktop */}
      <div className="hidden border-b border-stone-100/60 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400 sm:grid sm:grid-cols-[auto_auto_1fr_auto_auto] sm:items-center sm:gap-x-4">
        <span className="w-9 text-center">#</span>
        <span className="w-11" />
        <span>Estudiante</span>
        <span className="w-36 text-center">Nivel</span>
        <span className="w-16 text-right">Puntos</span>
      </div>

      <ul className="divide-y divide-stone-100/80">
        {students.map((student, index) => (
          <LeaderboardItem
            key={`${student.alumno}-${student.rank}`}
            student={student}
            index={index}
          />
        ))}
      </ul>
    </motion.section>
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
          <div className="h-10 w-10 animate-pulse rounded-full bg-stone-200/80 sm:h-11 sm:w-11" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-36 animate-pulse rounded bg-stone-200/80" />
            <div className="h-3 w-20 animate-pulse rounded bg-stone-200/60" />
          </div>
          <div className="h-8 w-14 animate-pulse rounded-full bg-stone-200/80" />
        </div>
      ))}
    </div>
  );
}
