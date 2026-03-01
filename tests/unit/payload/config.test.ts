import { describe, expect, it } from "vitest";
import config from "../../../payload.config";

describe("payload config", () => {
  it("registers required collections", async () => {
    const payloadConfig = await config;
    const slugs = payloadConfig.collections.map((collection) => collection.slug);

    expect(slugs).toContain("users");
    expect(slugs).toContain("posts");
    expect(slugs).toContain("projects");
    expect(slugs).toContain("experiences");
    expect(slugs).toContain("contacts");
  });
});

