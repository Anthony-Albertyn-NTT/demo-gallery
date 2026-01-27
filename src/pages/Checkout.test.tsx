import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider, useCart } from "@/context/CartContext";
import Checkout from "./Checkout";
import { paintings } from "@/data/mockData";
import React from "react";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

// Component wrapper to add items to cart before rendering Checkout
function CheckoutWithItems() {
  const { addToCart } = useCart();

  React.useEffect(() => {
    addToCart(paintings[0]);
  }, [addToCart]);

  return <Checkout />;
}

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <CartProvider>{component}</CartProvider>
    </BrowserRouter>,
  );
};

describe("Checkout", () => {
  it("should render checkout page title", () => {
    renderWithProviders(<Checkout />);

    const checkoutElements = screen.getAllByText(/checkout/i);
    expect(checkoutElements.length).toBeGreaterThan(0);
  });

  it("should show message when no items in cart", () => {
    renderWithProviders(<Checkout />);

    expect(screen.getByText(/no items to checkout/i)).toBeInTheDocument();
  });

  it("should show catalogue link", () => {
    renderWithProviders(<Checkout />);

    const catalogueLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href") === "/catalogue");
    expect(catalogueLinks.length).toBeGreaterThan(0);
  });

  it("should render delivery form when items in cart", () => {
    renderWithProviders(<CheckoutWithItems />);

    expect(screen.getByText(/delivery details/i)).toBeInTheDocument();
  });

  it("should have form fields when items exist", () => {
    renderWithProviders(<CheckoutWithItems />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
  });

  it("should handle form input changes", () => {
    renderWithProviders(<CheckoutWithItems />);

    const nameInput = screen.getByLabelText(/full name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: "John Doe" } });

    expect(nameInput.value).toBe("John Doe");
  });

  it("should show order summary when items exist", () => {
    renderWithProviders(<CheckoutWithItems />);

    expect(screen.getByText(/order summary/i)).toBeInTheDocument();
  });
});
