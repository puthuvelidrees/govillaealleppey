import React from "react";
import { motion } from "framer-motion";
import { Star, Users, Clock, Sailboat, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { Link } from "react-router-dom";
import { BUSINESS_INFO } from "@/lib/businessInfo";
import { useLang } from "@/lib/i18n";
import { packageEnquiryUrl } from "@/lib/whatsapp";

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut" as const,
    },
  },
};

const statsVariants = {
  hidden: { opacity: 1, scale: 0.9 },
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
  const { t } = useLang();

  return (
    <section className="pt-5 pb-10 sm:pt-6 sm:pb-12 bg-secondary text-center overflow-hidden">
      <motion.div
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="visible"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-semibold tracking-widest uppercase">
            <Sailboat size={14} />
            Alappuzha · Foldable-Roof Village Shikara
          </span>
        </motion.div>
        <motion.p
          variants={itemVariants}
          className="text-gold font-medium tracking-widest uppercase text-sm mb-2"
        >
          {t("hero.eyebrow")}
        </motion.p>
        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight mb-4 heading-display text-forest-green"
        >
          {t("hero.h1a")}<span className="text-gold">{t("hero.h1b")}</span>
        </motion.h1>
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
        >
          <Button
            asChild
            size="lg"
            className="bg-gold hover:bg-gold-light text-jet-black font-semibold text-lg px-8 btn-gold-glow"
          >
            <a href={packageEnquiryUrl()} target="_blank" rel="noopener noreferrer">{t("hero.book")}</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline" className="border-forest-green text-forest-green font-semibold text-lg px-8"
          >
            <Link to="/packages">{t("hero.view")}</Link>
          </Button>
        </motion.div>
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg mb-3 body-refined max-w-3xl mx-auto"

        >
          {t("hero.p1")}
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-sm md:text-base mb-4 font-medium max-w-2xl mx-auto"
        >
          {t("hero.p2")}
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="flex items-center justify-center gap-2 text-sm font-medium text-foreground/80 mb-6 px-4"
        >
          <Zap size={16} className="text-gold shrink-0" />
          <BookingModal
            trigger={
              <Button variant="link" className="h-auto whitespace-normal text-left text-sm text-foreground">
                {t("hero.slots")}
              </Button>
            }
          />
        </motion.p>

        {/* Stats with animated counters */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 pt-5 border-t border-border"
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
              <p className="text-xs text-muted-foreground">{t("hero.reviews")}</p>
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
              <p className="text-xs text-muted-foreground">{t("hero.guests")}</p>
            </div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
          >
            <Clock className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="font-semibold heading-premium">
                {BUSINESS_INFO.stats.yearsExperience}+ {t("hero.years")}
              </p>
              <p className="text-xs text-muted-foreground">{t("hero.exp")}</p>
            </div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            className="flex items-center gap-3 text-foreground glass-card px-5 py-3 rounded-xl"
          >
            <ShieldCheck className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="font-semibold heading-premium">{t("hero.private")}</p>
              <p className="text-xs text-muted-foreground">{t("hero.perBoat")}</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
