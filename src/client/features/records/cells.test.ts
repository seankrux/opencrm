import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EntityLogo, PersonAvatar } from "@/client/features/records/cells";

describe("record initials", () => {
  it("keeps supplementary letters in name fallbacks", () => {
    expect(
      renderToStaticMarkup(
        createElement(EntityLogo, { src: null, name: "𠮷田" }),
      ),
    ).toContain(">𠮷田</span>");
    expect(
      renderToStaticMarkup(
        createElement(PersonAvatar, { src: null, name: "𠮷田 太郎" }),
      ),
    ).toContain(">𠮷太</span>");
  });

  it("keeps the existing initial rules and unnamed fallback", () => {
    expect(
      renderToStaticMarkup(
        createElement(PersonAvatar, { src: null, name: "Ana Zed" }),
      ),
    ).toContain(">AZ</span>");
    expect(
      renderToStaticMarkup(
        createElement(EntityLogo, { src: null, name: "  " }),
      ),
    ).toContain(">?</span>");
  });
});
