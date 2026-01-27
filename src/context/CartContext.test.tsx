import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { CartProvider, useCart } from "./CartContext";
import { Painting } from "@/types";
import { toast } from "sonner";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    info: vi.fn(),
  },
}));

const mockPainting: Painting = {
  id: "1",
  title: "Test Painting",
  artistId: "1",
  artistName: "Test Artist",
  price: 1000,
  imageUrl: "https://example.com/image.jpg",
  description: "A test painting",
  medium: "oil",
  width: 50,
  height: 60,
  year: 2024,
  available: true,
};

const mockPainting2: Painting = {
  ...mockPainting,
  id: "2",
  title: "Test Painting 2",
  price: 2000,
};

describe("CartContext", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should initialize with empty cart", () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.itemCount).toBe(0);
    expect(result.current.totalAmount).toBe(0);
  });

  it("should add painting to cart", () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart(mockPainting);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].painting).toEqual(mockPainting);
    expect(result.current.itemCount).toBe(1);
    expect(result.current.totalAmount).toBe(1000);
    expect(toast.success).toHaveBeenCalledWith(
      '"Test Painting" added to basket',
    );
  });

  it("should not add duplicate painting to cart", () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart(mockPainting);
    });

    act(() => {
      result.current.addToCart(mockPainting);
    });

    expect(result.current.items).toHaveLength(1);
    expect(toast.info).toHaveBeenCalledWith(
      "This painting is already in your basket",
    );
  });

  it("should calculate total amount correctly with multiple items", () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart(mockPainting);
      result.current.addToCart(mockPainting2);
    });

    expect(result.current.itemCount).toBe(2);
    expect(result.current.totalAmount).toBe(3000);
  });

  it("should remove painting from cart", () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart(mockPainting);
      result.current.addToCart(mockPainting2);
    });

    act(() => {
      result.current.removeFromCart("1");
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].painting.id).toBe("2");
    expect(result.current.totalAmount).toBe(2000);
    expect(toast.success).toHaveBeenCalledWith(
      '"Test Painting" removed from basket',
    );
  });

  it("should check if painting is in cart", () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart(mockPainting);
    });

    expect(result.current.isInCart("1")).toBe(true);
    expect(result.current.isInCart("2")).toBe(false);
  });

  it("should clear cart", () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart(mockPainting);
      result.current.addToCart(mockPainting2);
    });

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.itemCount).toBe(0);
    expect(result.current.totalAmount).toBe(0);
  });

  it("should throw error when useCart is used outside CartProvider", () => {
    expect(() => {
      renderHook(() => useCart());
    }).toThrow("useCart must be used within a CartProvider");
  });
});
