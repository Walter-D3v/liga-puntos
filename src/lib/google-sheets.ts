import path from "path";
import { google } from "googleapis";
import type { Alumno } from "@/types/alumno";

const SPREADSHEET_ID =
  process.env.GOOGLE_SPREADSHEET_ID ??
  "1XcztHzz6ChsBIcq9Y5hC7zbbg1DB3EI-eW2hC_-hQkE";

function normalizeSheetRange(range: string): string {
  let value = range.trim();

  if (value.startsWith('"') && value.endsWith('"')) {
    value = value.slice(1, -1).trim();
  }

  return value;
}

const SHEET_RANGE = normalizeSheetRange(
  process.env.GOOGLE_SHEET_RANGE ?? "'Liga de puntos'!A10:C1000",
);

function resolveCredentialsPath(): string {
  const configured = process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (!configured) {
    return path.join(process.cwd(), "ligapuntos-1a04030ca2d9.json");
  }

  return path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
}

function parseJsonCredentials(raw: string, source: string) {
  let value = raw.trim();

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    try {
      value = JSON.parse(value) as string;
    } catch {
      // Keep original value if it was not a JSON-encoded string.
    }
  }

  try {
    const credentials = JSON.parse(value) as Record<string, string>;

    if (!credentials.client_email || !credentials.private_key) {
      throw new Error("missing fields");
    }

    credentials.private_key = credentials.private_key.replace(/\\n/g, "\n");

    return credentials;
  } catch {
    throw new Error(`${source} no contiene un JSON válido de service account.`);
  }
}

function getServiceAccountCredentials() {
  const jsonEnv = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (jsonEnv) {
    return parseJsonCredentials(jsonEnv, "GOOGLE_SERVICE_ACCOUNT_JSON");
  }

  const appCredentials = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();
  if (appCredentials?.startsWith("{")) {
    return parseJsonCredentials(
      appCredentials,
      "GOOGLE_APPLICATION_CREDENTIALS",
    );
  }

  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();

  if (clientEmail && privateKey) {
    return {
      client_email: clientEmail,
      private_key: privateKey,
    };
  }

  return null;
}

function createSheetsClient() {
  const credentials = getServiceAccountCredentials();

  if (credentials) {
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    return google.sheets({ version: "v4", auth });
  }

  const configuredPath = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();
  if (configuredPath && !configuredPath.startsWith("{") && process.env.VERCEL) {
    throw new Error(
      "GOOGLE_APPLICATION_CREDENTIALS apunta a un archivo, pero en Vercel debes pegar el JSON completo de la service account.",
    );
  }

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
