import { describe, expect, it } from "vitest";

import { cn, TYPE_SCALE } from "@/lib/cn";

describe("cn", () => {
  it("keeps every type-scale token next to a text colour", () => {
    for (const token of TYPE_SCALE) {
      expect(cn(`text-${token}`, "text-muted-foreground")).toBe(
        `text-${token} text-muted-foreground`,
      );
    }
  });

  it("lets a later type token override an earlier one", () => {
    expect(cn("text-body", "text-caption")).toBe("text-caption");
  });
});
