import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("combines nested classes and skips disabled options", () => {
    expect(cn("flex", ["gap-2", null], { hidden: false, "items-center": true })).toBe(
      "flex gap-2 items-center",
    );
  });

  it("lets a caller override a default Tailwind utility", () => {
    expect(cn("p-2 text-sm", "p-6")).toBe("text-sm p-6");
  });

  it("resolves responsive overrides independently of base styles", () => {
    expect(cn("p-2 md:p-4", "md:p-8")).toBe("p-2 md:p-8");
  });
});
