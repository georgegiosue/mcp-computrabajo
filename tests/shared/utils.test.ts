import { describe, expect, it } from "bun:test";
import { buildSearchUrl } from "../../src/shared/utils";

describe("buildSearchUrl", () => {
  it("builds the slug, location and page", () => {
    expect(buildSearchUrl("pe", "Analista Programador", "Lima", 2)).toBe(
      "https://pe.computrabajo.com/trabajo-de-analista-programador-en-lima?p=2",
    );
  });

  it("keeps the location when the keyword has a reserved character", () => {
    expect(buildSearchUrl("pe", "C#", "Lima")).toBe(
      "https://pe.computrabajo.com/trabajo-de-c%23-en-lima",
    );
  });

  it("does not let the location change the path or query", () => {
    const url = new URL(buildSearchUrl("pe", "java", "lima/../x?p=9"));

    expect(url.pathname).toBe("/trabajo-de-java-en-lima%2F..%2Fx%3Fp%3D9");
    expect(url.search).toBe("");
  });
});
