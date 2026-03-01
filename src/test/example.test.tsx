import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Index from "../pages/Index";

// Mock framer-motion to avoid animation issues in tests
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    h2: ({ children, ...props }: any) => <h2 {...props}>{children}</h2>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock canvas-confetti
vi.mock("canvas-confetti", () => ({
  default: vi.fn(),
}));

describe("Forever Yours App", () => {
  it("should render the main love story page", () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/a love story/i)).toBeInTheDocument();
  });

  it("should have proper accessibility attributes", () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    );
    
    const banner = screen.getByRole("banner");
    expect(banner).toHaveAttribute("aria-label", "Love story introduction");
  });
});