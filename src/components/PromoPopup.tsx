import { useState, useEffect } from "react";
import { X, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

export function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    // Check if popup was already shown this session
    const popupShown = sessionStorage.getItem("promoPopupShown");
    if (popupShown) return;

    // Show popup after 10 seconds
    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem("promoPopupShown", "true");
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "🎉 Offer Claimed!",
        description: "Your 5% discount code has been sent to your email.",
      });
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md border-gold/30">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
        
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center">
            <Gift className="w-8 h-8 text-gold" />
          </div>
          <DialogTitle className="text-2xl font-display text-foreground">
            Get 5% Off!
          </DialogTitle>
        </DialogHeader>

        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            Book in advance and save! Enter your email to receive an exclusive 5% discount on your Shikara tour.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 border-border"
            />
            <Button
              type="submit"
              className="w-full h-12 bg-gold hover:bg-gold-light text-emerald-dark font-semibold"
            >
              Claim My Discount
            </Button>
          </form>

          <p className="text-xs text-muted-foreground">
            No spam, we promise! Just exclusive offers and updates.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}