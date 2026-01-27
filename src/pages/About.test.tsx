import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import About from "./About";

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

describe("About", () => {
  it("should render page with About navigation link", () => {
    renderWithProviders(<About />);

    const aboutLinks = screen.getAllByText(/about/i);
    expect(aboutLinks.length).toBeGreaterThan(0);
  });

  it("should render gallery name", () => {
    renderWithProviders(<About />);

    const galleryName = screen.getAllByText("ANT'S GALLERY");
    expect(galleryName.length).toBeGreaterThan(0);
  });

  it("should render contact information", () => {
    renderWithProviders(<About />);

    expect(screen.getByText(/info@antsgallery.com/i)).toBeInTheDocument();
  });
});
