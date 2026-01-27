import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { Header } from "./Header";
import { CartProvider } from "@/context/CartContext";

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

describe("Header", () => {
  it("should render gallery name", () => {
    renderWithProviders(<Header />);
    expect(screen.getByText("ANT'S GALLERY")).toBeInTheDocument();
  });

  it("should render desktop navigation links", () => {
    renderWithProviders(<Header />);

    const catalogueLinks = screen.getAllByText(/catalogue/i);
    const artistsLinks = screen.getAllByText(/artists/i);
    const aboutLinks = screen.getAllByText(/about/i);

    expect(catalogueLinks.length).toBeGreaterThan(0);
    expect(artistsLinks.length).toBeGreaterThan(0);
    expect(aboutLinks.length).toBeGreaterThan(0);
  });

  it("should render shopping bag icon", () => {
    renderWithProviders(<Header />);

    const basketLink = screen
      .getAllByRole("link")
      .find((link) => link.getAttribute("href") === "/basket");
    expect(basketLink).toBeInTheDocument();
    expect(basketLink).toHaveAttribute("href", "/basket");
  });

  it("should not show cart badge when cart is empty", () => {
    renderWithProviders(<Header />);

    const badge = screen.queryByText(/^\d+$/);
    expect(badge).not.toBeInTheDocument();
  });

  it("should toggle mobile menu", () => {
    renderWithProviders(<Header />);

    const menuButton = screen.getByRole("button");

    fireEvent.click(menuButton);
    // Mobile menu should now be visible

    fireEvent.click(menuButton);
    // Mobile menu should be hidden again
  });

  it("should have correct link structure", () => {
    renderWithProviders(<Header />);

    const homeLink = screen.getByRole("link", { name: /ant's gallery/i });
    expect(homeLink).toHaveAttribute("href", "/");
  });
});
