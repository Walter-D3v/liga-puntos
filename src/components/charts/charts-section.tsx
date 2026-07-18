"use client";

import { motion } from "framer-motion";
import { TopStudentsBarChart } from "@/components/charts/bar-chart";
import { SectionPieChart } from "@/components/charts/pie-chart";
import { ScoreAreaChart } from "@/components/charts/area-chart";
import { Card } from "@/components/ui/card";
import type {
  RankedAlumno,
  ScoreDistributionBucket,
  SectionDistribution,
} from "@/types/alumno";

interface ChartsSectionProps {
  topStudents: RankedAlumno[];
  sectionDistribution: SectionDistribution[];
  scoreDistribution: ScoreDistributionBucket[];
}

export function ChartsSection({
  topStudents,
  sectionDistribution,
  scoreDistribution,
}: ChartsSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3"
    >
      <TopStudentsBarChart students={topStudents} />
      <SectionPieChart data={sectionDistribution} />
      <ScoreAreaChart data={scoreDistribution} />
    </motion.div>
  );
}

export function ChartsSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      <Card className="xl:col-span-2 p-6">
        <div className="mb-4 h-6 w-48 animate-pulse rounded bg-white/8" />
        <div className="h-[320px] animate-pulse rounded-xl bg-white/5" />
      </Card>
      <Card className="p-6">
        <div className="mb-4 h-6 w-40 animate-pulse rounded bg-white/8" />
        <div className="h-[320px] animate-pulse rounded-xl bg-white/5" />
      </Card>
      <Card className="lg:col-span-2 xl:col-span-3 p-6">
        <div className="mb-4 h-6 w-44 animate-pulse rounded bg-white/8" />
        <div className="h-[280px] animate-pulse rounded-xl bg-white/5" />
      </Card>
    </div>
  );
}
