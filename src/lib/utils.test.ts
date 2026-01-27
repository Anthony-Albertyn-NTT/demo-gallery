import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("utils", () => {
  describe("cn", () => {
    it("should merge class names", () => {
      const result = cn("class1", "class2");
      expect(result).toContain("class1");
      expect(result).toContain("class2");
    });

    it("should handle conditional classes", () => {
      const result = cn("base", true && "conditional", false && "excluded");
      expect(result).toContain("base");
      expect(result).toContain("conditional");
      expect(result).not.toContain("excluded");
    });

    it("should merge tailwind classes correctly", () => {
      const result = cn("p-4", "p-8");
      // Should keep only the last padding value due to tailwind-merge
      expect(result).toBe("p-8");
    });

    it("should handle undefined and null values", () => {
      const result = cn("base", undefined, null, "end");
      expect(result).toContain("base");
      expect(result).toContain("end");
    });

    it("should handle empty strings", () => {
      const result = cn("", "class1", "");
      expect(result).toBe("class1");
    });

    it("should handle arrays", () => {
      const result = cn(["class1", "class2"], "class3");
      expect(result).toContain("class1");
      expect(result).toContain("class2");
      expect(result).toContain("class3");
    });
  });
});
