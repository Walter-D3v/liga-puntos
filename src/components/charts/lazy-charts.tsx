"use client";

import dynamic from "next/dynamic";
import { ChartsSkeleton } from "@/components/charts/charts-section";
import type {
  RankedAlumno,
  ScoreDistributionBucket,
  SectionDistribution,
} from "@/types/alumno";

const ChartsSection = dynamic(
  () =>
    import("@/components/charts/charts-section").then((mod) => mod.ChartsSection),
  {
    ssr: false,
    loading: () => <ChartsSkeleton />,
  },
);

interface LazyChartsProps {
  topStudents: RankedAlumno[];
  sectionDistribution: SectionDistribution[];
  scoreDistribution: ScoreDistributionBucket[];
}

export function LazyCharts(props: LazyChartsProps) {
  return <ChartsSection {...props} />;
}
