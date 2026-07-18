"use client";

import { motion } from "framer-motion";
import {
  Award,
  BarChart3,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { DashboardStats } from "@/types/alumno";
import { formatNumber } from "@/utils/stats";

interface MetricCardsProps {
  stats: DashboardStats;
}

const metrics = [
  {
    key: "totalStudents" as const,
    label: "Total Estudiantes",
    icon: Users,
    gradient: "from-indigo-500/20 to-violet-500/5",
    iconColor: "text-indigo-400",
    format: (v: number) => formatNumber(v),
  },
  {
    key: "averageScore" as const,
    label: "Promedio",
    icon: BarChart3,
    gradient: "from-cyan-500/20 to-blue-500/5",
    iconColor: "text-cyan-400",
    format: (v: number) => v.toFixed(1),
  },
  {
    key: "highestScore" as const,
    label: "Puntaje Máximo",
    icon: TrendingUp,
    gradient: "from-emerald-500/20 to-teal-500/5",
    iconColor: "text-emerald-400",
    format: (v: number) => formatNumber(v),
  },
  {
    key: "lowestScore" as const,
    label: "Puntaje Mínimo",
    icon: TrendingDown,
    gradient: "from-rose-500/20 to-orange-500/5",
    iconColor: "text-rose-400",
    format: (v: number) => formatNumber(v),
  },
  {
    key: "totalPoints" as const,
    label: "Puntos Totales",
    icon: Award,
    gradient: "from-amber-500/20 to-yellow-500/5",
    iconColor: "text-amber-400",
    format: (v: number) => formatNumber(v),
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

export function MetricCards({ stats }: MetricCardsProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
    >
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const value = stats[metric.key];

        return (
          <motion.div key={metric.key} variants={item}>
            <Card
              className={`group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 bg-gradient-to-br ${metric.gradient}`}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {metric.label}
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight">
                      {metric.format(value)}
                    </p>
                  </div>
                  <div
                    className={`rounded-xl bg-white/5 p-2.5 ${metric.iconColor} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export function MetricCardsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Card key={i} className="p-5">
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <div className="h-3 w-24 animate-pulse rounded bg-white/8" />
              <div className="h-8 w-16 animate-pulse rounded bg-white/8" />
            </div>
            <div className="h-10 w-10 animate-pulse rounded-xl bg-white/8" />
          </div>
        </Card>
      ))}
    </div>
  );
}
