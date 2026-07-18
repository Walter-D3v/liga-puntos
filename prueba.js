import { google } from "googleapis";

const auth = new google.auth.GoogleAuth({
  keyFile: "./ligapuntos-1a04030ca2d9.json",
  scopes: [
    "https://www.googleapis.com/auth/spreadsheets.readonly",
  ],
});

const sheets = google.sheets({
  version: "v4",
  auth,
});


async function obtenerDatos() {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: "1XcztHzz6ChsBIcq9Y5hC7zbbg1DB3EI-eW2hC_-hQkE",
    range: "'Liga de puntos'!A10:C1000",


  });
  const rows = res.data.values;

const headers = rows.shift();

const alumnos = rows.map(row => ({
    alumno: row[0],
    seccion: row[1],
    puntos: Number(row[2])
}));

console.log(alumnos);
}


obtenerDatos();