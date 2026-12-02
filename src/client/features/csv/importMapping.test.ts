import { describe, expect, it } from "vitest";
import { autoMap, importTargets } from "./importMapping";

describe("autoMap", () => {
  it("distinguishes custom labels containing Unicode from built-in aliases", () => {
    const targets = importTargets("COMPANY", [
      { key: "email", label: "Email 会社" },
    ]);
    const headers = ["Email 会社", "Company Email", "Company Name"];

    expect(autoMap(headers, targets)).toEqual(["field:email", "email", "name"]);
  });

  it("keeps distinct labels apart and matches canonically equivalent text", () => {
    const targets = importTargets("COMPANY", [
      { key: "f_1", label: "地域 1" },
      { key: "caf", label: "Café" },
    ]);

    expect(autoMap(["営業 1", "地域 1", "CAFE\u0301"], targets)).toEqual([
      null,
      "field:f_1",
      "field:caf",
    ]);
  });
});
