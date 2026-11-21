import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { PageTransition } from "./PageTransition";
import HomePage from "@/pages/HomePage";
const GalleryPage = lazy(() => import("@/pages/GalleryPage"));
const PackagesPage = lazy(() => import("@/pages/PackagesPage"));
const PackageDetailPage = lazy(() => import("@/pages/PackageDetailPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const PolicyPrivacy = lazy(() => import("@/pages/policies/PolicyPages").then((m) => ({ default: m.PrivacyPage })));
const PolicyTerms = lazy(() => import("@/pages/policies/PolicyPages").then((m) => ({ default: m.TermsPage })));
const PolicyCancellation = lazy(() => import("@/pages/policies/PolicyPages").then((m) => ({ default: m.CancellationPage })));
const NotFound = lazy(() => import("@/pages/NotFound"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogPostPage = lazy(() => import("@/pages/BlogPostPage"));
const BookingStatusPage = lazy(() => import("@/pages/BookingStatusPage"));
const ReservedPage = lazy(() => import("@/pages/ReservedPage"));
const SunriseLandingPage = lazy(() => import("@/pages/landing/SunriseLandingPage"));
const SunsetLandingPage = lazy(() => import("@/pages/landing/SunsetLandingPage"));
const CanalVillageLandingPage = lazy(() => import("@/pages/landing/CanalVillageLandingPage"));
const ShikaraVsHouseboatPage = lazy(() => import("@/pages/landing/ShikaraVsHouseboatPage"));

export function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={null}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/gallery"
            element={
              <PageTransition>
                <GalleryPage />
              </PageTransition>
            }
          />
          <Route
            path="/packages"
            element={
              <PageTransition>
                <PackagesPage />
              </PageTransition>
            }
          />
          <Route
            path="/packages/:slug"
            element={
              <PageTransition>
                <PackageDetailPage />
              </PageTransition>
            }
          />
          <Route path="/privacy-policy" element={<PageTransition><PolicyPrivacy /></PageTransition>} />
          <Route path="/terms" element={<PageTransition><PolicyTerms /></PageTransition>} />
          <Route path="/cancellation-policy" element={<PageTransition><PolicyCancellation /></PageTransition>} />
          <Route
            path="/about"
            element={
              <PageTransition>
                <AboutPage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <ContactPage />
              </PageTransition>
            }
          />
          <Route
            path="/blog"
            element={
              <PageTransition>
                <BlogPage />
              </PageTransition>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <PageTransition>
                <BlogPostPage />
              </PageTransition>
            }
          />
          <Route
            path="/reserved"
            element={
              <PageTransition>
                <ReservedPage />
              </PageTransition>
            }
          />
          <Route
            path="/alleppey-sunrise-shikara-ride"
            element={
              <PageTransition>
                <SunriseLandingPage />
              </PageTransition>
            }
          />
          <Route
            path="/alleppey-sunset-boat-cruise"
            element={
              <PageTransition>
                <SunsetLandingPage />
              </PageTransition>
            }
          />
          <Route
            path="/kuttanadu-narrow-canal-village-tour"
            element={
              <PageTransition>
                <CanalVillageLandingPage />
              </PageTransition>
            }
          />
          <Route
            path="/shikara-vs-houseboat-alleppey-price-guide"
            element={
              <PageTransition>
                <ShikaraVsHouseboatPage />
              </PageTransition>
            }
          />
          <Route
            path="/booking-status"
            element={
              <PageTransition>
                <BookingStatusPage />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
