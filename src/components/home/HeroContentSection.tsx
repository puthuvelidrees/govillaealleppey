import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { Link } from "react-router-dom";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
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
          className="text-lg md:text-xl mb-8 body-refined max-w-3xl mx-auto"
          style={{ color: '#333333' }}
        >
          Experience the authentic Kuttanadu with our unique foldable-roof Shikara. Unlike large houseboats, we take you deep into narrow canals and unseen villages to unfold the true beauty of the backwaters.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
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
                <AnimatedCounter end={BUSINESS_INFO.stats.googleRating} duration={1500} suffix=".0" /> Rating
              </p>
              <p className="text-xs text-muted-foreground">Google Reviews</p>
            </div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
          >
            <Users className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="font-semibold heading-premium">
                <AnimatedCounter end={BUSINESS_INFO.stats.happyGuests} duration={2000} suffix="+" />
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
                <AnimatedCounter end={BUSINESS_INFO.stats.yearsExperience} duration={1500} suffix="+" /> Years
              </p>
              <p className="text-xs text-muted-foreground">Experience</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
