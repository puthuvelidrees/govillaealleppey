import { Check, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BUSINESS_INFO } from "@/lib/businessInfo";

/** Base rate per hour for the private boat — change here and the card updates. */
const RATE_PER_HOUR = 1000;

const included = [
  "Entire private boat for your family or group",
  "Unique foldable roof to enter narrow canals + open-air viewing",
  "Experienced Kuttanadu local guide & lifejackets for all",
  "Lock your slot instantly through our booking system",
];

export function TransparentRates() {
  return (
    <section id="pricing" className="py-24 scroll-mt-24" style={{ backgroundColor: '#F8F9FA' }}>
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Simple, Transparent Rates</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Charged Per Boat, <span className="text-gradient-gold">Never Per Person</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              All prices are for the entire 100% private Foldable-Roof Shikara boat — one price for your whole group.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fadeUp">
          <div className="max-w-xl mx-auto bg-background border border-gold/25 rounded-2xl shadow-luxury overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-primary to-gold" />
            <div className="p-10 text-center">
              <span className="inline-flex px-4 py-1.5 rounded-full bg-gold/10 text-gold text-xs font-semibold tracking-wider mb-6">
                BASE RATE · 100% PRIVATE BOAT
              </span>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2 heading-premium">
                Private Foldable-Roof Shikara
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                One Boat · Up to 7 Guests (larger boats for up to 20 guests available on request)
              </p>
              <p className="mb-8">
                <span className="text-4xl md:text-5xl font-display font-bold text-gold">
                  ₹{RATE_PER_HOUR.toLocaleString("en-IN")}
                </span>
                <span className="text-lg text-muted-foreground"> / hour</span>
              </p>

              <div className="bg-gold/5 border border-gold/20 rounded-xl px-5 py-4 mb-8 max-w-sm mx-auto">
                <p className="text-sm text-foreground/90 leading-relaxed">
                  <span className="font-semibold text-foreground">Less than ₹170 per person per hour</span> when a
                  family of 6 shares — for your own 100% private boat and a local Kuttanadu guide!
                </p>
                <p className="text-sm text-foreground/90 leading-relaxed mt-2 pt-2 border-t border-gold/20">
                  <span className="font-semibold text-foreground">Group of 7? That's just ₹143 per person per hour!</span>{" "}
                  The whole boat at the same ₹1,000/hour rate.
                </p>
              </div>

              <ul className="space-y-3 text-left max-w-sm mx-auto mb-10">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={18} className="text-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <BookingModal
                  trigger={
                    <Button variant="gold" className="font-semibold">
                      Book Your Ride
                    </Button>
                  }
                />
                <Button asChild variant="dark" className="font-semibold group">
                  <a href="/reserved" className="flex items-center gap-2">
                    Check Slot Availability <ArrowRight size={18} className="arrow-slide" />
                  </a>
                </Button>
              </div>
              <p className="flex items-start justify-center gap-2 text-sm font-medium text-foreground/90 mt-6 mb-3">
                <Zap size={16} className="text-gold shrink-0 mt-0.5" />
                Sunrise departs at 6:00 AM; sunset at 4:30 or 5:00 PM. Live slot availability is shown on our Reserved page.
              </p>
              <p className="text-xs text-muted-foreground">
                Advance is ₹500 per hour to lock your slot · pay the rest at boarding · free rescheduling on request.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
