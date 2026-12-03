import Papa from "papaparse";
import { IMPORT_MAX_ROWS } from "@/shared/imports";

// Reading a CSV a person picked, in the browser: spreadsheets export with a
// byte order mark, Windows line endings, quoted commas and line breaks
// inside cells, and trailing blank lines, and any of them can come in.

export type ParsedCsv = {
  /** The header row, each trimmed; a blank one is named by its position. */
  headers: string[];
  /** The rows under it, each as long as the header row. */
  rows: string[][];
};

/** The file's header and rows, or an error when quotes prevent reliable parsing. */
export function parseCsv(text: string): ParsedCsv | { error: string } {
  const parsed = Papa.parse<string[]>(text.replace(/^﻿/, ""), {
    skipEmptyLines: "greedy",
  });
  if (parsed.errors.some((error) => error.type === "Quotes")) {
    return {
      error: "Fix the malformed quotation marks in the CSV and try again.",
    };
  }
  const [header = [], ...rows] = parsed.data;
  const headers = header.map(
    (name, index) => name.trim() || `Column ${index + 1}`,
  );
  return {
    headers,
    rows: rows.map((row) =>
      headers.map((_, index) => (row[index] ?? "").trim()),
    ),
  };
}

/** A picked import file can proceed to column mapping once its rows are valid. */
export function parseImportCsv(text: string): ParsedCsv | { error: string } {
  const csv = parseCsv(text);
  if ("error" in csv) return csv;
  if (csv.rows.length === 0) {
    return { error: "No rows under the header row." };
  }
  if (csv.rows.length > IMPORT_MAX_ROWS) {
    return {
      error: `That file has ${csv.rows.length.toLocaleString()} rows. Import at most ${IMPORT_MAX_ROWS.toLocaleString()} at a time.`,
    };
  }
  return csv;
}
