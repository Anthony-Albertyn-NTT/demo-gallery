import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useIsMobile } from "./use-mobile";

describe("useIsMobile", () => {
  it("should return a boolean value", () => {
    const { result } = renderHook(() => useIsMobile());
    expect(typeof result.current).toBe("boolean");
  });

  it("should not throw error when rendered", () => {
    expect(() => {
      renderHook(() => useIsMobile());
    }).not.toThrow();
  });
});
