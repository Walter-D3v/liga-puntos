"use client";

import { motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-20 text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-2xl" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/10 ring-1 ring-white/10">
              <Inbox className="h-10 w-10 text-indigo-300" />
            </div>
          </div>
          <h3 className="text-xl font-semibold">No data available</h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            No hay estudiantes registrados en la liga por el momento. Los datos
            aparecerán automáticamente cuando estén disponibles.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
