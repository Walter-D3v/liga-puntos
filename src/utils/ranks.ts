import type { RankedAlumno } from "@/types/alumno";
import { formatNumber } from "@/utils/stats";

export interface RankTier {
  label: string;
  emoji: string;
}

export function getRankTier(puntos: number, rank: number): RankTier {
  if (rank === 1) return { label: "Campeón del curso", emoji: "🏆" };
  if (rank === 2) return { label: "Subcampeón", emoji: "🥈" };
  if (rank === 3) return { label: "Tercer lugar", emoji: "🥉" };
  if (puntos >= 12) return { label: "Estudiante estrella", emoji: "⭐" };
  if (puntos >= 10) return { label: "En ascenso", emoji: "🚀" };
  if (puntos >= 8) return { label: "Competidor", emoji: "💪" };
  return { label: "En camino", emoji: "🌱" };
}

export function getShortName(fullName: string): string {
  const parts = fullName.split(",").map((p) => p.trim());
  if (parts.length >= 2) {
    return parts[1].split(" ")[0];
  }
  return fullName.split(" ")[0];
}

export function getDisplayName(fullName: string): string {
  const parts = fullName.split(",").map((p) => p.trim());
  if (parts.length >= 2) {
    return `${parts[1]} ${parts[0]}`;
  }
  return fullName;
}

export function formatPoints(puntos: number): string {
  return formatNumber(puntos);
}

export function splitPodiumAndRest(students: RankedAlumno[]) {
  const ranked = students;
  const podium = ranked.filter((s) => s.rank <= 3);
  return { podium, rest: ranked };
}
