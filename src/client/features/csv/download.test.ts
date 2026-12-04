import { afterEach, expect, it, vi } from "vitest";
import { downloadCsv } from "./download";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it.each(["", "\uFEFF"])(
  "writes one UTF-8 marker before the original CSV text for prefix %j",
  async (prefix) => {
    const click = vi.fn();
    const link = { click, remove: vi.fn() };
    const createObjectURL = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:fixture");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    vi.stubGlobal("document", {
      createElement: () => link,
      body: { appendChild: vi.fn() },
    });

    const csv = "Name\r\nJosé\r\n";
    downloadCsv("contacts.csv", prefix + csv);

    const file = createObjectURL.mock.calls[0]?.[0];
    if (!(file instanceof Blob))
      throw new TypeError("Expected the CSV download to be a Blob");
    const bytes = new Uint8Array(await file.arrayBuffer());
    expect([...bytes.subarray(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
    expect(new TextDecoder().decode(bytes.subarray(3))).toBe(csv);
    expect(click).toHaveBeenCalledOnce();
  },
);
