import type { Alumno } from "@/types/alumno";

const API_BASE =
  typeof window !== "undefined"
    ? ""
    : process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export async function getAlumnos(): Promise<Alumno[]> {
  const response = await fetch(`${API_BASE}/api/alumnos`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    let message = `No se pudieron cargar los datos (${response.status})`;

    try {
      const parsed = JSON.parse(errorBody) as { error?: string };
      if (parsed.error) {
        message = parsed.error;
      }
    } catch {
      if (errorBody) {
        message = errorBody;
      }
    }

    throw new Error(message);
  }

  const data = (await response.json()) as Alumno[];

  if (!Array.isArray(data)) {
    throw new Error("Formato de datos inválido");
  }

  return data;
}
