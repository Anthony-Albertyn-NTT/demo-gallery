import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import Basket from "./Basket";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    info: vi.fn(),
  },
}));

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <CartProvider>{component}</CartProvider>
    </BrowserRouter>,
  );
};

describe("Basket", () => {
  it("should render page title", () => {
    renderWithProviders(<Basket />);

    expect(screen.getByText(/your basket/i)).toBeInTheDocument();
  });

  it("should show empty basket message when no items", () => {
    renderWithProviders(<Basket />);

    expect(screen.getByText(/your basket is empty/i)).toBeInTheDocument();
  });

  it("should render catalogue link when basket is empty", () => {
    renderWithProviders(<Basket />);

    const catalogueLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href") === "/catalogue");
    expect(catalogueLinks.length).toBeGreaterThan(0);
  });
});
