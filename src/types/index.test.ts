import { describe, it, expect } from "vitest";
import { mediumLabels } from "./index";

describe("Types", () => {
  describe("mediumLabels", () => {
    it("should have all medium types defined", () => {
      expect(mediumLabels).toHaveProperty("oil");
      expect(mediumLabels).toHaveProperty("watercolor");
      expect(mediumLabels).toHaveProperty("acrylic");
      expect(mediumLabels).toHaveProperty("mixed-media");
    });

    it("should have correct labels", () => {
      expect(mediumLabels.oil).toBe("Oil on Canvas");
      expect(mediumLabels.watercolor).toBe("Watercolor");
      expect(mediumLabels.acrylic).toBe("Acrylic");
      expect(mediumLabels["mixed-media"]).toBe("Mixed Media");
    });

    it("should have string values", () => {
      Object.values(mediumLabels).forEach((label) => {
        expect(typeof label).toBe("string");
        expect(label.length).toBeGreaterThan(0);
      });
    });
  });
});
