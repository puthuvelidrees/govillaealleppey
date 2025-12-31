import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.jpeg";
import { BookingModal } from "@/components/BookingModal";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Packages", path: "/packages" },
  { name: "Gallery", path: "/gallery" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || !isHomePage
          ? "glass-navbar"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="GoVillage Alleppey"
              className="h-14 w-auto rounded-lg"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors relative",
                  scrolled || !isHomePage ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white",
                  location.pathname === link.path
                    ? scrolled || !isHomePage ? "text-primary" : "text-white"
                    : "",
                  "after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:bg-gold after:transition-all after:duration-300",
                  location.pathname === link.path
                    ? "after:w-full"
                    : "after:w-0 hover:after:w-full"
                )}
              >
                {link.name}
              </Link>
            ))}
            <BookingModal
              trigger={
                <Button variant="gold" className="font-semibold shadow-lg">
                  Book Now
                </Button>
              }
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn(
              "md:hidden p-2 transition-colors",
              scrolled || !isHomePage ? "text-foreground" : "text-white"
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className={cn(
            "md:hidden py-4 border-t animate-fade-in",
            scrolled || !isHomePage 
              ? "border-white/20 bg-white/95 backdrop-blur-lg dark:bg-black/90" 
              : "border-white/20 bg-black/80 backdrop-blur-lg"
          )}>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-base font-medium py-2 transition-colors",
                    scrolled || !isHomePage
                      ? location.pathname === link.path
                        ? "text-primary"
                        : "text-foreground/80 hover:text-primary"
                      : location.pathname === link.path
                        ? "text-gold"
                        : "text-white/80 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <BookingModal
                trigger={
                  <Button variant="gold" className="font-semibold mt-2 w-full">
                    Book Now
                  </Button>
                }
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
