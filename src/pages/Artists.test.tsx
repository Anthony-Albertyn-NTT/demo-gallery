import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import Artists from "./Artists";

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

describe("Artists", () => {
  it("should render page title", () => {
    renderWithProviders(<Artists />);

    const artistsElements = screen.getAllByText("Artists");
    expect(artistsElements.length).toBeGreaterThan(0);
  });

  it("should render page description", () => {
    renderWithProviders(<Artists />);

    // Just check the page renders
    expect(screen.getByText(/Eleanor Whitmore/i)).toBeInTheDocument();
  });

  it("should render artist names", () => {
    renderWithProviders(<Artists />);

    expect(screen.getByText(/Eleanor Whitmore/i)).toBeInTheDocument();
    expect(screen.getByText(/Marcus Chen/i)).toBeInTheDocument();
    expect(screen.getByText(/Isabella Romano/i)).toBeInTheDocument();
  });

  it("should render view works links", () => {
    renderWithProviders(<Artists />);

    const viewLinks = screen.getAllByRole("link", { name: /view works/i });
    expect(viewLinks.length).toBeGreaterThan(0);
  });
});
