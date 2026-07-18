"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  AnimatedAlertIcon,
  AnimatedRefreshIcon,
} from "@/components/leaderboard/animated-icons";

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card flex flex-col items-center justify-center rounded-3xl border-red-200 bg-red-50/50 py-16 text-center"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100">
        <AnimatedAlertIcon />
      </div>
      <h3 className="text-lg font-semibold text-stone-900">
        Error al cargar la liga
      </h3>
      <p className="mt-2 max-w-md px-4 text-sm text-muted-foreground">
        {message ?? "No se pudo conectar con los datos. Intenta de nuevo."}
      </p>
      <Button onClick={onRetry} className="mt-6 gap-2">
        <AnimatedRefreshIcon />
        Reintentar
      </Button>
    </motion.div>
  );
}
