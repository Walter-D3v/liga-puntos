"use client";

import { Badge } from "@/components/ui/badge";
import type { RankedAlumno } from "@/types/alumno";
import {
  AnimatedAvatar,
  AnimatedMedal,
  AnimatedPointsBadge,
  AnimatedPodium,
  AnimatedSectionBadge,
} from "@/components/leaderboard/animated-icons";
import { formatPoints, getShortName } from "@/utils/ranks";
import { getAvatarColor, getInitials } from "@/utils/stats";
import { cn } from "@/lib/utils";

interface PodiumProps {
  students: RankedAlumno[];
}

const medalStyles = {
  1: {
    ring: "ring-amber-400",
    medal: "text-amber-500",
    height: "h-28 sm:h-36 md:h-44",
    pedestal: "w-[5.5rem] sm:w-28 md:w-32",
    avatar: "h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24",
    variant: "gold" as const,
  },
  2: {
    ring: "ring-stone-300",
    medal: "text-stone-400",
    height: "h-24 sm:h-28 md:h-32",
    pedestal: "w-20 sm:w-24 md:w-28",
    avatar: "h-14 w-14 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]",
    variant: "silver" as const,
  },
  3: {
    ring: "ring-orange-300",
    medal: "text-orange-400",
    height: "h-20 sm:h-24 md:h-28",
    pedestal: "w-[4.5rem] sm:w-20 md:w-28",
    avatar: "h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16",
    variant: "bronze" as const,
  },
} as const;

function PodiumSpot({
  student,
  position,
}: {
  student: RankedAlumno;
  position: 1 | 2 | 3;
}) {
  const style = medalStyles[position];
  const isFirst = position === 1;

  return (
    <AnimatedPodium
      position={position}
      className={cn(
        "min-w-0 flex-1",
        isFirst ? "order-2 z-10" : position === 2 ? "order-1" : "order-3",
        isFirst ? "sm:scale-105" : "mt-3 sm:mt-5 md:mt-6",
      )}
    >
      <div className="mb-2 flex flex-col items-center text-center sm:mb-3">
        <AnimatedAvatar
          delay={position * 0.1}
          floating
          className={cn(
            "relative mb-1.5 flex items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ring-4 sm:mb-2 sm:text-base md:text-lg",
            getAvatarColor(student.alumno),
            style.ring,
            style.avatar,
          )}
        >
          {getInitials(student.alumno)}
          <AnimatedSectionBadge section={student.seccion} />
        </AnimatedAvatar>

        <p className="max-w-[5.5rem] truncate text-xs font-bold text-stone-900 sm:max-w-[7rem] sm:text-sm md:max-w-[9rem] md:text-base">
          {getShortName(student.alumno)}
        </p>

        <AnimatedPointsBadge>
          <Badge variant="points" className="mt-1.5 text-[10px] sm:mt-2 sm:text-xs">
            {formatPoints(student.puntos)} pts
          </Badge>
        </AnimatedPointsBadge>
      </div>

      <div
        className={cn(
          "podium-cylinder relative mx-auto flex items-start justify-center rounded-t-xl sm:rounded-t-2xl",
          style.height,
          style.pedestal,
        )}
      >
        <div className="mt-3 sm:mt-4">
          <AnimatedMedal
            className={cn(
              "h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10",
              style.medal,
            )}
            variant={style.variant}
          />
        </div>
        <span className="absolute bottom-2 text-base font-black text-amber-900/70 sm:bottom-3 sm:text-lg">
          {position}
        </span>
      </div>
    </AnimatedPodium>
  );
}

export function Podium({ students }: PodiumProps) {
  const first = students.find((s) => s.rank === 1);
  const second = students.find((s) => s.rank === 2);
  const third = students.find((s) => s.rank === 3);

  if (!first) return null;

  return (
    <section className="px-2 pt-5 pb-3 sm:px-4 sm:pt-6 sm:pb-4 md:px-6">
      <div className="mx-auto flex max-w-xl items-end justify-center gap-1 sm:gap-3 md:max-w-2xl md:gap-5">
        {second && <PodiumSpot student={second} position={2} />}
        <PodiumSpot student={first} position={1} />
        {third && <PodiumSpot student={third} position={3} />}
      </div>
    </section>
  );
}
