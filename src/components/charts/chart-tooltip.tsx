"use client";

interface TooltipPayload {
  value: number;
  name?: string;
  payload?: { fullName?: string; seccion?: string };
}

export function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  const entry = payload[0];
  const title = entry.payload?.fullName ?? entry.name ?? label;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0f0f14]/95 px-3 py-2 text-sm shadow-xl backdrop-blur-md">
      <p className="font-medium text-foreground">{title}</p>
      <p className="text-muted-foreground">{entry.value}</p>
    </div>
  );
}
