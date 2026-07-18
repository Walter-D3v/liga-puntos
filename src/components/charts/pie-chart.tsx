"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SectionDistribution } from "@/types/alumno";
import { ChartTooltip } from "@/components/charts/chart-tooltip";

interface SectionPieChartProps {
  data: SectionDistribution[];
}

export function SectionPieChart({ data }: SectionPieChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Estudiantes por sección</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="seccion"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                animationBegin={200}
                animationDuration={800}
              >
                {data.map((entry) => (
                  <Cell key={entry.seccion} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {data.map((entry) => (
            <div key={entry.seccion} className="flex items-center gap-2 text-sm">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: entry.fill }}
              />
              <span className="text-muted-foreground">
                {entry.seccion} ({entry.count})
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
