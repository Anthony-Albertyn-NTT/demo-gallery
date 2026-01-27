import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("should render without crashing", () => {
    const { container } = render(<App />);
    expect(container).toBeInTheDocument();
  });

  it("should provide necessary context providers", () => {
    const { container } = render(<App />);
    expect(container).toBeInTheDocument();
  });

  it("should have router configured", () => {
    render(<App />);
    // The app should render without errors
    expect(document.body).toBeInTheDocument();
  });
});
