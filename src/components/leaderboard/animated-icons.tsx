"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  Inbox,
  Medal,
  RefreshCw,
  Search,
  Trophy,
} from "lucide-react";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

const ease = "easeInOut" as const;

export function AnimatedTrophy({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const mounted = useMounted();
  const sizes = { sm: "h-3.5 w-3.5", md: "h-4 w-4", lg: "h-8 w-8" };

  return (
    <motion.span
      className="inline-flex"
      initial={false}
      animate={mounted ? { rotate: [0, -14, 14, -7, 0], y: [0, -3, 0] } : undefined}
      transition={{
        duration: 2.2,
        repeat: Infinity,
        repeatDelay: 3.5,
        ease,
      }}
    >
      <Trophy className={cn(sizes[size], className)} />
    </motion.span>
  );
}

export function AnimatedMedal({
  className,
  variant = "gold",
}: {
  className?: string;
  variant?: "gold" | "silver" | "bronze";
}) {
  const mounted = useMounted();
  const delays = { gold: 0, silver: 0.4, bronze: 0.8 };

  return (
    <motion.span
      className="inline-flex"
      initial={false}
      animate={
        mounted
          ? { scale: [1, 1.18, 1], rotate: [0, 8, -8, 0] }
          : undefined
      }
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatDelay: 2.8,
        delay: delays[variant],
        ease,
      }}
    >
      <Medal className={cn("h-8 w-8 md:h-10 md:w-10", className)} />
    </motion.span>
  );
}

export function AnimatedRankIcon({
  rank,
  className,
}: {
  rank: number;
  className?: string;
}) {
  const mounted = useMounted();

  if (rank === 1) {
    return (
      <motion.div
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 ring-2 ring-amber-300",
          className,
        )}
        whileHover={{ scale: 1.12, rotate: 5 }}
        initial={false}
      >
        {mounted && (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-amber-400"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0, 0.6, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5 }}
          />
        )}
        <motion.span
          initial={false}
          animate={mounted ? { rotate: [0, -10, 10, 0] } : undefined}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 4 }}
        >
          <Trophy className="h-4 w-4 text-amber-600" />
        </motion.span>
      </motion.div>
    );
  }

  if (rank === 2) {
    return (
      <motion.div
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 ring-2 ring-stone-300",
          className,
        )}
        whileHover={{ scale: 1.1 }}
        initial={false}
        animate={mounted ? { y: [0, -2, 0] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2 }}
      >
        <Medal className="h-4 w-4 text-stone-500" />
      </motion.div>
    );
  }

  if (rank === 3) {
    return (
      <motion.div
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 ring-2 ring-orange-300",
          className,
        )}
        whileHover={{ scale: 1.1 }}
        initial={false}
        animate={mounted ? { y: [0, -2, 0] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5, delay: 0.3 }}
      >
        <Medal className="h-4 w-4 text-orange-500" />
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-stone-500 ring-1 ring-stone-200",
        className,
      )}
      whileHover={{ scale: 1.08 }}
      initial={false}
    >
      {rank}
    </motion.div>
  );
}

export function AnimatedEmoji({
  emoji,
  index = 0,
}: {
  emoji: string;
  index?: number;
}) {
  const mounted = useMounted();

  return (
    <motion.span
      className="inline-block text-base"
      initial={false}
      animate={
        mounted ? { scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] } : undefined
      }
      transition={{
        duration: 2.5,
        repeat: Infinity,
        repeatDelay: 3 + (index % 5) * 0.4,
        ease,
      }}
    >
      {emoji}
    </motion.span>
  );
}

export function AnimatedAvatar({
  children,
  className,
  delay = 0,
  floating = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  floating?: boolean;
}) {
  const mounted = useMounted();

  return (
    <motion.div
      className={className}
      initial={mounted ? { scale: 0.85, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1, y: mounted && floating ? [0, -4, 0] : 0 }}
      transition={{
        scale: { delay, duration: 0.4, type: "spring", stiffness: 260 },
        opacity: { delay, duration: 0.25 },
        y: floating
          ? { delay: delay + 0.5, duration: 3, repeat: Infinity, ease }
          : undefined,
      }}
      whileHover={{ scale: 1.08 }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedSectionBadge({ section }: { section: string }) {
  const mounted = useMounted();

  return (
    <motion.span
      className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-stone-900 shadow-md ring-1 ring-stone-200/80"
      initial={mounted ? { scale: 0 } : false}
      animate={mounted ? { scale: [1, 1.12, 1] } : { scale: 1 }}
      transition={{
        scale: {
          delay: 0.4,
          duration: 2,
          repeat: Infinity,
          repeatDelay: 4,
          ease,
        },
      }}
    >
      {section}
    </motion.span>
  );
}

export function AnimatedSearchIcon({ active }: { active?: boolean }) {
  const mounted = useMounted();

  return (
    <motion.span
      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
      initial={false}
      animate={
        mounted && active
          ? { scale: [1, 1.15, 1], x: [0, 2, 0] }
          : { scale: 1, x: 0 }
      }
      transition={{ duration: 1.2, repeat: active ? Infinity : 0, repeatDelay: 0.8 }}
    >
      <Search className="h-4 w-4 text-stone-400" />
    </motion.span>
  );
}

export function LiveIndicator() {
  const mounted = useMounted();

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="relative flex h-2 w-2">
        {mounted && (
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
            initial={false}
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span>en vivo</span>
    </span>
  );
}

export function AnimatedRefreshIcon() {
  return (
    <motion.span
      className="inline-flex"
      whileHover={{ rotate: 180 }}
      transition={{ duration: 0.4 }}
    >
      <RefreshCw className="h-4 w-4" />
    </motion.span>
  );
}

export function AnimatedInboxIcon() {
  const mounted = useMounted();

  return (
    <motion.div
      initial={false}
      animate={mounted ? { y: [0, -5, 0] } : undefined}
      transition={{ duration: 2.8, repeat: Infinity, ease }}
    >
      <Inbox className="h-8 w-8 text-amber-600" />
    </motion.div>
  );
}

export function AnimatedAlertIcon() {
  const mounted = useMounted();

  return (
    <motion.div
      initial={false}
      animate={mounted ? { scale: [1, 1.08, 1] } : undefined}
      transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2 }}
    >
      <AlertCircle className="h-7 w-7 text-red-500" />
    </motion.div>
  );
}

export function AnimatedPodium({
  children,
  position,
  className,
}: {
  children: React.ReactNode;
  position: 1 | 2 | 3;
  className?: string;
}) {
  const mounted = useMounted();

  return (
    <motion.div
      className={cn("flex flex-col items-center", className)}
      initial={mounted ? { opacity: 0, y: 40 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: position * 0.12,
        duration: 0.55,
        ease: "easeOut",
      }}
      style={{ originY: 1 }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedPointsBadge({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();

  return (
    <motion.div
      initial={mounted ? { scale: 0.9, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.06 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      {children}
    </motion.div>
  );
}
