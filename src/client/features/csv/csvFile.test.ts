import { describe, expect, it } from "vitest";
import { parseCsv } from "./csvFile";

describe("parseCsv", () => {
  it("reads what spreadsheets export: a BOM, CRLF, quoted commas and line breaks", () => {
    const text =
      '﻿Name,Domain,Notes\r\n"Acme, Inc.",acme.com,"Two\r\nlines"\r\nGlobex,globex.com,\r\n\r\n';
    expect(parseCsv(text)).toEqual({
      headers: ["Name", "Domain", "Notes"],
      rows: [
        ["Acme, Inc.", "acme.com", "Two\r\nlines"],
        ["Globex", "globex.com", ""],
      ],
    });
  });

  it("takes a file with only its header row", () => {
    expect(parseCsv("Name,Email\n")).toEqual({
      headers: ["Name", "Email"],
      rows: [],
    });
  });
});

describe("CSV quote errors", () => {
  it.each([
    'Name,Email\n"Broken,broken@example.test\nValid,valid@example.test',
    'Name,Email\n"Broken"x,broken@example.test\nValid,valid@example.test',
  ])("rejects malformed quotes instead of mapping partial rows", (text) => {
    expect(parseCsv(text)).toEqual({
      error: "Fix the malformed quotation marks in the CSV and try again.",
    });
  });

  it("still accepts a one-column CSV with escaped quotes", () => {
    expect(parseCsv('Name\n"Jane ""JJ"", Example"\n')).toEqual({
      headers: ["Name"],
      rows: [['Jane "JJ", Example']],
    });
  });
});
