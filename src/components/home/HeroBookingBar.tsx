import { E, waUrl } from "@/lib/whatsapp";
import { lazy, Suspense, useState } from "react";
import { Calendar, Users, Sailboat, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// Calendar (react-day-picker) loads only when the date popover opens.
const CalendarComponent = lazy(() => import("@/components/ui/calendar").then((m) => ({ default: m.Calendar })));
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { packages } from "@/data/packages";
import { BUSINESS_INFO } from "@/lib/businessInfo";
import { useLang } from "@/lib/i18n";

export function HeroBookingBar() {
  const [date, setDate] = useState<Date>();
  const [guests, setGuests] = useState<string>("");
  const [pkg, setPkg] = useState<string>("");
  const { t } = useLang();

  // Opens WhatsApp with a pre-filled availability enquiry.
  const whatsappUrl = () => {
    const packageLabel = pkg || "a Shikara tour";
    const dateLabel = date ? format(date, "dd/MM/yyyy") : "a flexible date";
    const guestLabel = guests ? `${guests} guests` : "our group";
    return waUrl([
      `${E.canoe} *Availability Check - GoVillage Shikara*`,
      "",
      `${E.palm} *Package:* ${packageLabel}`,
      `${E.calendar} *Date:* ${dateLabel}`,
      `${E.guests} *Guests:* ${guestLabel}`,
      "",
      `Hi GoVillage, is a boat free for this? ${E.pray}`,
    ]);
  };

  return (
    <div className="bg-background/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 md:p-6 border border-border/50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        {/* Package Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Sailboat size={16} className="text-gold" />
            {t("bar.package")}
          </label>
          <Select value={pkg} onValueChange={setPkg}>
            <SelectTrigger className="h-12 border-border">
              <SelectValue placeholder={t("bar.selectPackage")} />
            </SelectTrigger>
            <SelectContent>
              {packages.map((p) => (
                <SelectItem key={p.slug} value={p.name}>
                  {p.name} ({p.duration})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Calendar size={16} className="text-gold" />
            {t("bar.date")}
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
                {date ? format(date, "PPP") : <span>{t("bar.selectDate")}</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Suspense fallback={<div className="h-[300px] w-[280px]" />}>
              <CalendarComponent
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(date) => date < new Date()}
                className={cn("p-3 pointer-events-auto")}
              />
              </Suspense>
            </PopoverContent>
          </Popover>
        </div>

        {/* Guest Count */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Users size={16} className="text-gold" />
            {t("bar.guests")}
          </label>
          <Select value={guests} onValueChange={setGuests}>
            <SelectTrigger className="h-12 border-border">
              <SelectValue placeholder={t("bar.selectGuests")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1-2">1-2 {t("bar.guestsUnit")}</SelectItem>
              <SelectItem value="3-4">3-4 {t("bar.guestsUnit")}</SelectItem>
              <SelectItem value="5-6">5-6 {t("bar.guestsUnit")}</SelectItem>
              <SelectItem value="7-8">7-8 {t("bar.guestsUnit")}</SelectItem>
              <SelectItem value="9+">9+ {t("bar.guestsUnit")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Check Availability → WhatsApp */}
        <Button asChild className="h-12 bg-gold hover:bg-gold-light text-jet-black font-semibold shadow-lg w-full">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} className="mr-2" />
            {t("bar.check")}
          </a>
        </Button>
      </div>
    </div>
  );
}
