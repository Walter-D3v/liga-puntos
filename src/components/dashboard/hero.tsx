"use client";

import { motion } from "framer-motion";
import { Sparkles, Trophy } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-8 pt-12 md:pb-12 md:pt-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-200"
        >
          <Sparkles className="h-4 w-4" />
          Clasificación en tiempo real
        </motion.div>

        <h1 className="bg-gradient-to-br from-white via-white to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl lg:text-7xl">
          Liga de Puntos
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
          Clasificación oficial del curso
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400"
        >
          <Trophy className="h-4 w-4 text-amber-400" />
          Actualización automática cada 10 segundos
        </motion.div>
      </motion.div>
    </section>
  );
}
