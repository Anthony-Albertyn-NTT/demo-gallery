import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import AdminDashboard from "./AdminDashboard";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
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

describe("AdminDashboard", () => {
  it("should render dashboard title", () => {
    renderWithProviders(<AdminDashboard />);

    const adminElements = screen.getAllByText(/admin/i);
    expect(adminElements.length).toBeGreaterThan(0);
  });

  it("should render without crashing", () => {
    const { container } = renderWithProviders(<AdminDashboard />);
    expect(container).toBeInTheDocument();
  });

  it("should have navigation elements", () => {
    const { container } = renderWithProviders(<AdminDashboard />);

    const links = container.querySelectorAll("a");
    expect(links.length).toBeGreaterThan(0);
  });
});
