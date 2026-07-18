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

    return NextResponse.json(
      { error: "No se pudieron obtener los datos de la liga." },
      { status: 500 },
    );
  }
}
