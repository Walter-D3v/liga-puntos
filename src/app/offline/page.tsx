import { WifiOff } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OfflinePage() {
  return (
    <main className="leaderboard-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass-card max-w-md rounded-3xl p-10 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 mx-auto">
          <WifiOff className="h-7 w-7 text-stone-500" />
        </div>
        <h1 className="text-xl font-semibold text-stone-900">Sin conexión</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          No hay conexión a internet. Revisa tu red e intenta de nuevo.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Volver al inicio</Link>
        </Button>
      </div>
    </main>
  );
}
