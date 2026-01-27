import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import OrderConfirmation from "./OrderConfirmation";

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

describe("OrderConfirmation", () => {
  it("should render thank you message", () => {
    renderWithProviders(<OrderConfirmation />);

    expect(screen.getByText(/thank you for your order/i)).toBeInTheDocument();
  });

  it("should render continue shopping link", () => {
    renderWithProviders(<OrderConfirmation />);

    const link = screen.getByRole("link", { name: /continue shopping/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/catalogue");
  });

  it("should render confirmation message", () => {
    renderWithProviders(<OrderConfirmation />);

    expect(
      screen.getByText(/your order has been received/i),
    ).toBeInTheDocument();
  });
});
