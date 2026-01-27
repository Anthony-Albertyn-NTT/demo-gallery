import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { PaintingCard } from "./PaintingCard";
import { CartProvider } from "@/context/CartContext";
import { Painting } from "@/types";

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
  price: 4500,
  imageUrl: "https://example.com/image.jpg",
  description: "A test painting description",
  medium: "oil",
  width: 90,
  height: 60,
  year: 2024,
  available: true,
};

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <CartProvider>{component}</CartProvider>
    </BrowserRouter>,
  );
};

describe("PaintingCard", () => {
  it("should render painting details correctly", () => {
    renderWithProviders(<PaintingCard painting={mockPainting} />);

    expect(screen.getByText("Test Painting")).toBeInTheDocument();
    expect(screen.getByText("Test Artist")).toBeInTheDocument();
    expect(screen.getByText("Oil on Canvas · 90 × 60 cm")).toBeInTheDocument();
    expect(screen.getByText("£4,500")).toBeInTheDocument();
  });

  it("should render painting image with correct alt text", () => {
    renderWithProviders(<PaintingCard painting={mockPainting} />);

    const img = screen.getByAltText("Test Painting");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("should show Add button when painting is not in cart", () => {
    renderWithProviders(<PaintingCard painting={mockPainting} />);

    const addButton = screen.getByRole("button", { name: /add/i });
    expect(addButton).toBeInTheDocument();
    expect(addButton).not.toBeDisabled();
  });

  it("should add painting to cart when Add button is clicked", () => {
    renderWithProviders(<PaintingCard painting={mockPainting} />);

    const addButton = screen.getByRole("button", { name: /add/i });
    fireEvent.click(addButton);

    expect(screen.getByText(/added/i)).toBeInTheDocument();
  });

  it("should disable button and show Added when painting is in cart", () => {
    renderWithProviders(<PaintingCard painting={mockPainting} />);

    const addButton = screen.getByRole("button", { name: /add/i });
    fireEvent.click(addButton);

    const addedButton = screen.getByRole("button", { name: /added/i });
    expect(addedButton).toBeDisabled();
  });

  it("should format price correctly for different mediums", () => {
    const acrylicPainting: Painting = {
      ...mockPainting,
      medium: "acrylic",
      price: 7800,
    };

    renderWithProviders(<PaintingCard painting={acrylicPainting} />);

    expect(screen.getByText("Acrylic · 90 × 60 cm")).toBeInTheDocument();
    expect(screen.getByText("£7,800")).toBeInTheDocument();
  });

  it("should link to painting detail page", () => {
    renderWithProviders(<PaintingCard painting={mockPainting} />);

    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "/painting/1");
  });
});
