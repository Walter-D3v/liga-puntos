"use client";

import { motion } from "framer-motion";
import { Medal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { RankedAlumno } from "@/types/alumno";
import { getAvatarColor, getInitials } from "@/utils/stats";

function getRankBadgeVariant(rank: number) {
  if (rank === 1) return "gold" as const;
  if (rank === 2) return "silver" as const;
  if (rank === 3) return "bronze" as const;
  return "secondary" as const;
}

function RankBadge({ rank }: { rank: number }) {
  const variant = getRankBadgeVariant(rank);

  if (rank <= 3) {
    return (
      <Badge variant={variant} className="min-w-[2rem] justify-center gap-1">
        <Medal className="h-3 w-3" />
        {rank}
      </Badge>
    );
  }

  return (
    <Badge variant="secondary" className="min-w-[2rem] justify-center">
      {rank}
    </Badge>
  );
}

interface LeaderboardItemProps {
  student: RankedAlumno;
}

export function LeaderboardItem({ student }: LeaderboardItemProps) {
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, x: -16 },
        show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
      }}
      className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-all hover:border-white/10 hover:bg-white/[0.04]"
    >
      <RankBadge rank={student.rank} />

      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-semibold text-white ${getAvatarColor(student.alumno)}`}
      >
        {getInitials(student.alumno)}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{student.alumno}</p>
        <Badge variant="section" className="mt-1">
          Sección {student.seccion}
        </Badge>
      </div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="rounded-full bg-gradient-to-r from-indigo-500/20 to-violet-500/20 px-3 py-1 text-sm font-bold text-indigo-200 ring-1 ring-indigo-400/20"
      >
        {student.puntos} pts
      </motion.div>
    </motion.li>
  );
}
