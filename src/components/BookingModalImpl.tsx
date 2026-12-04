import { E, waUrl, BOARDING_POINT } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useState, useEffect, useMemo } from "react";
import { format } from "date-fns";
import confetti from "canvas-confetti";
import { CalendarIcon, Clock, Users, User, Phone, CheckCircle2, AlertCircle, Copy, Check, MessageCircle, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { foreignEquivalent } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { packages } from "@/data/packages";
import upiQrAsset from "@/assets/canara-upi-qr.webp.asset.json";
import {
  TOTAL_BOOKABLE_BOATS,
  departureTimeOptionsFor,
  formatTimeLabel,
  packageDepartureTimes,
  countConflictingBoats,
  durationForPackage,
  fetchReservations,
  createBooking,
  advanceForDuration,
  upiPayLink,
  isValidUtr,
  UPI_ID,
  UPI_PAYEE,
  type BookingReservation,
} from "@/lib/booking";

interface BookingModalProps {
  trigger: React.ReactNode;
  preSelectedPackage?: string;
  preSelectedGuests?: number;
  preSelectedDate?: string;
  /** Open immediately on mount (used when the trigger was clicked before this chunk loaded). */
  initialOpen?: boolean;
}

const FOOD_STOP_OPTIONS = [
  "No food stop needed",
  "Include Karimeen Fry & Kerala Meals Lunch Stop",
  "Include Morning Breakfast Stop",
];

interface BookingConfirmation {
  id: string;
  packageName: string;
  dateLabel: string;
  timeLabel: string;
  guests: string;
  name: string;
  phone: string;
  total: number;
  advance: number;
  utr: string;
}

export function BookingModal({ trigger, preSelectedPackage, preSelectedGuests, preSelectedDate, initialOpen = false }: BookingModalProps) {
  const [open, setOpen] = useState(initialOpen);
  const [date, setDate] = useState<Date>();
  const [departureTime, setDepartureTime] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(preSelectedPackage || "");
  const [guests, setGuests] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [checking, setChecking] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [step, setStep] = useState<"details" | "payment">("details");
  const [utr, setUtr] = useState("");
  const [upiCopied, setUpiCopied] = useState(false);
  const [foodStop, setFoodStop] = useState("");
  // Close every nested portal together, including when a Select owns focus.
  useEffect(() => {
    if (!open) return;
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setCalendarOpen(false);
      setOpen(false);
    };
    document.addEventListener("keydown", dismissOnEscape, true);
    return () => document.removeEventListener("keydown", dismissOnEscape, true);
  }, [open]);
  const downloadQr = () => {
    const a = document.createElement("a");
    a.href = upiQrAsset.url;
    a.download = "govillage-upi-qr.webp";
    a.click();
  };

  // One-tap copy of the UPI ID so mobile guests don't have to select plain text.
  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
    } catch {
      const el = document.createElement("textarea");
      el.value = UPI_ID;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setUpiCopied(true);
    setTimeout(() => setUpiCopied(false), 2000);
  };
  const [dayReservations, setDayReservations] = useState<BookingReservation[]>([]);

  // Validate Indian mobile number
  const validatePhone = (value: string): string => {
    const cleanedPhone = value.replace(/[\s\-\(\)]/g, "");

    if (!cleanedPhone) {
      return "Phone number is required";
    }

    // Indian mobile (optional +91/91/0 prefix) OR international number: + then 7–15 digits.
    const indianMobileRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    const internationalRegex = /^\+\d{7,15}$/;

    if (!indianMobileRegex.test(cleanedPhone) && !internationalRegex.test(cleanedPhone)) {
      return "Enter a 10-digit Indian mobile or an international number starting with + and country code";
    }

    return "";
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhone(value);

    if (value.trim()) {
      setPhoneError(validatePhone(value));
    } else {
      setPhoneError("");
    }
  };

  // Auto-selection animation states
  const [packageAutoSelected, setPackageAutoSelected] = useState(false);
  const [timeAutoSelected, setTimeAutoSelected] = useState(false);
  const [priceKey, setPriceKey] = useState(0);

  // Get the selected package details
  const packageDetails = packages.find((pkg) => pkg.name === selectedPackage);
  const minGuests = packageDetails?.minGuests || 1;
  const maxGuests = packageDetails?.maxGuests || 7;

  // Calculate total price (flat per-boat rate for all packages)
  const calculateTotalPrice = () => {
    if (!packageDetails || !guests) return null;

    // Extract numeric price from string like "₹1,500"
    const priceMatch = packageDetails.price.match(/[\d,]+/);
    const price = priceMatch ? parseInt(priceMatch[0].replace(/,/g, "")) : 0;
    return { unitPrice: price, total: price, type: "per boat" };
  };

  const priceInfo = calculateTotalPrice();

  // Reset guests when package changes and current selection is invalid
  useEffect(() => {
    if (packageDetails) {
      const currentGuests = parseInt(guests);
      if (currentGuests < minGuests || isNaN(currentGuests)) {
        setGuests(minGuests.toString());
      }
    }
  }, [selectedPackage, minGuests, guests, packageDetails]);


  const durationMinutes = selectedPackage ? durationForPackage(selectedPackage) : 0;
  // 8+ guest groups (stored as 12 or 20) pay a fixed token advance to lock the date.
  const isGroupBooking = guests === "12" || guests === "20";
  const GROUP_TOKEN_ADVANCE = 1250;
  const advanceAmount = isGroupBooking ? GROUP_TOKEN_ADVANCE : advanceForDuration(durationMinutes);
  const groupRateLabel = guests === "12" ? "8–12 Guests" : guests === "20" ? "13–20 Guests" : "";
  const conflictingBoats =
    date && departureTime && durationMinutes
      ? countConflictingBoats(dayReservations, format(date, "yyyy-MM-dd"), departureTime, durationMinutes)
      : 0;
  const boatsLeft = TOTAL_BOOKABLE_BOATS - conflictingBoats;

  // Live boat availability for the chosen date + time window
  const refreshAvailability = async () => {
    try {
      const rows = await fetchReservations(false);
      setDayReservations(rows);
    } catch {
      setDayReservations([]);
    }
  };

  // Recheck live availability right before confirming: true when a boat is still free.
  const recheckAvailability = async (): Promise<boolean> => {
    if (!date || !departureTime || !durationMinutes) return true;
    setChecking(true);
    let fresh: BookingReservation[] = [];
    try {
      fresh = await fetchReservations(false);
    } catch {
      fresh = [];
    }
    setDayReservations(fresh);
    setChecking(false);
    return (
      countConflictingBoats(fresh, format(date, "yyyy-MM-dd"), departureTime, durationMinutes) <
      TOTAL_BOOKABLE_BOATS
    );
  };

  useEffect(() => {
    if (!open || !date) return;
    refreshAvailability();
  }, [open, date]);

  // Departure times for the selected date and package (Sunrise/Sunset are fixed)
  const timeOptions = useMemo(
    () => departureTimeOptionsFor(date, selectedPackage),
    [date, selectedPackage]
  );

  // Clear a chosen time that is no longer offered; auto-pick when only one fits
  useEffect(() => {
    if (departureTime && !timeOptions.includes(departureTime)) {
      setDepartureTime(timeOptions.length === 1 ? timeOptions[0] : "");
    } else if (!departureTime && timeOptions.length === 1) {
      setDepartureTime(timeOptions[0]);
    }
  }, [timeOptions, departureTime]);

  // When package changes, auto-select the recommended departure time
  const handlePackageChange = (value: string) => {
    setSelectedPackage(value);
    setPriceKey(prev => prev + 1);
    const recommended = packageDepartureTimes[value];
    if (recommended) {
      setDepartureTime(recommended);
      setTimeAutoSelected(true);
      setTimeout(() => setTimeAutoSelected(false), 2000);
    }
  };

  const handleDepartureTimeChange = (value: string) => {
    setDepartureTime(value);
    setSubmitError("");
  };

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setConfirmation(null);
      setStep("details");
      setUtr("");
      setSubmitError("");
      setSelectedPackage(preSelectedPackage || "");
      setDate(preSelectedDate ? new Date(`${preSelectedDate}T00:00:00`) : undefined);
      setDepartureTime("");
      if (preSelectedPackage) {
        const pkg = packages.find((p) => p.name === preSelectedPackage);
        if (pkg) {
          const guestsToSelect = Math.min(pkg.maxGuests, Math.max(pkg.minGuests, preSelectedGuests ?? pkg.minGuests));
          setGuests(guestsToSelect.toString());
        }
      }
    }
  }, [open, preSelectedPackage, preSelectedGuests, preSelectedDate]);

  const generateGuestOptions = () => {
    const options = [];
    for (let i = minGuests; i <= Math.min(maxGuests, 7); i++) {
      options.push(
        <SelectItem key={i} value={i.toString()} className="whitespace-normal">
          {i} {i === 1 ? "Guest" : "Guests"}{i === 7 ? " (1 Private Boat - Standard Rate)" : ""}
        </SelectItem>
      );
    }
    options.push(
      <SelectItem key="8-12" value="12" className="whitespace-normal">8–12 Guests (Medium Boat / 2 Boats - Custom Group Rate)</SelectItem>,
      <SelectItem key="13-20" value="20" className="whitespace-normal">13–20 Guests (Large Family Group - Multi-Boat Rate)</SelectItem>,
    );
    return options;
  };
  const isLargeGroup = parseInt(guests, 10) >= 8;
  const guestsLabel = guests === "12" ? "8–12" : guests === "20" ? "13–20" : guests;

  // Saves a pay-at-dock reservation (no UPI) and opens WhatsApp with the full summary.
  const handleDockReservation = async () => {
    if (!date || !departureTime || !selectedPackage || !guests || !name) return;
    setSubmitting(true);
    setSubmitError("");
    const stillFree = await recheckAvailability();
    if (!stillFree) {
      setSubmitting(false);
      setSubmitError("All boats are already booked for this time slot. Please Contact +919995519860 .");
      return;
    }
    try {
      await createBooking({
        booking_date: format(date, "yyyy-MM-dd"),
        start_time: departureTime,
        duration_minutes: durationMinutes,
        package_name: selectedPackage,
        guest_name: name,
        guest_phone: phone,
        guests_count: parseInt(guests, 10),
        source: "online",
        status: "pending_international_or_dock",
        notes: `Pay at dock (Cash INR / International Transfer) | Guests: ${guestsLabel}${foodStop && foodStop !== FOOD_STOP_OPTIONS[0] ? ` | Food: ${foodStop}` : ""}`,
      });
      trackEvent("booking_submit", { package_name: selectedPackage, payment: "dock" });
      const totalINR = priceInfo?.total ?? 0;
      const fx = foreignEquivalent(totalINR);
      const msg = [
        `${E.globe} *International / Pay-at-Dock Reservation* ${E.canoe}`,
        "",
        `${E.person} *Name:* ${name}`,
        `${E.phone} *WhatsApp:* ${phone}`,
        `${E.palm} *Package:* ${selectedPackage}`,
        `${E.calendar} *Date:* ${format(date, "dd/MM/yyyy")}`,
        `${E.clock} *Time:* ${formatTimeLabel(departureTime)} - ${getEndTime()}`,
        `${E.guests} *Guests:* ${guestsLabel}${isGroupBooking ? ` (Custom Group Rate for ${groupRateLabel})` : ""}`,
        `${E.money} *Total:* ₹${totalINR.toLocaleString("en-IN")}${fx ? ` (${fx})` : ""}`,
        `${E.food} *Food Stop:* ${foodStop && foodStop !== FOOD_STOP_OPTIONS[0] ? foodStop : "None selected"}`,
        `${E.pin} *Boarding Point:* ${BOARDING_POINT}`,
        "",
        `${E.check} I will pay in Cash (INR) or International Transfer at the Pallathuruthy dock. Please confirm my slot! ${E.pray}`,
      ];
      window.open(waUrl(msg), "_blank");
      setOpen(false);
    } catch (err) {
      const m = err instanceof Error ? err.message : "";
      setSubmitError(/book|capacity|available|boat/i.test(m)
        ? "All boats are already booked for this time slot. Please Contact +919995519860 ."
        : m || "Booking could not be saved. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const getEndTime = () => {
    if (!departureTime || !durationMinutes) return "";
    const [h, m] = departureTime.split(":").map(Number);
    const end = h * 60 + m + durationMinutes;
    return formatTimeLabel(`${String(Math.floor(end / 60) % 24).padStart(2, "0")}:${String(end % 60).padStart(2, "0")}`);
  };

  // Labels are passed explicitly: the confirmation state is not yet updated
  // when the message is first built, which used to show "Date: undefined".
  const buildWhatsAppMessage = (
    bookingId: string,
    dateLabel = confirmation?.dateLabel,
    timeLabel = confirmation?.timeLabel,
    utrValue = confirmation?.utr ?? utr
  ) => {
    return waUrl([
      `${E.canoe} *GoVillage Boat Booking*`,
      "",
      `${E.palm} *Package:* ${selectedPackage}`,
      `${E.calendar} *Date:* ${dateLabel}`,
      `${E.clock} *Time:* ${timeLabel}`,
      `${E.guests} *Guests:* ${isGroupBooking ? `${groupRateLabel} (Custom Group Rate for ${groupRateLabel})` : guests}`,
      `${E.person} *Name:* ${name}`,
      `${E.phone} *WhatsApp:* ${phone}`,
      `${E.money} *Total:* ₹${(priceInfo?.total ?? 0).toLocaleString("en-IN")}`,
      `${E.card} *Advance paid:* ₹${advanceAmount.toLocaleString("en-IN")} (UTR: ${utrValue})`,
      `${E.food} *Food Stop:* ${foodStop && foodStop !== FOOD_STOP_OPTIONS[0] ? foodStop : "None selected"}`,
      `${E.pin} *Boarding Point:* ${BOARDING_POINT}`,
      "",
      `${E.hourglass} Advance paid - please verify and confirm my booking. ${E.pray}`,
    ]);
  };

  const handleSubmit = async () => {
    if (!date || !departureTime || !selectedPackage || !guests || !name || !isValidUtr(utr)) {
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    // Recheck live boat availability before confirming the booking.
    const stillFree = await recheckAvailability();
    if (!stillFree) {
      setSubmitting(false);
      setSubmitError("All boats are already booked for this time slot. Please Contact +919995519860 .");
      return;
    }

    try {
      const bookingId = await createBooking({
        booking_date: format(date, "yyyy-MM-dd"),
        start_time: departureTime,
        duration_minutes: durationMinutes,
        package_name: selectedPackage,
        guest_name: name,
        guest_phone: phone,
        guests_count: parseInt(guests, 10),
        source: "online",
        notes: `UTR: ${utr.trim()} | Advance: ₹${advanceAmount}${foodStop && foodStop !== FOOD_STOP_OPTIONS[0] ? ` | Food: ${foodStop}` : ""}`,
      });

      trackEvent("booking_submit", { package_name: selectedPackage, payment: "upi" });
      const dateLabel = format(date, "MMMM d, yyyy");
      const timeLabel = `${formatTimeLabel(departureTime)} - ${getEndTime()}`;

      setConfirmation({
        id: bookingId,
        packageName: selectedPackage,
        dateLabel,
        timeLabel,
        guests,
        name,
        phone,
        total: priceInfo?.total ?? 0,
        advance: advanceAmount,
        utr: utr.trim(),
      });

      // Trigger confetti celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#1e7b4e', '#f5c542', '#ffffff', '#2ecc71']
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#1e7b4e', '#f5c542', '#ffffff']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#1e7b4e', '#f5c542', '#ffffff']
        });
      }, 150);

      window.open(buildWhatsAppMessage(bookingId, dateLabel, timeLabel, utr.trim()), "_blank");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      setSubmitError(
        /book|capacity|available|boat/i.test(msg)
          ? "All boats are already booked for this time slot. Please Contact +919995519860 ."
          : msg || "Booking could not be saved. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isFormValid =
    date &&
    departureTime &&
    selectedPackage &&
    guests &&
    name.trim() &&
    phone.trim() &&
    !phoneError &&
    boatsLeft > 0;

  const availabilityBadge = () => {
    if (!date || !departureTime || !durationMinutes) return null;
    if (boatsLeft <= 0) {
      const waText = `Hi GoVillage, both boats are booked for ${date ? format(date, "MMMM d, yyyy") : ""} at ${formatTimeLabel(departureTime)}${selectedPackage ? ` (${selectedPackage})` : ""}. Is there any other option?`;
      return (
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 space-y-2">
          <p className="text-sm text-destructive flex items-start gap-1">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            All boats are already booked for this time slot. Please Contact +919995519860 .
          </p>
          <Button asChild size="sm" className="w-full bg-gold hover:bg-gold-light text-jet-black font-semibold">
            <a href={`https://api.whatsapp.com/send?phone=919995519860&text=${encodeURIComponent(waText)}`} target="_blank" rel="noreferrer">
              Message us on WhatsApp
            </a>
          </Button>
        </div>
      );
    }
    return (
      <p className={cn("text-xs flex items-center gap-1", boatsLeft === 1 ? "text-gold" : "text-primary")}>
        <CheckCircle2 size={14} />
        {boatsLeft === 1 ? "1 boat available for this time" : `${boatsLeft} boats available for this time`}
      </p>
    );
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { setOpen(nextOpen); if (!nextOpen) setCalendarOpen(false); }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      {open && <DialogContent className="booking-surface sm:max-w-[425px] max-h-[90vh] overflow-y-auto data-[state=open]:animate-none" onEscapeKeyDown={() => { setCalendarOpen(false); setOpen(false); }} aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle className="text-xl font-display">
            {confirmation ? "Payment Submitted" : step === "payment" ? "Pay Advance" : "Book Your Journey"}
          </DialogTitle>
        </DialogHeader>

        {confirmation ? (
          <div className="grid gap-4 py-4">
            <div className="flex flex-col items-center text-center gap-3 py-4">
              <CheckCircle2 className="w-16 h-16 text-primary" />
              <p className="text-2xl font-display font-bold text-primary">
                Awaiting Verification
              </p>
              <p className="text-sm text-muted-foreground">
                Your slot is held. Your booking ID will be issued once we verify the advance in our bank. Check anytime on the{" "}
                <a href="/booking-status" className="underline text-primary">Booking Status</a> page using your phone number and UTR.
              </p>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Package</span>
                <span className="text-sm font-medium">{confirmation.packageName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Date</span>
                <span className="text-sm font-medium">{confirmation.dateLabel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Time</span>
                <span className="text-sm font-medium">{confirmation.timeLabel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Guests</span>
                <span className="text-sm font-medium">{confirmation.guests}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-primary/10">
                <span className="text-sm font-medium">Total</span>
                <span className="text-lg font-bold text-primary">
                  ₹{confirmation.total.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Advance paid (UTR {confirmation.utr})</span>
                <span className="text-sm font-medium">₹{confirmation.advance.toLocaleString()}</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Status: Pending payment verification. Send your payment screenshot on WhatsApp for faster confirmation.
            </p>

            <div className="flex flex-col gap-2">
              <Button asChild className="bg-gold hover:bg-gold-light text-jet-black font-semibold">
                <a href={buildWhatsAppMessage(confirmation.id)} target="_blank" rel="noreferrer">
                  Send Payment Details on WhatsApp
                </a>
              </Button>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        ) : step === "payment" ? (
          <div className="grid gap-4 py-4">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-1 text-sm">
              <p className="font-medium text-primary">{selectedPackage}</p>
              <p className="text-muted-foreground">
                {date && format(date, "MMMM d, yyyy")} · {departureTime && formatTimeLabel(departureTime)} · {guests} guests
              </p>
              {isGroupBooking ? (
                <>
                  <p className="pt-2">
                    Advance to pay now: <span className="text-lg font-bold text-primary">₹1,250 Token Advance</span>{" "}
                    <span className="text-xs text-muted-foreground">(to lock your group date)</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Remaining group balance (as per confirmed 8+ guest boat size) payable at the dock.
                  </p>
                </>
              ) : (
                <>
                  <p className="pt-2">
                    Advance to pay now: <span className="text-lg font-bold text-primary">₹{advanceAmount.toLocaleString()}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Balance ₹{((priceInfo?.total ?? 0) - advanceAmount).toLocaleString()} payable at the dock.
                  </p>
                </>
              )}
            </div>

            <div className="p-4 rounded-lg border-2 border-gold/50 bg-gold/5 space-y-2">
              <p className="font-display font-semibold text-foreground">🌍 International Tourist or Don't Have Indian UPI?</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No problem! You can lock your private boat slot right now via WhatsApp and pay in Cash (INR) or International Transfer upon arrival at our Pallathuruthy dock.
              </p>
              <Button
                type="button"
                onClick={handleDockReservation}
                disabled={submitting}
                className="w-full h-auto py-2.5 whitespace-normal bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm"
              >
                {submitting ? "Saving..." : "🌍 Confirm International / Pay-at-Dock Reservation on WhatsApp →"}
              </Button>
            </div>
            <p className="text-center text-xs text-muted-foreground">— or pay the advance with Indian UPI —</p>


            <div className="flex flex-col items-center gap-2">
              <div className="p-2 bg-white border border-border rounded-lg">
                <img
                  src={upiQrAsset.url}
                  alt="Scan to pay GoVillage advance via UPI"
                  width={220}
                  height={220}
                  loading="lazy"
                  decoding="async"
                  className="w-[220px] h-auto"
                />
              </div>
              <Button type="button" variant="outline" size="sm" className="h-8" onClick={downloadQr}>
                <Download size={14} className="mr-1" /> Download / Save QR Code
              </Button>
              <p className="text-[11px] text-muted-foreground text-center">Then open GPay / PhonePe / Paytm → Scan → upload from Gallery</p>
              <div className="flex items-center gap-2">
                <p className="text-sm">UPI ID: <span className="font-mono font-medium">{UPI_ID}</span> ({UPI_PAYEE})</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 shrink-0"
                  onClick={copyUpiId}
                  aria-label="Copy UPI ID"
                >
                  {upiCopied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                  {upiCopied ? "Copied" : "Copy UPI ID"}
                </Button>
              </div>
              <Button asChild size="sm" className="sm:hidden w-full bg-gold hover:bg-gold-light text-jet-black font-semibold shadow-lg">
                <a href={upiPayLink(advanceAmount, "GoVillage boat advance")}>Open GPay / UPI App to Pay ₹{advanceAmount.toLocaleString()}</a>
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="utr">UPI Transaction ID (UTR, 12 digits)</Label>
              <Input
                id="utr"
                inputMode="numeric"
                maxLength={12}
                placeholder="e.g., 412345678901"
                value={utr}
                onChange={(e) => setUtr(e.target.value.replace(/\D/g, ""))}
              />
              <p className="text-xs text-muted-foreground">
                Find it in your GPay / PhonePe / Paytm payment details after paying.
              </p>
            </div>

            {submitError && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 space-y-2">
                <p className="text-xs text-destructive flex items-start gap-1">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  {submitError}
                </p>
                {/book|capacity|available|boat/i.test(submitError) && date && departureTime && (
                  <Button asChild size="sm" className="w-full bg-gold hover:bg-gold-light text-jet-black font-semibold">
                    <a
                      href={`https://api.whatsapp.com/send?phone=919995519860&text=${encodeURIComponent(
                        `Hi GoVillage, all boats are booked for ${format(date, "MMMM d, yyyy")} at ${formatTimeLabel(departureTime)}${selectedPackage ? ` (${selectedPackage})` : ""}. Is there any other option?`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Message us on WhatsApp
                    </a>
                  </Button>
                )}
              </div>
            )}

            <BookingConfidence />
            <Button
              onClick={handleSubmit}
              disabled={!isValidUtr(utr) || submitting}
              className="w-full bg-gold hover:bg-gold-light text-jet-black font-semibold shadow-lg"
            >
              {submitting ? "Submitting..." : "I've Paid — Submit Booking"}
            </Button>
            <Button asChild variant="outline" className="w-full h-auto py-2.5 border-primary/40 text-primary hover:bg-primary/5">
              <a
                href={waUrl([
                  `${E.camera} *Payment Screenshot - UPI Advance*`,
                  "",
                  "Hi GoVillage, I've paid the advance but can't find my 12-digit UTR. Sending my payment screenshot here.",
                  "",
                  `${E.person} *Name:* ${name}`,
                  `${E.phone} *WhatsApp:* ${phone}`,
                  `${E.palm} *Package:* ${selectedPackage}`,
                  `${E.calendar} *Date:* ${date ? format(date, "dd/MM/yyyy") : ""}`,
                  `${E.clock} *Time:* ${departureTime ? formatTimeLabel(departureTime) : ""}`,
                  `${E.guests} *Guests:* ${isGroupBooking ? groupRateLabel : guests}`,
                  `${E.card} *Advance:* ₹${advanceAmount.toLocaleString("en-IN")}`,
                  `${E.food} *Food Stop:* ${foodStop && foodStop !== FOOD_STOP_OPTIONS[0] ? foodStop : "None selected"}`,
                  "",
                  `${E.check} Please verify and confirm my slot. ${E.pray}`,
                ])}
                target="_blank"
                rel="noreferrer"
                className="whitespace-normal text-left text-xs leading-snug flex items-start gap-2"
              >
                <MessageCircle size={16} className="mt-0.5 shrink-0" />
                <span>
                  <span className="font-semibold">Paid but can't find UTR?</span>
                  <br />
                  Send Payment Screenshot on WhatsApp →
                </span>
              </a>
            </Button>
            <Button variant="ghost" onClick={() => { setStep("details"); setSubmitError(""); }}>
              Back
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 py-4">
            {/* Date Picker */}
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <CalendarIcon size={16} className="text-primary" />
                Select Date
              </Label>
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id="date"
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal bg-background text-foreground",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="booking-surface booking-menu w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(selectedDate) => {
                      setDate(selectedDate);
                      setSubmitError("");
                      setCalendarOpen(false);
                    }}
                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Departure Time */}
            <div className="space-y-2">
              <Label htmlFor="departureTime" className="flex items-center gap-2">
                <Clock size={16} className="text-gold" />
                Departure Time
              </Label>
              <Select value={departureTime} onValueChange={handleDepartureTimeChange}>
                <SelectTrigger
                  id="departureTime"
                  className={cn(
                    "transition-all duration-300",
                    timeAutoSelected && "animate-pulse-highlight ring-2 ring-gold"
                  )}
                >
                  <SelectValue placeholder="Select departure time" />
                </SelectTrigger>
                <SelectContent className="booking-surface booking-menu">
                  {timeOptions.map((time) => (
                    <SelectItem key={time} value={time} className="py-2">
                      {formatTimeLabel(time)}
                      {durationMinutes > 0 && (
                        <span className="text-xs text-muted-foreground"> — ends {(() => {
                          const [h, m] = time.split(":").map(Number);
                          const end = h * 60 + m + durationMinutes;
                          return formatTimeLabel(`${String(Math.floor(end / 60) % 24).padStart(2, "0")}:${String(end % 60).padStart(2, "0")}`);
                        })()}</span>
                      )}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {timeAutoSelected && (
                <span className="inline-flex items-center gap-1 text-xs bg-gold/20 text-gold px-2 py-1 rounded-full animate-pop-in">
                  ✨ Auto-selected for your package
                </span>
              )}
            </div>

            {/* Package Selection */}
            <div className="space-y-2">
              <Label htmlFor="package" className="flex items-center gap-2">
                📦 Package
              </Label>
              <Select value={selectedPackage} onValueChange={handlePackageChange}>
                <SelectTrigger
                  id="package"
                  className={cn(
                    "h-auto min-h-10 py-2 text-left [&>span]:line-clamp-none [&>span]:whitespace-normal",
                    "transition-all duration-300",
                    packageAutoSelected && "animate-pulse-highlight ring-2 ring-gold"
                  )}
                >
                  <SelectValue placeholder="Select package" />
                </SelectTrigger>
                <SelectContent className="booking-surface booking-menu max-w-[calc(100vw-2rem)]">
                  {packages.map((pkg) => (
                    <SelectItem key={pkg.id} value={pkg.name} className="py-2 focus:bg-secondary focus:text-foreground">
                      <div className="flex flex-col gap-0.5 whitespace-normal text-left leading-snug min-w-0">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-2 font-medium">
                          <span className="min-w-0 break-words">{pkg.name}</span>
                          <span className="shrink-0 text-foreground font-semibold">
                            {pkg.price}
                            {foreignEquivalent(pkg.price) && (
                              <span className="ml-1 text-[11px] font-normal text-muted-foreground">({foreignEquivalent(pkg.price)})</span>
                            )}
                          </span>
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {pkg.priceNote} · 🕐 {pkg.duration}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Live Availability */}
            {availabilityBadge()}

            {/* Number of Guests */}
            <div className="space-y-2">
              <Label htmlFor="guests" className="flex items-center gap-2">
                <Users size={16} className="text-primary" />
                Number of Guests
              </Label>
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger id="guests" className="h-auto min-h-10 whitespace-normal text-left">
                  <SelectValue placeholder="Select number of guests" />
                </SelectTrigger>
                <SelectContent className="booking-surface booking-menu max-w-[calc(100vw-2rem)]">{generateGuestOptions()}</SelectContent>
              </Select>
              {isLargeGroup && (
                <p className="text-xs p-3 rounded-lg bg-gold/10 border border-gold/30 text-foreground leading-relaxed">
                  For 8+ guests, we provide a larger Shikara or 2 private boats cruising together! Lock your date now and our team will confirm the best group rate on WhatsApp.
                </p>
              )}
            </div>

            {/* Dynamic Price Calculator */}
            {priceInfo && selectedPackage && (
              <div
                key={priceKey}
                className="p-4 bg-primary/5 border border-primary/20 rounded-lg animate-slide-in-up"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-primary">💰 Price Summary</p>
                  <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                    {priceInfo.type}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-foreground">
                    ₹{priceInfo.unitPrice.toLocaleString()} per boat (up to 7 guests)
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-primary/10">
                    <span className="text-sm font-medium">Total:</span>
                    <span className="text-lg font-bold text-primary">
                      ₹{priceInfo.total.toLocaleString()}
                      {foreignEquivalent(priceInfo.total) && (
                        <span className="ml-1 text-xs font-normal text-muted-foreground">({foreignEquivalent(priceInfo.total)})</span>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Customer Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User size={16} className="text-primary" />
                Your Name
              </Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-start gap-2 leading-snug">
                <Phone size={16} className="text-primary mt-0.5 shrink-0" />
                WhatsApp Number (For Instant Ticket &amp; Boarding Location Pin) *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="e.g., +91 98765 43210 or +44 7911 123456 (WhatsApp)"
                value={phone}
                onChange={handlePhoneChange}
                onBlur={() => phone.trim() && setPhoneError(validatePhone(phone))}
                className={cn(phoneError && "border-destructive focus-visible:ring-destructive")}
              />
              <p className="text-xs text-muted-foreground">
                Indian &amp; International WhatsApp numbers accepted
              </p>
              {phoneError && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  ⚠️ {phoneError}
                </p>
              )}
            </div>

            {/* Food stop preference */}
            <div className="space-y-2">
              <Label>Special Requests / Food Stop Preference (Optional)</Label>
              <Select value={foodStop} onValueChange={setFoodStop}>
                <SelectTrigger className="h-auto min-h-10 whitespace-normal text-left">
                  <SelectValue placeholder="No food stop needed" />
                </SelectTrigger>
                <SelectContent className="booking-surface booking-menu max-w-[calc(100vw-2rem)]">
                  {FOOD_STOP_OPTIONS.map((o) => (
                    <SelectItem key={o} value={o} className="whitespace-normal">{o}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {submitError && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 space-y-2">
                <p className="text-xs text-destructive flex items-start gap-1">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  {submitError}
                </p>
                {/book|capacity|available|boat/i.test(submitError) && date && departureTime && (
                  <Button asChild size="sm" className="w-full bg-gold hover:bg-gold-light text-jet-black font-semibold">
                    <a
                      href={`https://api.whatsapp.com/send?phone=919995519860&text=${encodeURIComponent(
                        `Hi GoVillage, both boats are booked for ${format(date, "MMMM d, yyyy")} at ${formatTimeLabel(departureTime)}${selectedPackage ? ` (${selectedPackage})` : ""}. Is there any other option?`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Message us on WhatsApp
                    </a>
                  </Button>
                )}
              </div>
            )}
          </div>
        )}

        {!confirmation && step === "details" && (
          <>
          <BookingConfidence />
          <Button
            onClick={async () => {
              setSubmitError("");
              // Recheck live availability before showing the payment step.
              const stillFree = await recheckAvailability();
              if (!stillFree) {
                setSubmitError("All boats are already booked for this time slot. Please Contact +919995519860 .");
                return;
              }
              setStep("payment");
            }}
            disabled={!isFormValid || submitting || checking}
            className="w-full bg-gold hover:bg-gold-light text-jet-black font-semibold shadow-lg"
          >
            {checking ? "Checking availability…" : "Continue to Pay Advance"}
          </Button>
          </>
        )}
      </DialogContent>}
    </Dialog>
  );
}

function BookingConfidence() {
  return (
    <ul aria-label="Booking confidence" className="flex flex-wrap justify-center gap-x-3 gap-y-2 border-t border-border pt-3 text-center text-[11px] leading-relaxed text-primary">
      <li>🔒 100% Private Boat</li>
      <li>🔄 Free Rescheduling</li>
      <li>✅ Direct Local Owner (Zero Commission)</li>
    </ul>
  );
}
