import { NextResponse } from "next/server";
import { fetchAlumnosFromSheet } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const alumnos = await fetchAlumnosFromSheet();

    return NextResponse.json(alumnos, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("[GET /api/alumnos]", error);

    const message =
      error instanceof Error ? error.message : "Error desconocido";
    const isCredentialsMissing =
      message.includes("ENOENT") ||
      message.includes("GOOGLE_SERVICE_ACCOUNT_JSON");

    return NextResponse.json(
      {
        error: isCredentialsMissing
          ? "Faltan credenciales de Google Sheets en el servidor."
          : "No se pudieron obtener los datos de la liga.",
      },
      { status: 500 },
    );
  }
}
