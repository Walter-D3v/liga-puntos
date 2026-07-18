"use client";

import useSWR from "swr";
import { getAlumnos } from "@/services/alumnos";
import type { Alumno } from "@/types/alumno";

const REFRESH_INTERVAL = 10_000;

export function useAlumnos() {
  return useSWR<Alumno[], Error>("alumnos", getAlumnos, {
    refreshInterval: REFRESH_INTERVAL,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    dedupingInterval: 2_000,
  });
}
