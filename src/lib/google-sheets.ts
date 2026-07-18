import path from "path";
import { google } from "googleapis";
import type { Alumno } from "@/types/alumno";

const SPREADSHEET_ID =
  process.env.GOOGLE_SPREADSHEET_ID ??
  "1XcztHzz6ChsBIcq9Y5hC7zbbg1DB3EI-eW2hC_-hQkE";

const SHEET_RANGE =
  process.env.GOOGLE_SHEET_RANGE ?? "'Liga de puntos'!A10:C1000";

function resolveCredentialsPath(): string {
  const configured = process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (!configured) {
    return path.join(process.cwd(), "ligapuntos-1a04030ca2d9.json");
  }

  return path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
}

function createSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    keyFile: resolveCredentialsPath(),
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  return google.sheets({ version: "v4", auth });
}

function parseRow(row: string[]): Alumno | null {
  const [alumno, seccion, puntosRaw] = row;

  if (!alumno?.trim() || !seccion?.trim()) {
    return null;
  }

  const puntos = Number(puntosRaw);

  if (Number.isNaN(puntos)) {
    return null;
  }

  return {
    alumno: alumno.trim(),
    seccion: seccion.trim().toUpperCase(),
    puntos,
  };
}

export async function fetchAlumnosFromSheet(): Promise<Alumno[]> {
  const sheets = createSheetsClient();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: SHEET_RANGE,
  });

  const rows = response.data.values;

  if (!rows || rows.length === 0) {
    return [];
  }

  const [, ...dataRows] = rows;

  return dataRows
    .map((row) => parseRow(row))
    .filter((alumno): alumno is Alumno => alumno !== null)
    .sort((a, b) => b.puntos - a.puntos);
}
