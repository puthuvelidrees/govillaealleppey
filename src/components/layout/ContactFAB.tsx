import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, MapPin, X } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/businessInfo";

const CONTACT_PHONE = BUSINESS_INFO.phone.replace("+", "");
const WHATSAPP_MESSAGE = "Hello! I'm interested in booking a Shikara boat tour.";
const INSTAGRAM_URL = BUSINESS_INFO.social.instagram;
const MAP_URL = BUSINESS_INFO.maps.shortUrl;

export function ContactFAB() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  const contactItems = [
    {
      id: "phone",
      icon: <Phone size={20} className="text-white" />,
      href: `tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`,
      label: "Call us",
      bgColor: "bg-[#25D366]",
      hoverColor: "hover:bg-[#20BD5A]",
    },
    {
      id: "whatsapp",
      icon: <MessageCircle size={20} className="text-white" fill="white" />,
      href: `https://wa.me/${CONTACT_PHONE.replace("+", "")}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      label: "WhatsApp",
      bgColor: "bg-[#25D366]",
      hoverColor: "hover:bg-[#20BD5A]",
    },
    {
      id: "instagram",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      href: INSTAGRAM_URL,
      label: "Instagram",
      bgColor: "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]",
      hoverColor: "hover:opacity-90",
    },
    {
      id: "map",
      icon: <MapPin size={20} className="text-white" />,
      href: MAP_URL,
      label: "Location",
      bgColor: "bg-gold",
      hoverColor: "hover:bg-gold-light",
    },
  ];

  return (
    <div className="mobile-overlay-hide fixed bottom-[calc(6.5rem+env(safe-area-inset-bottom))] md:bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-end gap-2"
          >
            {contactItems.map((item, index) => (
              <motion.a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { delay: index * 0.05 }
                }}
                exit={{ 
                  opacity: 0, 
                  y: 20, 
                  scale: 0.8,
                  transition: { delay: (contactItems.length - index - 1) * 0.03 }
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative flex items-center justify-center w-12 h-12 ${item.bgColor} ${item.hoverColor} rounded-full shadow-lg transition-all duration-300`}
                aria-label={item.label}
              >
                {/* Hover tooltip - appears on mouse over */}
                <span className="absolute right-14 px-3 py-1.5 bg-white text-foreground text-sm font-medium rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                  {item.label}
                </span>
                {item.icon}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={toggleOpen}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center justify-center w-12 h-12 bg-[#8B7EC8] hover:bg-[#7A6DB7] rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label={isOpen ? "Close contact menu" : "Open contact menu"}
      >
        {/* Hover tooltip */}
        <span className="absolute right-14 px-3 py-1.5 bg-white text-foreground text-sm font-medium rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          {isOpen ? "Close" : "Contact us"}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? (
            <X size={22} className="text-white" />
          ) : (
            <MessageCircle size={22} className="text-white" fill="white" />
          )}
        </motion.div>
      </motion.button>
    </div>
  );
}
