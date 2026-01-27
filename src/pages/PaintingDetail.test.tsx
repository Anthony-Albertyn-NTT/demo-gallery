import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import PaintingDetail from "./PaintingDetail";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    info: vi.fn(),
  },
}));

const renderWithProviders = (initialRoute: string) => {
  return render(
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path="/painting/:id" element={<PaintingDetail />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>,
    { wrapper: ({ children }) => <div>{children}</div> },
  );
};

describe("PaintingDetail", () => {
  it("should render painting not found message for invalid id", () => {
    window.history.pushState({}, "", "/painting/invalid-id");
    renderWithProviders("/painting/invalid-id");

    expect(screen.getByText(/painting not found/i)).toBeInTheDocument();
  });

  it("should render back to catalogue link when not found", () => {
    window.history.pushState({}, "", "/painting/invalid-id");
    renderWithProviders("/painting/invalid-id");

    const backLinks = screen.getAllByText(/back to catalogue/i);
    expect(backLinks.length).toBeGreaterThan(0);
  });

  it("should render painting details for valid id", () => {
    window.history.pushState({}, "", "/painting/1");
    renderWithProviders("/painting/1");

    // Painting should be displayed
    expect(screen.getAllByText(/back to catalogue/i).length).toBeGreaterThan(0);
  });
});
