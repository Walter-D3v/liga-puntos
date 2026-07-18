"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { LeaderboardItem } from "@/components/leaderboard/leaderboard-item";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RankedAlumno } from "@/types/alumno";

interface LeaderboardProps {
  students: RankedAlumno[];
}

export function Leaderboard({ students }: LeaderboardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-amber-400" />
          <CardTitle>Top 10 — Clasificación</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.06 } },
          }}
          className="space-y-2"
        >
          {students.map((student) => (
            <LeaderboardItem
              key={`${student.alumno}-${student.rank}`}
              student={student}
            />
          ))}
        </motion.ul>
      </CardContent>
    </Card>
  );
}

export function LeaderboardSkeleton() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="h-6 w-48 animate-pulse rounded bg-white/8" />
      </CardHeader>
      <CardContent className="space-y-2">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-white/5 p-3"
          >
            <div className="h-6 w-8 animate-pulse rounded-full bg-white/8" />
            <div className="h-10 w-10 animate-pulse rounded-full bg-white/8" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-32 animate-pulse rounded bg-white/8" />
              <div className="h-5 w-16 animate-pulse rounded-full bg-white/8" />
            </div>
            <div className="h-7 w-16 animate-pulse rounded-full bg-white/8" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
