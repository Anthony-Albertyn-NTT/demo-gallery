import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { Footer } from "./Footer";

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("Footer", () => {
  it("should render gallery name", () => {
    renderWithRouter(<Footer />);
    expect(screen.getByText("ANT'S GALLERY")).toBeInTheDocument();
  });

  it("should render gallery description", () => {
    renderWithRouter(<Footer />);
    expect(
      screen.getByText(/curating exceptional contemporary art/i),
    ).toBeInTheDocument();
  });

  it("should render navigation links", () => {
    renderWithRouter(<Footer />);

    expect(screen.getByRole("link", { name: /catalogue/i })).toHaveAttribute(
      "href",
      "/catalogue",
    );
    expect(screen.getByRole("link", { name: /artists/i })).toHaveAttribute(
      "href",
      "/artists",
    );
    expect(screen.getByRole("link", { name: /about/i })).toHaveAttribute(
      "href",
      "/about",
    );
  });

  it("should render contact information", () => {
    renderWithRouter(<Footer />);

    expect(screen.getByText(/info@antsgallery.com/i)).toBeInTheDocument();
    expect(screen.getByText(/\+44 20 7123 4567/i)).toBeInTheDocument();
    expect(screen.getByText(/london, united kingdom/i)).toBeInTheDocument();
  });

  it("should render explore section heading", () => {
    renderWithRouter(<Footer />);
    expect(screen.getByText("Explore")).toBeInTheDocument();
  });

  it("should render contact section heading", () => {
    renderWithRouter(<Footer />);
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });
});
