import type {
  Alumno,
  DashboardStats,
  RankedAlumno,
  ScoreDistributionBucket,
  SectionDistribution,
  SeccionFilter,
} from "@/types/alumno";

const SECTION_COLORS: Record<string, string> = {
  A: "#6366f1",
  B: "#22d3ee",
  C: "#a78bfa",
  D: "#34d399",
};

export function filterBySection(
  alumnos: Alumno[],
  section: SeccionFilter,
): Alumno[] {
  if (section === "all") {
    return alumnos;
  }

  return alumnos.filter((alumno) => alumno.seccion === section);
}

export function filterBySearch(alumnos: Alumno[], query: string): Alumno[] {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return alumnos;
  }

  return alumnos.filter((alumno) =>
    alumno.alumno.toLowerCase().includes(normalized),
  );
}

export function computeStats(alumnos: Alumno[]): DashboardStats {
  if (alumnos.length === 0) {
    return {
      totalStudents: 0,
      averageScore: 0,
      highestScore: 0,
      lowestScore: 0,
      totalPoints: 0,
    };
  }

  const scores = alumnos.map((alumno) => alumno.puntos);
  const totalPoints = scores.reduce((sum, score) => sum + score, 0);

  return {
    totalStudents: alumnos.length,
    averageScore: Math.round((totalPoints / alumnos.length) * 10) / 10,
    highestScore: Math.max(...scores),
    lowestScore: Math.min(...scores),
    totalPoints,
  };
}

export function rankAlumnos(alumnos: Alumno[]): RankedAlumno[] {
  return [...alumnos]
    .sort((a, b) => b.puntos - a.puntos)
    .map((alumno, index) => ({
      ...alumno,
      rank: index + 1,
    }));
}

export function getTopStudents(alumnos: Alumno[], limit = 10): RankedAlumno[] {
  return rankAlumnos(alumnos).slice(0, limit);
}

export function getSectionDistribution(
  alumnos: Alumno[],
): SectionDistribution[] {
  const counts = alumnos.reduce<Record<string, number>>((acc, alumno) => {
    acc[alumno.seccion] = (acc[alumno.seccion] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts).map(([seccion, count]) => ({
    seccion: `Sección ${seccion}`,
    count,
    fill: SECTION_COLORS[seccion] ?? "#94a3b8",
  }));
}

export function getScoreDistribution(
  alumnos: Alumno[],
): ScoreDistributionBucket[] {
  if (alumnos.length === 0) {
    return [];
  }

  const maxScore = Math.max(...alumnos.map((a) => a.puntos));
  const bucketSize = Math.max(1, Math.ceil(maxScore / 5));

  const buckets: ScoreDistributionBucket[] = Array.from({ length: 5 }, (_, i) => {
    const min = i * bucketSize;
    const max = (i + 1) * bucketSize - 1;
    return {
      range: i === 4 ? `${min}+` : `${min}-${max}`,
      count: 0,
    };
  });

  alumnos.forEach((alumno) => {
    const index = Math.min(
      Math.floor(alumno.puntos / bucketSize),
      buckets.length - 1,
    );
    buckets[index].count += 1;
  });

  return buckets;
}

export function getInitials(name: string): string {
  const parts = name.split(",").map((p) => p.trim());
  const givenName = parts.length >= 2 ? parts[1] : name;

  return givenName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function getAvatarColor(name: string): string {
  const palette = [
    "from-violet-500 to-purple-600",
    "from-sky-500 to-blue-600",
    "from-emerald-500 to-teal-600",
    "from-amber-500 to-orange-500",
    "from-rose-500 to-pink-500",
    "from-fuchsia-500 to-purple-500",
  ];

  const hash = name
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return palette[hash % palette.length];
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("es-MX").format(value);
}
