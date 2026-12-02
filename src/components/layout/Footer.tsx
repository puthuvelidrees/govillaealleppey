import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook, Shield, LifeBuoy, Ban, UserCheck, Star, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { BUSINESS_INFO } from "@/lib/businessInfo";
import { packageEnquiryUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer style={{ backgroundColor: '#1B4D3E' }} className="text-white">
      {/* Google Review Banner */}
      <div className="bg-gold/20 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-gold fill-gold" />
              ))}
            </div>
            <span className="text-gold font-display font-bold text-lg">5.0</span>
            <span className="text-gold-light">on Google Reviews</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <img
              src={logo}
              alt="GoVillage Alleppey"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-16 w-auto rounded-lg"
            />
            <p className="text-gold-light/80 text-sm leading-relaxed">
              Private Shikara (Shikkara) boating in Alleppey (Alappuzha) on our unique foldable-roof boat. Explore the narrow Kuttanadu (Kuttanad) canals, Kainakary villages, Eagle Point and sunset cruises that houseboats cannot reach — priced per boat, never per person.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-gold font-display text-lg mb-6">Quick Links</h2>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Tour Packages", path: "/packages" },
                { name: "Gallery", path: "/gallery" },
                { name: "About Us", path: "/about" },
                { name: "Blog", path: "/blog" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gold-light/80 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="text-gold font-display text-lg mt-8 mb-4">Popular Tours</h2>
            <ul className="space-y-3">
              {[
                { name: "Alleppey Sunrise Shikara Ride", path: "/alleppey-sunrise-shikara-ride" },
                { name: "Sunset Boat Cruise", path: "/alleppey-sunset-boat-cruise" },
                { name: "Kuttanadu Narrow Canal Village Tour", path: "/kuttanadu-narrow-canal-village-tour" },
                { name: "Shikara vs Houseboat Price Guide", path: "/shikara-vs-houseboat-alleppey-price-guide" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gold-light/80 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-gold font-display text-lg mb-6">Contact Us</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="text-gold-light/80 text-sm">
                  <strong className="text-gold">Boarding point:</strong> {BUSINESS_INFO.address.street},<br />
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.pincode}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`}
                  className="text-gold-light/80 hover:text-gold transition-colors text-sm"
                >
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={18} className="text-gold flex-shrink-0" />
                <a href={packageEnquiryUrl()} target="_blank" rel="noopener noreferrer" className="text-gold-light/80 hover:text-gold transition-colors text-sm">
                  WhatsApp us
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold flex-shrink-0" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="text-gold-light/80 hover:text-gold transition-colors text-sm"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Hours */}
          <div>
            <h2 className="text-gold font-display text-lg mb-6">Follow Us</h2>
            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center hover:bg-gold text-gold-light hover:text-emerald-dark transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/govillagealleppey"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center hover:bg-gold text-gold-light hover:text-emerald-dark transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={BUSINESS_INFO.maps.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center hover:bg-gold text-gold-light hover:text-emerald-dark transition-colors"
                aria-label="Google Maps"
              >
                <MapPin size={18} />
              </a>
            </div>
            <a
              href="https://g.page/r/CR9S5zs0sRcVEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm mb-6"
            >
              ⭐ Review us on Google
            </a>
            <h2 className="text-gold font-display text-lg mb-4">Operating Hours</h2>
            <p className="text-gold-light/80 text-sm">
              Daily: {BUSINESS_INFO.hours.daily}<br />
              Booking: {BUSINESS_INFO.hours.booking}
            </p>
          </div>
        </div>

        {/* Safety Policy */}
        <div className="mt-12 pt-8 border-t border-gold/20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield size={20} className="text-gold" />
            <h2 className="text-gold font-display text-lg">Safety Policy</h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-gold-light/80 text-sm">
            <span className="flex items-center gap-2">
              <LifeBuoy size={16} className="text-gold" />
              Lifejackets for all guests
            </span>
            <span className="flex items-center gap-2">
              <Ban size={16} className="text-gold" />
              Alcohol not permitted
            </span>
            <span className="flex items-center gap-2">
              <UserCheck size={16} className="text-gold" />
              English/Hindi/Malayalam speaking local boatmen
            </span>
          </div>
        </div>

        {/* SEO internal links */}
        <nav aria-label="Popular Alleppey Backwater Searches" className="mt-10 pt-8 border-t border-gold/20 text-center">
          <h2 className="text-gold font-display text-base mb-4">Popular Alleppey Backwater Searches</h2>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {[
              { name: "Alleppey Shikara Boating Rates", to: "/#pricing" },
              { name: "Kuttanadu Narrow Canal Route Map", to: "/#routes" },
              { name: "Karimeen Fry Lunch Boat Tour", to: "/#food" },
              { name: "Shikara vs Houseboat Alleppey", to: "/blog/shikara-vs-houseboat-alleppey" },
              { name: "Alleppey Boat Price Guide 2026", to: "/blog/alleppey-shikara-boat-price-guide-2026" },
              { name: "Places to Visit in Alleppey", to: "/blog/places-to-visit-in-alleppey-one-day-itinerary" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-gold-light/70 hover:text-gold transition-colors">{l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 pt-8 border-t border-gold/20 text-center">
          <p className="text-sm" style={{ color: '#CCCCCC' }}>
            © {new Date().getFullYear()} GoVillage Alleppey Shikara Boat. All rights reserved.
          </p>
          <nav aria-label="Policies" className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <Link to="/privacy-policy" className="text-gold-light/70 hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gold-light/70 hover:text-gold transition-colors">Terms & Conditions</Link>
            <Link to="/cancellation-policy" className="text-gold-light/70 hover:text-gold transition-colors">Cancellation & Refund</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
