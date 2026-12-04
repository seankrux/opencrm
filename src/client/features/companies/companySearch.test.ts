import { describe, expect, it } from "vitest";
import {
  companyListInput,
  companyListSearchSchema,
} from "@/client/features/companies/companySearch";

describe("company list sorting", () => {
  it("uses the active default when the URL carries an archive sort", () => {
    const search = companyListSearchSchema.parse({
      archived: false,
      sort: "archivedAt",
      dir: "asc",
    });

    expect(companyListInput(search)).toMatchObject({
      sort: "createdAt",
      dir: "desc",
    });
  });

  it("keeps the archive sort in the archived list", () => {
    const search = companyListSearchSchema.parse({
      archived: true,
      sort: "archivedAt",
      dir: "asc",
    });

    expect(companyListInput(search)).toMatchObject({
      sort: "archivedAt",
      dir: "asc",
    });
  });

  it("keeps an explicit direction on the implicit default sort", () => {
    const search = companyListSearchSchema.parse({ dir: "asc" });

    expect(companyListInput(search)).toMatchObject({
      sort: "createdAt",
      dir: "asc",
    });
  });
});
