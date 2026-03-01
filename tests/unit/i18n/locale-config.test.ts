import { describe, expect, it } from "vitest";
import { defaultLocale, locales } from "@/src/i18n/config";

describe("locale config", () => {
  it("supports the expected locales", () => {
    expect(locales).toEqual(["zh-CN", "en-US"]);
    expect(defaultLocale).toBe("zh-CN");
  });
});

