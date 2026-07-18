"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Crown, Rocket, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    window.dispatchEvent(new Event("welcome-modal-closed"));
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          key="welcome-backdrop"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            type="button"
            aria-label="Cerrar bienvenida"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-stone-900/45 backdrop-blur-lg"
          />

          <motion.div
            key="welcome-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            initial={{ opacity: 0, scale: 0.65, y: 30 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 18,
              },
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
              y: 20,
              transition: { duration: 0.2 },
            }}
            className="relative z-10 max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl bg-white shadow-2xl ring-1 ring-amber-200/60"
          >
            <div className="relative overflow-hidden rounded-t-3xl bg-gradient-to-br from-amber-300 via-yellow-300 to-amber-400 px-6 pb-8 pt-6 text-center">
              <button
                type="button"
                onClick={handleClose}
                className="absolute right-4 top-4 rounded-full bg-white/30 p-1.5 text-stone-800 backdrop-blur-sm transition hover:bg-white/50"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4" />
              </button>

              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 400 }}
                className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/40 shadow-sm backdrop-blur-sm"
              >
                <Sparkles className="h-7 w-7 text-amber-900" />
              </motion.div>

              <h2
                id="welcome-title"
                className="text-lg font-extrabold leading-snug text-stone-900 sm:text-xl"
              >
                🎯 ¡Bienvenidos a la liga de puntos de CASO CIM 6!
              </h2>
            </div>

            <div className="space-y-4 px-6 py-5 text-sm leading-relaxed text-stone-700 sm:text-base">
              <p>
                Aquí encontrarás el ranking oficial donde tus valientes puntos
                luchan por coronarse como el{" "}
                <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                  Rey o Reina del Aula
                  <Crown className="h-4 w-4" />
                </span>
                . 👑
              </p>

              <ul className="space-y-2.5 rounded-2xl bg-amber-50/80 p-4 ring-1 ring-amber-100">
                <li className="flex gap-2">
                  <span>🌟</span>
                  <span>¿Sos un crack que ya la rompe con su participación?</span>
                </li>
                <li className="flex gap-2">
                  <span>🙂</span>
                  <span>¿Estás en el promedio, caminando con paso firme?</span>
                </li>
                <li className="flex gap-2">
                  <span>⚠️</span>
                  <span>
                    ¿O necesitas un empujoncito para dejar de ser invisible?
                  </span>
                </li>
              </ul>

              <p className="font-medium text-stone-800">
                Actualizamos este tablero en tiempo real, así que ponete las
                pilas, ¡porque acá no se regalan puntos, se ganan! 🚀💪
              </p>
            </div>

            <div className="border-t border-stone-100 px-6 py-4">
              <Button
                size="lg"
                onClick={handleClose}
                className="w-full gap-2 text-base shadow-md shadow-amber-200/50"
              >
                <Rocket className="h-4 w-4" />
                ¡Ver el ranking!
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
