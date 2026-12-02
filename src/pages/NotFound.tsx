import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  useEffect(() => {
    const previousTitle = document.title;
    const robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robotsMeta?.content ?? null;
    const createdRobotsMeta = robotsMeta ? null : document.createElement("meta");

    document.title = "Page Not Found | GoVillage Alleppey";

    if (robotsMeta) {
      robotsMeta.content = "noindex, follow";
    } else if (createdRobotsMeta) {
      createdRobotsMeta.name = "robots";
      createdRobotsMeta.content = "noindex, follow";
      document.head.appendChild(createdRobotsMeta);
    }

    return () => {
      document.title = previousTitle;
      if (robotsMeta && previousRobots !== null) {
        robotsMeta.content = previousRobots === "noindex, follow" ? "index, follow" : previousRobots;
      }
      createdRobotsMeta?.remove();
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-16">
      <div className="w-full max-w-2xl text-center">
        <p className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
          GoVillage Alleppey
        </p>
        <div className="mx-auto my-6 h-px w-16 bg-gold" />
        <p className="text-sm font-semibold text-gold">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-primary sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
          We couldn’t find that page. Return home or explore our Alleppey boat packages.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg">
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/packages">
              Browse Packages
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
