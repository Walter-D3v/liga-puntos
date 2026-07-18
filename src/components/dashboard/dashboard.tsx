"use client";

import { EmptyState } from "@/components/dashboard/empty-state";
import { ErrorState } from "@/components/dashboard/error-state";
import { Hero } from "@/components/dashboard/hero";
import {
  MetricCards,
  MetricCardsSkeleton,
} from "@/components/dashboard/metric-cards";
import { SearchFilter } from "@/components/dashboard/search-filter";
import { LazyCharts } from "@/components/charts/lazy-charts";
import {
  Leaderboard,
  LeaderboardSkeleton,
} from "@/components/leaderboard/leaderboard";
import { useAlumnos } from "@/hooks/use-alumnos";
import { useDashboardFilters } from "@/hooks/use-dashboard-filters";

export function Dashboard() {
  const { data, error, isLoading, mutate } = useAlumnos();
  const {
    search,
    setSearch,
    section,
    setSection,
    filteredData,
    stats,
    topStudents,
    sectionDistribution,
    scoreDistribution,
  } = useDashboardFilters(data);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="gradient-orb gradient-orb-indigo -left-32 top-0 h-96 w-96" />
      <div className="gradient-orb gradient-orb-cyan -right-32 top-1/4 h-80 w-80" />
      <div className="gradient-orb gradient-orb-violet bottom-0 left-1/3 h-72 w-72" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <Hero />

        <div className="space-y-8">
          {error && (
            <ErrorState message={error.message} onRetry={() => mutate()} />
          )}

          {!error && isLoading && !data && (
            <>
              <MetricCardsSkeleton />
              <LeaderboardSkeleton />
              <div className="h-[320px] animate-pulse rounded-2xl bg-white/5" />
            </>
          )}

          {!error && !isLoading && Array.isArray(data) && data.length === 0 && (
            <EmptyState />
          )}

          {!error && Array.isArray(data) && data.length > 0 && (
            <>
              <SearchFilter
                search={search}
                onSearchChange={setSearch}
                section={section}
                onSectionChange={setSection}
              />

              {filteredData.length === 0 ? (
                <EmptyState />
              ) : (
                <>
                  <MetricCards stats={stats} />

                  <div className="grid gap-6 xl:grid-cols-5">
                    <div className="xl:col-span-2">
                      <Leaderboard students={topStudents} />
                    </div>
                    <div className="xl:col-span-3">
                      <LazyCharts
                        topStudents={topStudents}
                        sectionDistribution={sectionDistribution}
                        scoreDistribution={scoreDistribution}
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
