import { useState, useEffect } from "react";
import { format } from "date-fns";
import confetti from "canvas-confetti";
import { CalendarIcon, Clock, Users, User, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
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

// Time slots with their associated packages
const timeSlots = [
  { value: "morning", label: "☀️ Morning (6:00 AM - 9:00 AM)", suggestedPackage: "Sunrise Tour", bestFor: "Sunrise Tour" },
  { value: "mid-morning", label: "🌤️ Mid-Morning (9:00 AM - 12:00 PM)", suggestedPackage: null, bestFor: "Shikara, Village Tour" },
  { value: "afternoon", label: "☀️ Afternoon (12:00 PM - 3:00 PM)", suggestedPackage: null, bestFor: "Shikara, Full Day" },
  { value: "sunset", label: "🌅 Sunset (5:00 PM - 6:30 PM)", suggestedPackage: "Sunset Cruise", bestFor: "Sunset Cruise" },
  { value: "custom", label: "⏰ Custom", suggestedPackage: null, bestFor: null },
];

// Package to recommended time slots mapping
const packageTimeSlots: Record<string, string[]> = {
  "2-Hour Shikara Experience": ["morning", "mid-morning", "afternoon", "custom"],
  "Half Day Village Tour": ["morning", "mid-morning", "custom"],
  "Sunset Cruise": ["sunset"],
  "Full Day Backwater Adventure": ["morning", "custom"],
  "Sunrise Tour": ["morning"],
};

interface BookingModalProps {
  trigger: React.ReactNode;
  preSelectedPackage?: string;
}

export function BookingModal({ trigger, preSelectedPackage }: BookingModalProps) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState("");
  const [customTime, setCustomTime] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(preSelectedPackage || "");
  const [guests, setGuests] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [calendarOpen, setCalendarOpen] = useState(false);

  // Validate Indian mobile number
  const validatePhone = (value: string): string => {
    const cleanedPhone = value.replace(/[\s\-\(\)]/g, "");
    
    if (!cleanedPhone) {
      return "Phone number is required";
    }
    
    // Indian mobile: optional +91/91 prefix, then 10 digits starting with 6-9
    const indianMobileRegex = /^(\+91|91)?[6-9]\d{9}$/;
    
    if (!indianMobileRegex.test(cleanedPhone)) {
      return "Enter a valid 10-digit Indian mobile number";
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
  const isPerPerson = selectedPackage === "Sunset Cruise";

  // Calculate total price
  const calculateTotalPrice = () => {
    if (!packageDetails || !guests) return null;
    const numGuests = parseInt(guests) || minGuests;
    
    if (isPerPerson) {
      return { unitPrice: 600, total: 600 * numGuests, type: "per person" };
    } else {
      // Extract numeric price from string like "₹1,500"
      const priceMatch = packageDetails.price.match(/[\d,]+/);
      const price = priceMatch ? parseInt(priceMatch[0].replace(/,/g, "")) : 0;
      return { unitPrice: price, total: price, type: "per boat" };
    }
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

  // When time slot changes, auto-select the suggested package
  const handleTimeSlotChange = (value: string) => {
    setTimeSlot(value);
    const slot = timeSlots.find((s) => s.value === value);
    if (slot?.suggestedPackage && !selectedPackage) {
      setSelectedPackage(slot.suggestedPackage);
      setPackageAutoSelected(true);
      setPriceKey(prev => prev + 1);
      setTimeout(() => setPackageAutoSelected(false), 2000);
    } else if (slot?.suggestedPackage && selectedPackage) {
      // If current package doesn't match this time slot, suggest changing
      const currentPkgTimeSlots = packageTimeSlots[selectedPackage] || [];
      if (!currentPkgTimeSlots.includes(value)) {
        setSelectedPackage(slot.suggestedPackage);
        setPackageAutoSelected(true);
        setPriceKey(prev => prev + 1);
        setTimeout(() => setPackageAutoSelected(false), 2000);
      }
    }
  };

  // When package changes, auto-select the best time slot
  const handlePackageChange = (value: string) => {
    setSelectedPackage(value);
    setPriceKey(prev => prev + 1);
    const recommendedSlots = packageTimeSlots[value] || [];
    if (recommendedSlots.length > 0 && !timeSlot) {
      setTimeSlot(recommendedSlots[0]);
      setTimeAutoSelected(true);
      setTimeout(() => setTimeAutoSelected(false), 2000);
    } else if (recommendedSlots.length > 0 && !recommendedSlots.includes(timeSlot)) {
      // If current time slot doesn't work for this package, auto-select the first recommended one
      setTimeSlot(recommendedSlots[0]);
      setTimeAutoSelected(true);
      setTimeout(() => setTimeAutoSelected(false), 2000);
    }
  };

  // Get available time slots for the selected package
  const getAvailableTimeSlots = () => {
    if (!selectedPackage) return timeSlots;
    const recommended = packageTimeSlots[selectedPackage] || [];
    return timeSlots.filter((slot) => recommended.includes(slot.value) || slot.value === "custom");
  };

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setSelectedPackage(preSelectedPackage || "");
      if (preSelectedPackage) {
        const pkg = packages.find((p) => p.name === preSelectedPackage);
        if (pkg) {
          setGuests(pkg.minGuests.toString());
        }
      }
    }
  }, [open, preSelectedPackage]);

  const generateGuestOptions = () => {
    const options = [];
    for (let i = minGuests; i <= maxGuests; i++) {
      options.push(
        <SelectItem key={i} value={i.toString()}>
          {i} {i === 1 ? "Guest" : "Guests"}
        </SelectItem>
      );
    }
    return options;
  };

  const getTimeSlotLabel = () => {
    if (timeSlot === "custom") {
      return `Custom - ${customTime}`;
    }
    const slot = timeSlots.find((s) => s.value === timeSlot);
    return slot?.label || "";
  };

  const handleSubmit = () => {
    if (!date || !timeSlot || !selectedPackage || !guests || !name) {
      return;
    }

    if (timeSlot === "custom" && !customTime) {
      return;
    }

    const formattedDate = format(date, "MMMM d, yyyy");
    const timeLabel = getTimeSlotLabel();

    const message = `🛶 *GoVillage Boat Booking*
━━━━━━━━━━━━━━━━━
📦 Package: ${selectedPackage}
📅 Date: ${formattedDate}
⏰ Time: ${timeLabel}
👥 Guests: ${guests}
👤 Name: ${name}
📞 Phone: ${phone}
━━━━━━━━━━━━━━━━━
Please confirm availability!`;

    const encodedMessage = encodeURIComponent(message);
    
    // Trigger confetti celebration
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#1e7b4e', '#f5c542', '#ffffff', '#2ecc71']
    });
    
    // Second burst for extra celebration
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
    
    window.open(`https://wa.me/919995519860?text=${encodedMessage}`, "_blank");
    setOpen(false);
  };

  const isFormValid =
    date &&
    timeSlot &&
    selectedPackage &&
    guests &&
    name.trim() &&
    phone.trim() &&
    !phoneError &&
    (timeSlot !== "custom" || customTime.trim());

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">Book Your Journey</DialogTitle>
        </DialogHeader>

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
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(selectedDate) => {
                    setDate(selectedDate);
                    setCalendarOpen(false);
                  }}
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Slot */}
          <div className="space-y-2">
            <Label htmlFor="timeSlot" className="flex items-center gap-2">
              <Clock size={16} className="text-gold" />
              Time Slot
            </Label>
            <Select value={timeSlot} onValueChange={handleTimeSlotChange}>
              <SelectTrigger
                className={cn(
                  "transition-all duration-300",
                  timeAutoSelected && "animate-pulse-highlight ring-2 ring-gold"
                )}
              >
                <SelectValue placeholder="Select time slot" />
              </SelectTrigger>
              <SelectContent>
                {getAvailableTimeSlots().map((slot) => (
                  <SelectItem key={slot.value} value={slot.value} className="py-2">
                    <div className="flex flex-col">
                      <span>{slot.label}</span>
                      {slot.bestFor && (
                        <span className="text-xs text-gold">⭐ Best for: {slot.bestFor}</span>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedPackage && (
              <p className="text-xs text-muted-foreground">
                Available times for {selectedPackage}
              </p>
            )}
            {timeAutoSelected && (
              <span className="inline-flex items-center gap-1 text-xs bg-gold/20 text-gold px-2 py-1 rounded-full animate-pop-in">
                ✨ Auto-selected for your package
              </span>
            )}
          </div>

          {/* Custom Time Input */}
          {timeSlot === "custom" && (
            <div className="space-y-2">
              <Label htmlFor="customTime">Preferred Time</Label>
              <Input
                id="customTime"
                placeholder="e.g., 4:00 PM - 7:00 PM"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
              />
            </div>
          )}

          {/* Package Selection */}
          <div className="space-y-2">
            <Label htmlFor="package" className="flex items-center gap-2">
              📦 Package
            </Label>
            <Select value={selectedPackage} onValueChange={handlePackageChange}>
              <SelectTrigger
                className={cn(
                  "transition-all duration-300",
                  packageAutoSelected && "animate-pulse-highlight ring-2 ring-gold"
                )}
              >
                <SelectValue placeholder="Select package" />
              </SelectTrigger>
              <SelectContent>
                {packages.map((pkg) => {
                  const isSunsetCruise = pkg.name === "Sunset Cruise";
                  const recommendedSlot = packageTimeSlots[pkg.name]?.[0];
                  const slotInfo = timeSlots.find(s => s.value === recommendedSlot);
                  return (
                    <SelectItem key={pkg.id} value={pkg.name} className="py-2">
                      <div className="flex flex-col">
                        <span>
                          {pkg.name} - {isSunsetCruise ? "₹600/person" : pkg.price}
                        </span>
                        {slotInfo && (
                          <span className="text-xs text-muted-foreground">
                            🕐 Best in: {slotInfo.label.replace(/^[^\s]+\s/, '')}
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            {timeSlot && !selectedPackage && (
              <p className="text-xs text-gold">
                💡 Recommended packages shown for selected time
              </p>
            )}
            {packageAutoSelected && (
              <span className="inline-flex items-center gap-1 text-xs bg-gold/20 text-gold px-2 py-1 rounded-full animate-pop-in">
                ✨ Auto-selected for your time
              </span>
            )}
          </div>

          {/* Number of Guests */}
          <div className="space-y-2">
            <Label htmlFor="guests" className="flex items-center gap-2">
              <Users size={16} className="text-primary" />
              Number of Guests
            </Label>
            <Select value={guests} onValueChange={setGuests}>
              <SelectTrigger>
                <SelectValue placeholder="Select number of guests" />
              </SelectTrigger>
              <SelectContent>{generateGuestOptions()}</SelectContent>
            </Select>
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
                {isPerPerson ? (
                  <p className="text-sm text-foreground">
                    ₹{priceInfo.unitPrice.toLocaleString()}/person × {guests} guests
                  </p>
                ) : (
                  <p className="text-sm text-foreground">
                    ₹{priceInfo.unitPrice.toLocaleString()} per boat (up to {maxGuests} guests)
                  </p>
                )}
                <div className="flex items-center justify-between pt-2 border-t border-primary/10">
                  <span className="text-sm font-medium">Total:</span>
                  <span className="text-lg font-bold text-primary">
                    ₹{priceInfo.total.toLocaleString()}
                  </span>
                </div>
              </div>
              {isPerPerson && (
                <p className="text-xs text-muted-foreground mt-2">
                  ⚠️ Minimum 2 guests required
                </p>
              )}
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
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone size={16} className="text-primary" />
              Phone Number *
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="e.g., 9876543210"
              value={phone}
              onChange={handlePhoneChange}
              onBlur={() => phone.trim() && setPhoneError(validatePhone(phone))}
              className={cn(phoneError && "border-destructive focus-visible:ring-destructive")}
            />
            <p className="text-xs text-muted-foreground">
              10-digit Indian mobile (e.g., 9876543210)
            </p>
            {phoneError && (
              <p className="text-xs text-destructive flex items-center gap-1">
                ⚠️ {phoneError}
              </p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={!isFormValid}
          className="w-full bg-primary hover:bg-primary/90"
        >
          Book via WhatsApp
        </Button>
      </DialogContent>
    </Dialog>
  );
}
