import { describe, expect, it } from "vitest";

import {
  formatHours,
  formatNameWithCredentials,
  formatTime,
  getInitials,
  splitHighlight,
} from "@/lib/format";

describe("format helpers", () => {
  it("formats 24h times as 9:00 AM / 4:00 PM", () => {
    expect(formatTime("08:00")).toBe("8:00 AM");
    expect(formatTime("18:30")).toBe("6:30 PM");
    expect(formatTime("12:00")).toBe("12:00 PM");
    expect(formatTime("00:15")).toBe("12:15 AM");
  });

  it("formats closed days with the provided label", () => {
    expect(formatHours({ label: "Sunday", days: ["Sunday"] }, "Closed")).toBe("Closed");
  });

  it("adds credentials only when present", () => {
    expect(formatNameWithCredentials({ name: "Dr. Basma Salman", credentials: "MD, CCFP" })).toBe(
      "Dr. Basma Salman, MD, CCFP",
    );
    expect(formatNameWithCredentials({ name: "Bryttani Kendall", credentials: "" })).toBe(
      "Bryttani Kendall",
    );
  });

  it("builds initials without the Dr. prefix", () => {
    expect(getInitials("Dr. Priya Sharma")).toBe("PS");
    expect(getInitials("Sarah T.")).toBe("ST");
  });

  it("splits text around a highlight", () => {
    expect(splitHighlight("closer to home", "closer")).toEqual(["", "closer", " to home"]);
    expect(splitHighlight("no match", "zzz")).toEqual(["no match", "", ""]);
  });
});
