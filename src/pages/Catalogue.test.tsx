import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import Catalogue from "./Catalogue";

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

describe("Catalogue", () => {
  it("should render page title", () => {
    renderWithProviders(<Catalogue />);

    const catalogueElements = screen.getAllByText("Catalogue");
    expect(catalogueElements.length).toBeGreaterThan(0);
  });

  it("should render filter sections", () => {
    renderWithProviders(<Catalogue />);

    expect(screen.getByText(/artist:/i)).toBeInTheDocument();
    expect(screen.getByText(/medium:/i)).toBeInTheDocument();
  });

  it("should render all filter button", () => {
    renderWithProviders(<Catalogue />);

    const allButtons = screen.getAllByRole("button", { name: /all/i });
    expect(allButtons.length).toBeGreaterThan(0);
  });

  it("should render medium filter buttons", () => {
    renderWithProviders(<Catalogue />);

    expect(screen.getByRole("button", { name: /oil/i })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /watercolor/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /acrylic/i }),
    ).toBeInTheDocument();
  });

  it("should render paintings", () => {
    renderWithProviders(<Catalogue />);

    // Paintings should be rendered
    const paintings = screen.getAllByRole("img");
    expect(paintings.length).toBeGreaterThan(0);
  });

  it("should filter paintings by medium", () => {
    renderWithProviders(<Catalogue />);

    const oilButton = screen.getByRole("button", { name: /^oil$/i });
    fireEvent.click(oilButton);

    // Should still show paintings
    const paintings = screen.getAllByRole("img");
    expect(paintings.length).toBeGreaterThan(0);
  });
});
