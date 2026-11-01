import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ContactFAB } from "./ContactFAB";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { RouteCanonical } from "./RouteCanonical";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <RouteCanonical />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <ScrollToTop />
      <ContactFAB />
    </div>
  );
}
