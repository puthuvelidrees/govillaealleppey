import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.jpeg";
import { BookingModal } from "@/components/BookingModal";
import { useLang, LanguageSwitcher, type TKey } from "@/lib/i18n";

const navLinks = [
  { name: "Home", key: "nav.home" as TKey, path: "/" },
  { name: "Packages", key: "nav.packages" as TKey, path: "/packages" },
  { name: "Gallery", key: "nav.gallery" as TKey, path: "/gallery" },
  { name: "About", key: "nav.about" as TKey, path: "/about" },
  { name: "Blog", key: "nav.blog" as TKey, path: "/blog" },
  { name: "Contact", key: "nav.contact" as TKey, path: "/contact" },
];

// Quick scroll anchors shown on the homepage
const homeAnchors = [
  { name: "Home", key: "nav.home" as TKey, hash: "" },
  { name: "Routes", key: "nav.routes" as TKey, hash: "routes" },
  { name: "Experiences", key: "nav.experiences" as TKey, hash: "experiences" },
  { name: "Food", key: "nav.food" as TKey, hash: "food" },
  { name: "Pricing", key: "nav.pricing" as TKey, hash: "pricing" },
  { name: "Reviews", key: "nav.reviews" as TKey, hash: "reviews" },
  { name: "Gallery", key: "nav.gallery" as TKey, hash: "gallery" },
  { name: "Location", key: "nav.location" as TKey, hash: "location" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLang();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scrolling and hide overlay bars while the mobile menu is open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.menuOpen = "1";
    return () => {
      document.body.style.overflow = prev;
      delete document.body.dataset.menuOpen;
    };
  }, [isOpen]);

  return (
    <>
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
              width={56}
              height={56}
              className="h-14 w-auto rounded-lg"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className={cn("hidden md:flex items-center", isHomePage ? "gap-6" : "gap-8")}>
            {(isHomePage ? homeAnchors : navLinks).map((link) =>
              isHomePage ? (
                <Link
                  key={t(link.key)}
                  to={link.hash ? `/#${link.hash}` : "/"}
                  className={cn(
                    "text-[13px] font-medium tracking-wide transition-colors relative",
                    scrolled ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white",
                    "after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:bg-gold after:transition-all after:duration-300 after:w-0 hover:after:w-full"
                  )}
                >
                  {t(link.key)}
                </Link>
              ) : (
                <Link
                  key={t(link.key)}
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
                  {t(link.key)}
                </Link>
              )
            )}
            <LanguageSwitcher />
            <BookingModal
              trigger={
                <Button variant="gold" className="font-semibold shadow-lg">
                  {isHomePage ? t("nav.bookRide") : t("nav.bookNow")}
                </Button>
              }
            />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher />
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
        </div>
      </div>
      </nav>

      {/* Mobile Navigation — rendered as a sibling of <nav> so the navbar's
          backdrop-filter can't create a containing block that breaks the
          drawer's fixed positioning once the page is scrolled */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-[#141414] animate-fade-in overflow-y-auto overscroll-contain">
          <div className="flex flex-col items-center text-center gap-6 px-6 py-8 pb-28">
            {(isHomePage ? homeAnchors : navLinks).map((link) => (
              <Link
                key={isHomePage ? link.name : link.path}
                to={isHomePage ? (link.hash ? `/#${link.hash}` : "/") : link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium py-3 transition-colors",
                  !isHomePage && location.pathname === link.path
                    ? "text-gold"
                    : "text-white/80 hover:text-white"
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <BookingModal
              trigger={
                <Button variant="gold" className="font-semibold mt-4 px-8 py-3">
                  {t("nav.bookNow")}
                </Button>
              }
            />
          </div>
        </div>
      )}
    </>
  );
}
