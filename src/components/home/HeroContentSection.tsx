import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Users, Clock, Sailboat, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { Link } from "react-router-dom";
import { BUSINESS_INFO } from "@/lib/businessInfo";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const statsVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export function HeroContentSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 md:py-20 bg-secondary text-center overflow-hidden grain-overlay">
      <motion.div
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-semibold tracking-widest uppercase">
            <Sailboat size={14} />
            Alappuzha · Foldable-Roof Village Shikara
          </span>
        </motion.div>
        <motion.p
          variants={itemVariants}
          className="text-gold font-medium tracking-widest uppercase text-sm mb-4"
        >
          Unique Experiences
        </motion.p>
        <motion.h1
          variants={itemVariants}
          className="text-3xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6 heading-display"
          style={{ color: '#1B4D3E' }}
        >
          Explore Hidden Canals: The Best <span style={{ color: '#C5A059' }}>Alleppey Shikara Ride</span>
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl mb-4 body-refined max-w-3xl mx-auto"
          style={{ color: '#333333' }}
        >
          Large houseboats and tall fixed-roof boats are blocked by low village bridges — so their cruises stay on the
          wide, busy main waterways. Our foldable-roof Shikara ducks under those bridges into narrow canals and quiet
          villages houseboats can't reach.
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-sm md:text-base mb-8 font-medium max-w-2xl mx-auto"
          style={{ color: '#1B4D3E' }}
        >
          Don't leave Alleppey having only seen the crowded main lake — the real Kuttanadu is waiting behind the bridges.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
        >
          <BookingModal
            trigger={
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-light text-jet-black font-semibold text-lg px-8 btn-gold-glow"
              >
                Book Your Journey
              </Button>
            }
          />
          <Button
            asChild
            size="lg"
            className="bg-jet-black hover:bg-charcoal text-white font-semibold text-lg px-8 btn-dark-glow"
          >
            <Link to="/packages">View Packages</Link>
          </Button>
        </motion.div>
        <motion.p
          variants={itemVariants}
          className="flex items-center justify-center gap-2 text-sm font-medium text-foreground/80 mb-10 px-4"
        >
          <Zap size={16} className="text-gold shrink-0" />
          <BookingModal
            trigger={
              <button type="button" className="text-left underline-offset-2 hover:underline hover:text-gold">
                Sunrise (6:00 AM) &amp; Golden Sunset (4:30 PM) slots fill up fast — click here to check today's live slot availability →
              </button>
            }
          />
        </motion.p>

        {/* Stats with animated counters */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-8 pt-8 border-t border-border"
        >
          <motion.div
            variants={statsVariants}
            className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
          >
            <Star className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="font-semibold heading-premium">
                5.0 ★ Rating
              </p>
              <p className="text-xs text-muted-foreground">60+ Google Reviews</p>
            </div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
          >
            <Users className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="font-semibold heading-premium">
                {BUSINESS_INFO.stats.happyGuests.toLocaleString("en-IN")}+
              </p>
              <p className="text-xs text-muted-foreground">Happy Guests</p>
            </div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
          >
            <Clock className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="font-semibold heading-premium">
                {BUSINESS_INFO.stats.yearsExperience}+ Years
              </p>
              <p className="text-xs text-muted-foreground">Experience</p>
            </div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
          >
            <ShieldCheck className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="font-semibold heading-premium">100% Private</p>
              <p className="text-xs text-muted-foreground">Charged Per Boat, Never Per Person</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
