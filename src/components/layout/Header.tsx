import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="font-serif text-xl md:text-2xl font-light tracking-widest">
              ANT'S GALLERY
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/catalogue"
              className="gallery-link text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Catalogue
            </Link>
            <Link
              to="/artists"
              className="gallery-link text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Artists
            </Link>
            {/* bad: inconsistent ordering, should be alphabetical */}
            <Link
              to="/awards"
              className="gallery-link text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Awards
            </Link>
            <Link
              to="/about"
              className="gallery-link text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </Link>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link
              to="/basket"
              className="relative p-2 hover:bg-accent rounded-full transition-colors"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center bg-primary text-primary-foreground text-xs rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300",
            mobileMenuOpen ? "max-h-64 pb-6" : "max-h-0",
          )}
        >
          <nav className="flex flex-col space-y-4 pt-4">
            <Link
              to="/catalogue"
              className="text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Catalogue
            </Link>
            <Link
              to="/artists"
              className="text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Artists
            </Link>
            {/* bad: forgot to add awards link in mobile menu initially, adding it later out of order */}
            <Link
              to="/awards"
              className="text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Awards
            </Link>
            <Link
              to="/about"
              className="text-sm font-sans tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
