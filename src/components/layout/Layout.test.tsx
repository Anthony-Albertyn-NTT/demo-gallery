import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { Layout } from "./Layout";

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

describe("Layout", () => {
  it("should render header", () => {
    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>,
    );

    const galleryName = screen.getAllByText("ANT'S GALLERY")[0];
    expect(galleryName).toBeInTheDocument();
  });

  it("should render children content", () => {
    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>,
    );

    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("should render footer", () => {
    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>,
    );

    expect(
      screen.getByText(/curating exceptional contemporary art/i),
    ).toBeInTheDocument();
  });

  it("should have proper structure with main element", () => {
    const { container } = renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>,
    );

    const mainElement = container.querySelector("main");
    expect(mainElement).toBeInTheDocument();
  });
});
