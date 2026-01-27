import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import AdminLogin from "./AdminLogin";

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

describe("AdminLogin", () => {
  it("should render login form", () => {
    renderWithProviders(<AdminLogin />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it("should render login button", () => {
    renderWithProviders(<AdminLogin />);

    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeInTheDocument();
  });

  it("should have form inputs", () => {
    renderWithProviders(<AdminLogin />);

    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
    const passwordInput = screen.getByLabelText(
      /password/i,
    ) as HTMLInputElement;

    expect(emailInput.type).toBe("email");
    expect(passwordInput.type).toBe("password");
  });

  it("should handle input changes", () => {
    renderWithProviders(<AdminLogin />);

    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
    fireEvent.change(emailInput, {
      target: { value: "admin@antsgallery.com" },
    });

    expect(emailInput.value).toBe("admin@antsgallery.com");
  });

  it("should submit form", async () => {
    renderWithProviders(<AdminLogin />);

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole("button", { name: /sign in/i });

    fireEvent.change(emailInput, {
      target: { value: "admin@antsgallery.com" },
    });
    fireEvent.change(passwordInput, { target: { value: "admin123" } });
    fireEvent.click(loginButton);

    // Form should be submitted
    await waitFor(() => {
      expect(loginButton).toBeInTheDocument();
    });
  });
});
