import { NextResponse } from "next/server";
import { fetchAlumnosFromSheet } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function getApiErrorMessage(error: unknown): string {
  const message =
    error instanceof Error ? error.message : "Error desconocido";

  const googleError = error as {
    response?: {
      status?: number;
      data?: { error?: { message?: string } };
    };
  };

  const status = googleError.response?.status;
  const googleMessage = googleError.response?.data?.error?.message;

  if (status === 403) {
    return "La service account no tiene acceso al spreadsheet. Compártelo con service-account@ligapuntos.iam.gserviceaccount.com como Lector.";
  }

  if (status === 404) {
    return "No se encontró el spreadsheet o la hoja configurada en GOOGLE_SHEET_RANGE.";
  }

  if (
    message.includes("ENOENT") ||
    message.includes("Faltan credenciales") ||
    message.includes("GOOGLE_SERVICE_ACCOUNT_JSON") ||
    message.includes("GOOGLE_APPLICATION_CREDENTIALS") ||
    message.includes("no contiene un JSON válido")
  ) {
    return "Faltan credenciales de Google Sheets en el servidor.";
  }

  if (
    message.includes("invalid_grant") ||
    message.includes("Invalid JWT") ||
    message.includes("DECODER routines")
  ) {
    return "Las credenciales de Google Sheets no son válidas. Vuelve a pegar el JSON completo en Vercel.";
  }

  if (googleMessage) {
    return googleMessage;
  }

  return "No se pudieron obtener los datos de la liga.";
}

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
      { error: getApiErrorMessage(error) },
      { status: 500 },
    );
  }
}
