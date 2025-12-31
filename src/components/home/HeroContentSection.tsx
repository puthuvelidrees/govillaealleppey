import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { Link } from "react-router-dom";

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
          className="text-3xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6 text-foreground heading-display"
        >
          Unfold <span className="text-gradient-gold">Kuttanadu's</span> Hidden Beauty
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-muted-foreground mb-8 body-refined max-w-2xl mx-auto"
        >
          Discover Kuttanadu's natural beauty with our foldable roof shikara, accessing narrow canals and unseen villages. Satisfaction guaranteed for an unforgettable journey.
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

        {/* Stats with staggered animation */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-8 pt-8 border-t border-border"
        >
          {[
            { icon: Star, label: "5.0 Rating", sublabel: "Google Reviews" },
            { icon: Users, label: "500+", sublabel: "Happy Guests" },
            { icon: Clock, label: "5+ Years", sublabel: "Experience" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={statsVariants}
              className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
            >
              <stat.icon className="w-8 h-8 text-gold" />
              <div className="text-left">
                <p className="font-semibold heading-premium">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.sublabel}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
