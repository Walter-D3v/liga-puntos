"use client";

import { useMemo, useState } from "react";
import type { Alumno, SeccionFilter } from "@/types/alumno";
import { filterBySearch, filterBySection, rankAlumnos } from "@/utils/stats";

export function useLeaderboardFilters(data: Alumno[] | undefined) {
  const [search, setSearch] = useState("");
  const [section, setSection] = useState<SeccionFilter>("all");

  const filteredData = useMemo(() => {
    if (!data) return [];
    const bySection = filterBySection(data, section);
    return filterBySearch(bySection, search);
  }, [data, section, search]);

  const rankedStudents = useMemo(
    () => rankAlumnos(filteredData),
    [filteredData],
  );

  return {
    search,
    setSearch,
    section,
    setSection,
    rankedStudents,
    totalCount: filteredData.length,
  };
}
