import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavLink } from "./NavLink";

describe("NavLink", () => {
  it("should render with basic props", () => {
    render(
      <BrowserRouter>
        <NavLink to="/test">Test Link</NavLink>
      </BrowserRouter>,
    );

    const link = screen.getByRole("link", { name: /test link/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/test");
  });

  it("should apply className", () => {
    render(
      <BrowserRouter>
        <NavLink to="/test" className="custom-class">
          Test Link
        </NavLink>
      </BrowserRouter>,
    );

    const link = screen.getByRole("link", { name: /test link/i });
    expect(link).toHaveClass("custom-class");
  });

  it("should apply activeClassName when link is active", () => {
    render(
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <NavLink to="/" activeClassName="active-class">
                Home
              </NavLink>
            }
          />
        </Routes>
      </BrowserRouter>,
    );

    const link = screen.getByRole("link", { name: /home/i });
    expect(link).toHaveClass("active-class");
  });

  it("should handle relative paths", () => {
    render(
      <BrowserRouter>
        <NavLink to="relative">Relative Link</NavLink>
      </BrowserRouter>,
    );

    const link = screen.getByRole("link");
    expect(link).toBeInTheDocument();
  });

  it("should forward additional props", () => {
    render(
      <BrowserRouter>
        <NavLink to="/test" data-testid="nav-link">
          Test
        </NavLink>
      </BrowserRouter>,
    );

    const link = screen.getByTestId("nav-link");
    expect(link).toBeInTheDocument();
  });
});
