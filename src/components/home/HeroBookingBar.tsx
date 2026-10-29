import { useState } from "react";
import { Calendar, Users, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { BookingModal } from "@/components/BookingModal";

export function HeroBookingBar() {
  const [date, setDate] = useState<Date>();
  const [guests, setGuests] = useState<string>("");

  return (
    <div className="bg-background/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 md:p-6 border border-border/50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        {/* Date Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Calendar size={16} className="text-gold" />
            Check-in Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal h-12 border-border",
                  !date && "text-muted-foreground"
                )}
              >
                {date ? format(date, "PPP") : <span>Select date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(date) => date < new Date()}
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guest Count */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Users size={16} className="text-gold" />
            Number of Guests
          </label>
          <Select value={guests} onValueChange={setGuests}>
            <SelectTrigger className="h-12 border-border">
              <SelectValue placeholder="Select guests" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1-2">1-2 Guests</SelectItem>
              <SelectItem value="3-4">3-4 Guests</SelectItem>
              <SelectItem value="5-6">5-6 Guests</SelectItem>
              <SelectItem value="7-8">7-8 Guests</SelectItem>
              <SelectItem value="9+">9+ Guests</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Check Availability Button */}
        <BookingModal
          preSelectedDate={date ? format(date, "yyyy-MM-dd") : undefined}
          preSelectedGuests={guests ? parseInt(guests.split("-")[0], 10) : undefined}
          trigger={
            <Button className="h-12 bg-gold hover:bg-gold-light text-jet-black font-semibold shadow-lg w-full">
              <Search size={18} className="mr-2" />
              Check Availability
            </Button>
          }
        />
      </div>
    </div>
  );
}