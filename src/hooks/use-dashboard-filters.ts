"use client";

import { useMemo, useState } from "react";
import type { Alumno, SeccionFilter } from "@/types/alumno";
import {
  computeStats,
  filterBySearch,
  filterBySection,
  getScoreDistribution,
  getSectionDistribution,
  getTopStudents,
} from "@/utils/stats";

export function useDashboardFilters(data: Alumno[] | undefined) {
  const [search, setSearch] = useState("");
  const [section, setSection] = useState<SeccionFilter>("all");

  const filteredData = useMemo(() => {
    if (!data) return [];
    const bySection = filterBySection(data, section);
    return filterBySearch(bySection, search);
  }, [data, section, search]);

  const stats = useMemo(() => computeStats(filteredData), [filteredData]);
  const topStudents = useMemo(
    () => getTopStudents(filteredData, 10),
    [filteredData],
  );
  const sectionDistribution = useMemo(
    () => getSectionDistribution(filteredData),
    [filteredData],
  );
  const scoreDistribution = useMemo(
    () => getScoreDistribution(filteredData),
    [filteredData],
  );

  return {
    search,
    setSearch,
    section,
    setSection,
    filteredData,
    stats,
    topStudents,
    sectionDistribution,
    scoreDistribution,
  };
}
