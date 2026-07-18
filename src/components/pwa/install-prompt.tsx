"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "pwa-install-dismissed-session";

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator &&
      (navigator as Navigator & { standalone?: boolean }).standalone === true)
  );
}

function isIos(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showIosHint, setShowIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [welcomeClosed, setWelcomeClosed] = useState(false);

  useEffect(() => {
    if (isStandalone()) {
      setIsInstalled(true);
      return;
    }

    if (sessionStorage.getItem(DISMISS_KEY) === "1") {
      setDismissed(true);
    }

    const onInstallable = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const onInstalled = () => {
      setIsInstalled(true);
      setVisible(false);
      setDeferredPrompt(null);
    };

    const onWelcomeClosed = () => setWelcomeClosed(true);

    window.addEventListener("beforeinstallprompt", onInstallable);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener("welcome-modal-closed", onWelcomeClosed);

    const fallbackTimer = setTimeout(() => setWelcomeClosed(true), 8000);

    return () => {
      window.removeEventListener("beforeinstallprompt", onInstallable);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener("welcome-modal-closed", onWelcomeClosed);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (isInstalled || dismissed || !welcomeClosed) return;

    const timer = setTimeout(() => {
      if (isIos()) {
        setShowIosHint(true);
      }
      setVisible(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [isInstalled, dismissed, welcomeClosed]);

  const handleInstall = useCallback(async () => {
    if (!deferredPrompt) return;

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      setIsInstalled(true);
    }

    setVisible(false);
    setDeferredPrompt(null);
  }, [deferredPrompt]);

  const handleDismiss = useCallback(() => {
    setVisible(false);
    setDismissed(true);
    sessionStorage.setItem(DISMISS_KEY, "1");
  }, []);

  if (isInstalled) return null;

  const showBanner = visible && !dismissed;

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="fixed inset-x-4 bottom-4 z-[10001] mx-auto max-w-lg sm:inset-x-auto sm:left-1/2 sm:w-full sm:max-w-md sm:-translate-x-1/2"
          style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
        >
          <div className="glass-card flex items-start gap-3 rounded-2xl p-4 shadow-xl ring-1 ring-amber-200/40">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-yellow-400 shadow-sm">
              <Download className="h-5 w-5 text-stone-900" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-bold text-stone-900">Instalar Liga de Puntos</p>
              {showIosHint && !deferredPrompt ? (
                <p className="mt-1 text-xs leading-relaxed text-stone-500">
                  Toca{" "}
                  <Share className="inline h-3.5 w-3.5 align-text-bottom" />{" "}
                  Compartir y luego &quot;Agregar a pantalla de inicio&quot;.
                </p>
              ) : deferredPrompt ? (
                <p className="mt-1 text-xs text-stone-500">
                  Accede rápido desde tu pantalla de inicio, como una app nativa.
                </p>
              ) : (
                <p className="mt-1 text-xs text-stone-500">
                  Usa el icono de instalar en la barra de direcciones o el menú
                  del navegador.
                </p>
              )}

              <div className="mt-3 flex gap-2">
                {deferredPrompt ? (
                  <Button size="sm" onClick={handleInstall} className="h-9">
                    Instalar
                  </Button>
                ) : showIosHint ? (
                  <Button size="sm" onClick={handleDismiss} className="h-9">
                    Entendido
                  </Button>
                ) : null}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleDismiss}
                  className="h-9 text-stone-500"
                >
                  Ahora no
                </Button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              className="shrink-0 rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
