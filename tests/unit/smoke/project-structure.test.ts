import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("project scaffold", () => {
  it("contains app router root files", () => {
    expect(existsSync("app/layout.tsx")).toBe(true);
    expect(existsSync("app/page.tsx")).toBe(true);
  });
});

