"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RankedAlumno } from "@/types/alumno";
import { ChartTooltip } from "@/components/charts/chart-tooltip";

interface TopStudentsBarChartProps {
  students: RankedAlumno[];
}

export function TopStudentsBarChart({ students }: TopStudentsBarChartProps) {
  const barData = students.map((s) => ({
    name: s.alumno.split(" ")[0],
    fullName: s.alumno,
    puntos: s.puntos,
  }));

  return (
    <Card className="xl:col-span-2">
      <CardHeader>
        <CardTitle>Top 10 — Puntos por estudiante</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              layout="vertical"
              margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="name"
                width={72}
                tick={{ fontSize: 12 }}
              />
              <Tooltip content={<ChartTooltip />} />
              <Bar
                dataKey="puntos"
                radius={[0, 8, 8, 0]}
                fill="url(#barGradient)"
              />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
