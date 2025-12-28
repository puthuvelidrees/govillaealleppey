import { useState, useEffect } from "react";
import { format } from "date-fns";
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

const timeSlots = [
  { value: "morning", label: "Morning (6:00 AM - 9:00 AM)" },
  { value: "mid-morning", label: "Mid-Morning (9:00 AM - 12:00 PM)" },
  { value: "afternoon", label: "Afternoon (12:00 PM - 3:00 PM)" },
  { value: "sunset", label: "Sunset (5:00 PM - 6:30 PM)" },
  { value: "custom", label: "Custom" },
];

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
  const [calendarOpen, setCalendarOpen] = useState(false);

  // Get the selected package details
  const packageDetails = packages.find((pkg) => pkg.name === selectedPackage);
  const minGuests = packageDetails?.minGuests || 1;
  const maxGuests = packageDetails?.maxGuests || 7;

  // Reset guests when package changes and current selection is invalid
  useEffect(() => {
    if (packageDetails) {
      const currentGuests = parseInt(guests);
      if (currentGuests < minGuests || isNaN(currentGuests)) {
        setGuests(minGuests.toString());
      }
    }
  }, [selectedPackage, minGuests, guests, packageDetails]);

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
👤 Name: ${name}${phone ? `\n📞 Phone: ${phone}` : ""}
━━━━━━━━━━━━━━━━━
Please confirm availability!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919995519860?text=${encodedMessage}`, "_blank");
    setOpen(false);
  };

  const isFormValid =
    date &&
    timeSlot &&
    selectedPackage &&
    guests &&
    name.trim() &&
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
              <Clock size={16} className="text-primary" />
              Time Slot
            </Label>
            <Select value={timeSlot} onValueChange={setTimeSlot}>
              <SelectTrigger>
                <SelectValue placeholder="Select time slot" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((slot) => (
                  <SelectItem key={slot.value} value={slot.value}>
                    {slot.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
            <Select value={selectedPackage} onValueChange={setSelectedPackage}>
              <SelectTrigger>
                <SelectValue placeholder="Select package" />
              </SelectTrigger>
              <SelectContent>
                {packages.map((pkg) => (
                  <SelectItem key={pkg.id} value={pkg.name}>
                    {pkg.name} - {pkg.price}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
            {selectedPackage === "Sunset Cruise" && (
              <p className="text-xs text-muted-foreground">
                Sunset Cruise requires minimum 2 guests
              </p>
            )}
          </div>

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
              Phone Number (Optional)
            </Label>
            <Input
              id="phone"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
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
