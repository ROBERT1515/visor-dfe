import { describe, expect, it } from "vitest";

import {
  getCurrentUserSafe,
  insforge,
  isInsForgeConfigured,
} from "../client";

describe("InsForge client", () => {
  it("does not create a client when public configuration is missing", async () => {
    expect(isInsForgeConfigured).toBe(false);
    expect(insforge).toBeNull();
    await expect(getCurrentUserSafe()).resolves.toBeNull();
  });
});
