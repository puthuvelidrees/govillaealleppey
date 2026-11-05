import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://api.whatsapp.com/send?phone=919995519860&text=Hello! I'm interested in booking a Shikara boat tour."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-float"
      aria-label="Contact us on WhatsApp"
    >
      <div className="w-14 h-14 flex items-center justify-center">
        <MessageCircle size={28} className="text-white" fill="white" />
      </div>
      <span className="pr-5 text-white font-medium hidden sm:block">
        Chat with us
      </span>
    </a>
  );
}