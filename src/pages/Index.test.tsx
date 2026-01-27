import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import Index from "./Index";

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

describe("Index", () => {
  it("should render hero section", () => {
    renderWithProviders(<Index />);

    expect(screen.getByText(/discover exceptional/i)).toBeInTheDocument();
    const artworkElements = screen.getAllByText(/artwork/i);
    expect(artworkElements.length).toBeGreaterThan(0);
  });

  it("should render call-to-action buttons", () => {
    renderWithProviders(<Index />);

    expect(
      screen.getByRole("link", { name: /view collection/i }),
    ).toHaveAttribute("href", "/catalogue");
    expect(
      screen.getByRole("link", { name: /meet the artists/i }),
    ).toHaveAttribute("href", "/artists");
  });

  it("should render featured paintings section", () => {
    renderWithProviders(<Index />);

    expect(screen.getByText(/featured works/i)).toBeInTheDocument();
  });

  it("should render footer", () => {
    renderWithProviders(<Index />);

    const galleryName = screen.getAllByText("ANT'S GALLERY");
    expect(galleryName.length).toBeGreaterThan(0);
  });
});
