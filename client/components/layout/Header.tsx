import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-50">
      <nav className="container-custom h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="AWAY Logo" className="h-24 w-auto" />

        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/products"
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            Products
          </Link>
          <a
            href="/#features"
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            Features
          </a>
          <a
            href="#about"
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            About
          </a>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-20 left-0 right-0 bg-background border-b border-border md:hidden">
            <div className="container-custom py-4 flex flex-col gap-4">
              <Link
                to="/products"
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Products
              </Link>
              <a
                href="/#features"
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Features
              </a>
              <a
                href="#about"
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                About
              </a>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};
