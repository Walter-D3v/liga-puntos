export interface Alumno {
  alumno: string;
  seccion: string;
  puntos: number;
}

export type SeccionFilter = "all" | "A" | "B";

export interface DashboardStats {
  totalStudents: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
  totalPoints: number;
}

export interface SectionDistribution {
  seccion: string;
  count: number;
  fill: string;
}

export interface ScoreDistributionBucket {
  range: string;
  count: number;
}

export interface RankedAlumno extends Alumno {
  rank: number;
}
