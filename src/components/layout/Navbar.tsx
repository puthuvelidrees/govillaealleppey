import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.jpeg";
import { BookingModal } from "@/components/BookingModal";
import { useLang, LanguageSwitcher, type TKey } from "@/lib/i18n";

const navLinks = [
  { key: "nav.home" as TKey, path: "/" },
  { key: "nav.packages" as TKey, path: "/packages" },
  { key: "nav.routes" as TKey, path: "/#routes" },
  { key: "nav.food" as TKey, path: "/#food" },
  { key: "nav.gallery" as TKey, path: "/gallery" },
  { key: "nav.blog" as TKey, path: "/blog" },
  { key: "nav.about" as TKey, path: "/about" },
  { key: "nav.contact" as TKey, path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useLang();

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
        "brand-surface border-b border-border"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="brand-surface flex shrink-0 items-center gap-2" aria-label="Go Village home">
            <img
              src={logo}
              alt="GoVillage Alleppey"
              width={56}
              height={56}
              loading="eager"
              decoding="async"
              className="h-12 w-12 object-contain rounded-lg"
            />
            <span className="font-display text-base xl:text-lg font-bold">Go Village</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={cn("text-sm font-medium transition-colors hover:text-forest-green", location.pathname + location.hash === link.path ? "text-forest-green" : "text-foreground")}>
                {t(link.key)}
              </Link>
            ))}
            <LanguageSwitcher />
            <BookingModal
              trigger={
                <Button variant="gold" className="font-semibold shadow-lg">
                  {t("nav.bookRide")}
                </Button>
              }
            />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <Button variant="ghost" size="icon" className="text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" aria-expanded={isOpen}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
          </div>
        </div>
      </div>
      </nav>

      {/* Mobile Navigation — rendered as a sibling of <nav> so the navbar's
          backdrop-filter can't create a containing block that breaks the
          drawer's fixed positioning once the page is scrolled */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-background animate-fade-in overflow-y-auto overscroll-contain">
          <div className="flex flex-col items-center text-center gap-2 px-6 py-4 pb-28">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className="text-lg font-medium py-2 text-foreground hover:text-forest-green">
                {t(link.key)}
              </Link>
            ))}
            <BookingModal
              trigger={
                <Button variant="gold" className="font-semibold mt-4 px-8 py-3">
                  {t("nav.bookRide")}
                </Button>
              }
            />
          </div>
        </div>
      )}
    </>
  );
}
