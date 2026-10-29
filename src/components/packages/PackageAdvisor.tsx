import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Camera, Clock3, Compass, LoaderCircle, Sun, Users, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BookingModal } from "@/components/BookingModal";
import { packages } from "@/data/packages";
import { supabase } from "@/integrations/supabase/client";

const interestOptions = [
  { value: "village-life", label: "Village life", icon: Compass },
  { value: "photography", label: "Photography", icon: Camera },
  { value: "sunset", label: "Sunset views", icon: Sun },
  { value: "quiet-canals", label: "Quiet canals", icon: Waves },
  { value: "short-ride", label: "A short ride", icon: Clock3 },
] as const;

type Interest = (typeof interestOptions)[number]["value"];
type Recommendation = { packageSlug: string; reason: string };

function getTodayDate() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

async function readFunctionError(error: { message: string; context?: unknown }) {
  if (error.context instanceof Response) {
    try {
      const body: unknown = await error.context.clone().json();
      if (typeof body === "object" && body !== null && "error" in body && typeof body.error === "string") {
        return body.error;
      }
    } catch {
      // Use the safe SDK error message when no JSON error body is available.
    }
  }
  return error.message || "We couldn’t create a recommendation. Please try again.";
}

export function PackageAdvisor() {
  const [travelDate, setTravelDate] = useState(getTodayDate);
  const [guestCount, setGuestCount] = useState("2");
  const [interests, setInterests] = useState<Interest[]>([]);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedPackage = packages.find((pkg) => pkg.slug === recommendation?.packageSlug);

  const toggleInterest = (interest: Interest) => {
    setRecommendation(null);
    setInterests((current) => current.includes(interest)
      ? current.filter((item) => item !== interest)
      : [...current, interest]);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!travelDate || interests.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");
    setRecommendation(null);

    try {
      const { data, error } = await supabase.functions.invoke("recommend-package", {
        body: {
          travelDate,
          guestCount: Number(guestCount),
          interests,
        },
      });

      if (error) {
        setErrorMessage(await readFunctionError(error));
        return;
      }

      const result = data as Recommendation | null;
      if (!result || typeof result.packageSlug !== "string" || typeof result.reason !== "string") {
        setErrorMessage("We couldn’t create a recommendation just now. Please try again.");
        return;
      }

      if (!packages.some((pkg) => pkg.slug === result.packageSlug)) {
        setErrorMessage("We couldn’t match that recommendation to a listed package. Please try again.");
        return;
      }
      setRecommendation({ packageSlug: result.packageSlug, reason: result.reason });
    } catch {
      setErrorMessage("We couldn’t connect to the recommendation service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-secondary/40 py-16 md:py-20" aria-labelledby="package-advisor-title">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold">Plan your backwater visit</p>
            <h2 id="package-advisor-title" className="heading-display text-3xl text-foreground md:text-4xl">
              Find the right boat tour
            </h2>
            <p className="body-refined mx-auto mt-4 max-w-2xl text-muted-foreground">
              Share your travel date, group size, and what you enjoy. We’ll suggest a package that fits.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 rounded-lg border border-border bg-card p-5 shadow-soft md:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="advisor-date" className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-gold" /> Travel date
                </Label>
                <Input
                  id="advisor-date"
                  type="date"
                  min={getTodayDate()}
                  value={travelDate}
                  onChange={(event) => {
                    setTravelDate(event.target.value);
                    setRecommendation(null);
                  }}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="advisor-guests" className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-gold" /> People in your group
                </Label>
                <Select value={guestCount} onValueChange={(value) => {
                  setGuestCount(value);
                  setRecommendation(null);
                }}>
                  <SelectTrigger id="advisor-guests" aria-label="People in your group">
                    <SelectValue placeholder="Choose group size" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 7 }, (_, index) => index + 1).map((count) => (
                      <SelectItem key={count} value={String(count)}>
                        {count} {count === 1 ? "person" : "people"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <fieldset className="space-y-3">
              <legend className="text-sm font-medium">What are you interested in?</legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {interestOptions.map(({ value, label, icon: Icon }) => (
                  <label
                    key={value}
                    htmlFor={`advisor-interest-${value}`}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-border bg-background px-3 py-3 transition-colors hover:border-gold/60"
                  >
                    <Checkbox
                      id={`advisor-interest-${value}`}
                      checked={interests.includes(value)}
                      onCheckedChange={() => toggleInterest(value)}
                    />
                    <Icon className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span className="text-sm text-foreground">{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">Choose at least one interest to get a suggestion.</p>
              <Button type="submit" variant="gold" disabled={isSubmitting || interests.length === 0} className="w-full sm:w-auto">
                {isSubmitting ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Compass aria-hidden="true" />}
                {isSubmitting ? "Finding a match…" : "Suggest a package"}
              </Button>
            </div>
          </form>

          {errorMessage && (
            <div role="alert" className="mt-5 rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
              {errorMessage}
            </div>
          )}

          {selectedPackage && recommendation && (
            <div aria-live="polite" className="mt-6 rounded-lg border border-gold/40 bg-card p-5 shadow-soft md:p-7">
              <p className="mb-2 text-sm font-medium uppercase tracking-wide text-gold">Your suggested tour</p>
              <h3 className="heading-premium text-2xl text-foreground">{selectedPackage.name}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-gold" />{selectedPackage.duration}</span>
                <span className="font-semibold text-foreground">{selectedPackage.price} per boat</span>
                <span>{selectedPackage.minGuests === 2 ? "Minimum 2 people" : `Up to ${selectedPackage.maxGuests} people`}</span>
              </div>
              <p className="body-refined mt-4 text-muted-foreground">{recommendation.reason}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                We’ll confirm availability for {travelDate} when you contact us to book.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <BookingModal
                  preSelectedPackage={selectedPackage.name}
                  preSelectedGuests={Number(guestCount)}
                  preSelectedDate={travelDate}
                  trigger={<Button variant="gold">Book this tour</Button>}
                />
                <Button variant="outline" asChild>
                  <Link to={`/packages/${selectedPackage.slug}`}>View tour details</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}