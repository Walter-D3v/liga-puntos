"use client";

import { useAlumnos } from "@/hooks/use-alumnos";
import { useLeaderboardFilters } from "@/hooks/use-leaderboard-filters";
import {
  LeaderboardHeader,
  LeaderboardHeaderSkeleton,
  PodiumSkeleton,
} from "@/components/leaderboard/leaderboard-header";
import { Podium } from "@/components/leaderboard/podium";
import { RankingList, RankingListSkeleton } from "@/components/leaderboard/ranking-list";
import { EmptyState } from "@/components/leaderboard/empty-state";
import { ErrorState } from "@/components/leaderboard/error-state";
import { PwaInstallPrompt } from "@/components/pwa/install-prompt";

export function LeaderboardView() {
  const { data, error, isLoading, mutate } = useAlumnos();
  const {
    search,
    setSearch,
    section,
    setSection,
    rankedStudents,
    totalCount,
  } = useLeaderboardFilters(data);

  const hasData = rankedStudents.length > 0;
  const showPodium = rankedStudents.length >= 3;

  return (
    <div className="leaderboard-bg min-h-screen min-h-[100dvh]">
      <div className="safe-pwa mx-auto w-full max-w-lg px-4 sm:max-w-2xl sm:px-6 lg:max-w-4xl xl:max-w-5xl">
        <div className="pb-6 pt-2 sm:pb-10 sm:pt-4">
          {isLoading && !data ? (
            <div className="space-y-5">
              <LeaderboardHeaderSkeleton />
              <PodiumSkeleton />
              <RankingListSkeleton />
            </div>
          ) : (
            <>
              <LeaderboardHeader
                search={search}
                onSearchChange={setSearch}
                section={section}
                onSectionChange={setSection}
                totalCount={totalCount}
              />

              {error && (
                <div className="mt-6">
                  <ErrorState message={error.message} onRetry={() => mutate()} />
                </div>
              )}

              {!error && !hasData && (
                <div className="mt-6">
                  <EmptyState />
                </div>
              )}

              {!error && hasData && (
                <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
                  {showPodium && (
                    <div className="glass-panel overflow-hidden rounded-3xl">
                      <Podium students={rankedStudents} />
                    </div>
                  )}
                  <RankingList students={rankedStudents} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <PwaInstallPrompt />
    </div>
  );
}
