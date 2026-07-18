"use client";

import { motion } from "framer-motion";
import { AnimatedInboxIcon } from "@/components/leaderboard/animated-icons";

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center sm:py-20"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-50 ring-1 ring-amber-200/50">
        <AnimatedInboxIcon />
      </div>
      <h3 className="text-lg font-bold text-stone-900">
        No hay estudiantes
      </h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-500">
        No se encontraron resultados. Prueba otro filtro o espera a que se
        actualicen los datos.
      </p>
    </motion.div>
  );
}
