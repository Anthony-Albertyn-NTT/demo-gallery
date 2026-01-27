import { describe, it, expect } from "vitest";
import { artists, paintings } from "./mockData";
import { Artist, Painting } from "@/types";

describe("mockData", () => {
  describe("artists", () => {
    it("should have correct structure", () => {
      expect(artists).toBeInstanceOf(Array);
      expect(artists.length).toBeGreaterThan(0);
    });

    it("should have valid artist objects", () => {
      artists.forEach((artist: Artist) => {
        expect(artist).toHaveProperty("id");
        expect(artist).toHaveProperty("name");
        expect(artist).toHaveProperty("bio");
        expect(typeof artist.id).toBe("string");
        expect(typeof artist.name).toBe("string");
        expect(typeof artist.bio).toBe("string");
      });
    });

    it("should have unique artist IDs", () => {
      const ids = artists.map((a) => a.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe("paintings", () => {
    it("should have correct structure", () => {
      expect(paintings).toBeInstanceOf(Array);
      expect(paintings.length).toBeGreaterThan(0);
    });

    it("should have valid painting objects", () => {
      paintings.forEach((painting: Painting) => {
        expect(painting).toHaveProperty("id");
        expect(painting).toHaveProperty("title");
        expect(painting).toHaveProperty("artistId");
        expect(painting).toHaveProperty("artistName");
        expect(painting).toHaveProperty("price");
        expect(painting).toHaveProperty("imageUrl");
        expect(painting).toHaveProperty("description");
        expect(painting).toHaveProperty("medium");
        expect(painting).toHaveProperty("width");
        expect(painting).toHaveProperty("height");
        expect(painting).toHaveProperty("year");
        expect(painting).toHaveProperty("available");
      });
    });

    it("should have unique painting IDs", () => {
      const ids = paintings.map((p) => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it("should have valid prices", () => {
      paintings.forEach((painting) => {
        expect(painting.price).toBeGreaterThan(0);
        expect(typeof painting.price).toBe("number");
      });
    });

    it("should have valid dimensions", () => {
      paintings.forEach((painting) => {
        expect(painting.width).toBeGreaterThan(0);
        expect(painting.height).toBeGreaterThan(0);
      });
    });

    it("should have valid medium values", () => {
      const validMediums = ["oil", "watercolor", "acrylic", "mixed-media"];
      paintings.forEach((painting) => {
        expect(validMediums).toContain(painting.medium);
      });
    });

    it("should reference existing artists", () => {
      const artistIds = new Set(artists.map((a) => a.id));
      paintings.forEach((painting) => {
        expect(artistIds.has(painting.artistId)).toBe(true);
      });
    });

    it("should have artist names matching artist IDs", () => {
      const artistMap = new Map(artists.map((a) => [a.id, a.name]));
      paintings.forEach((painting) => {
        expect(artistMap.get(painting.artistId)).toBe(painting.artistName);
      });
    });
  });
});
