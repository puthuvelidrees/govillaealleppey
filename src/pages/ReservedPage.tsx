import { useCallback, useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { CalendarPlus, LogOut, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import "@lovable.dev/cloud-auth-js/styles.css";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { packages } from "@/data/packages";
import { Layout } from "@/components/layout/Layout";
import {
  departureTimeOptionsFor,
  durationForPackage,
  countConflictingBoats,
  minutesOfDay,
  TOTAL_BOOKABLE_BOATS,
  createBooking,
  fetchReservations,
  formatTimeLabel,
  shortBookingId,
  isTestBooking,
  setBookingStatus,
  rescheduleBooking,
  buildRescheduleWhatsAppUrl,
  buildConfirmationWhatsAppUrl,
  buildReminderWhatsAppUrl,
  isTomorrowIST,
  type BookingReservation,
} from "@/lib/booking";

const sourceLabels: Record<string, string> = {
  "online": "Online",
  "walk-in": "Walk-in",
  "phone": "Phone",
  "google-form": "Google Form",
};

const statusLabels: Record<string, string> = {
  confirmed: "Confirmed",
  pending: "Pending",
  cancelled: "Cancelled",
};

export default function ReservedPage() {
  const { toast } = useToast();
  const [reservations, setReservations] = useState<BookingReservation[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const user = session?.user;
      setSignedIn(!!user);
      if (!user) { setIsAdmin(false); return; }
      const { data } = await supabase.rpc("is_admin");
      setIsAdmin(data === true);
    };
    check();
    const { data: sub } = supabase.auth.onAuthStateChange(() => { setTimeout(check, 0); });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => { if (reservations !== null) load(); }, [isAdmin]); // eslint-disable-line react-hooks/exhaustive-deps

  const signIn = async (provider: "google" | "lovable") => {
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/reserved` });
    if (result.error) toast({ title: "Sign-in failed", description: String(result.error.message ?? result.error), variant: "destructive" });
  };

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const rows = await fetchReservations(isAdmin);
      setReservations(rows);
    } catch {
      setLoadError("Reservations could not be loaded. Please refresh the page.");
    }
  }, [isAdmin]);

  useEffect(() => {
    load();
  }, [load]);

  const today = format(new Date(), "yyyy-MM-dd");

  const { upcoming, past } = useMemo(() => {
    const rows = reservations ?? [];
    const active = rows.filter((r) => r.status !== "cancelled");
    return {
      upcoming: active.filter((r) => r.booking_date >= today),
      past: active.filter((r) => r.booking_date < today).reverse(),
    };
  }, [reservations, today]);

  return (
    <Layout>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-2">
                Reservations
              </p>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-primary heading-display mb-3">
                Booking Reservations
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Live list of every confirmed boat booking — online, walk-in and phone
                reservations included.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline" onClick={load} className="gap-2">
                <RefreshCw size={16} />
                Refresh
              </Button>
              {signedIn && (
                <Button variant="ghost" onClick={() => supabase.auth.signOut()} className="gap-2">
                  <LogOut size={16} /> Sign out
                </Button>
              )}
              {!isAdmin && !signedIn && (
                <>
                  <Button variant="outline" onClick={() => signIn("google")}>Admin sign in with Google</Button>
                  <button type="button" className="lovable-auth-button" onClick={() => signIn("lovable")}>Sign in with Lovable</button>
                </>
              )}
              {isAdmin && <AddBookingDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                saving={saving}
                onSaved={() => {
                  setDialogOpen(false);
                  toast({
                    title: "Booking added",
                    description: "The reservation has been saved to the booking sheet.",
                  });
                  load();
                }}
                onSavingChange={setSaving}
                onError={(message) =>
                  toast({
                    title: "Could not add booking",
                    description: message,
                    variant: "destructive",
                  })
                }
              />}
            </div>
          </div>

          {signedIn && !isAdmin && (
            <p className="text-destructive text-sm mb-6">This account is not an admin. Sign out and sign in with the admin email.</p>
          )}

          {loadError && (
            <p className="text-destructive text-sm mb-6">{loadError}</p>
          )}

          {reservations === null && !loadError && (
            <p className="text-muted-foreground text-sm">Loading reservations…</p>
          )}

          {reservations !== null && (
            <>
              <SlotAvailability reservations={reservations} />

              <div className="mt-12">
              <ReservationTable title="Upcoming Bookings" rows={upcoming} emptyText="No upcoming bookings yet." admin={isAdmin} onConfirm={async (id) => {
                try {
                  await setBookingStatus(id, "confirmed");
                  toast({ title: "Booking confirmed" });
                  load();
                } catch (e) {
                  toast({ title: "Could not confirm", description: e instanceof Error ? e.message : "", variant: "destructive" });
                }
              }} onCancel={async (id) => {
                if (!window.confirm("Cancel this booking? The boat slot will open again.")) return;
                try {
                  await setBookingStatus(id, "cancelled");
                  toast({ title: "Booking cancelled" });
                  load();
                } catch (e) {
                  toast({ title: "Could not cancel", description: e instanceof Error ? e.message : "", variant: "destructive" });
                }
              }} onRescheduled={load} />
              </div>

            </>
          )}
        </div>
      </section>
    </Layout>
  );
}

function SlotAvailability({ reservations }: { reservations: BookingReservation[] }) {
  const [day, setDay] = useState<Date>(new Date());
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const dateStr = format(day, "yyyy-MM-dd");
  const times = useMemo(() => departureTimeOptionsFor(day), [day]);
  const now = new Date();
  const isToday = dateStr === format(now, "yyyy-MM-dd");
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return (
    <div className="rounded-2xl border border-border bg-card p-5 md:p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-display font-semibold text-primary">Check Free Slots</h2>
          <p className="text-muted-foreground text-sm mt-1">
            We run 3 boats at the same time. Pick a date to see which departure times are still open.
          </p>
        </div>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="gap-2">
              <CalendarPlus size={16} /> {format(day, "PPP")}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={day}
              onSelect={(d) => { if (d) { setDay(d); setOpen(false); } }}
              disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-primary" /> Free (3 boats)</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-gold" /> 1 boat left</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-destructive" /> Full</span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-2">
        {times.map((t) => {
          const passed = isToday && minutesOfDay(t) <= nowMinutes;
          // A 1-hour cruise starting at this time
          const taken = countConflictingBoats(reservations, dateStr, t, 60);
          const left = Math.max(0, TOTAL_BOOKABLE_BOATS - taken);
          const cls = passed
            ? "border-border text-muted-foreground opacity-50"
            : left === 0
              ? "border-destructive/40 bg-destructive/10 text-destructive"
              : left === 1
                ? "border-gold/50 bg-gold/10 text-foreground"
                : "border-primary/30 bg-primary/5 text-primary";
          return (
            <div key={t} className={`rounded-lg border px-2 py-2 text-center ${cls}`}>
              <div className="text-sm font-semibold">{formatTimeLabel(t)}</div>
              <div className="text-[11px]">
                {passed ? "Passed" : left === 0 ? "Full" : left === 1 ? "1 boat left" : "Free"}
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground mt-4">
        Status shown for a 1-hour cruise. Longer cruises need the following slots free as well.
      </p>
    </div>
  );
}

function ReservationTable({
  title,
  rows,
  emptyText,
  muted = false,
  onConfirm,
  onCancel,
  onRescheduled,
  admin = false,
}: {
  admin?: boolean;
  onCancel?: (id: string) => void;
  onRescheduled?: () => void;
  onConfirm?: (id: string) => void;
  title: string;
  rows: BookingReservation[];
  emptyText: string;
  muted?: boolean;
}) {
  return (
    <div>
      <h2 className="text-xl md:text-2xl font-display font-semibold text-primary mb-4">
        {title}
      </h2>
      {rows.length === 0 ? (
        emptyText && <p className="text-muted-foreground text-sm">{emptyText}</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full text-sm min-w-[760px]">
            <thead>
              <tr className="text-left text-muted-foreground border-b border-border bg-secondary/50">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Time</th>
                {admin && <th className="px-4 py-3 font-medium">Guest</th>}
                {admin && <th className="px-4 py-3 font-medium">Package</th>}
                <th className="px-4 py-3 font-medium">Duration</th>
                <th className="px-4 py-3 font-medium">Boat</th>
                {admin && <th className="px-4 py-3 font-medium">Booking ID</th>}
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Source</th>
                {admin && <th className="px-4 py-3 font-medium">Payment</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.booking_id} className="border-b border-border/60 last:border-0">
                  <td className="px-4 py-3 whitespace-nowrap">{r.booking_date}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatTimeLabel(r.start_time)}
                  </td>
                  {admin && <td className="px-4 py-3">{r.guest_name}{isTestBooking(r.guest_name) && <span className="ml-2 px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs">Test</span>}</td>}
                  {admin && <td className="px-4 py-3">{r.package_name}</td>}
                  <td className="px-4 py-3 whitespace-nowrap">
                    {(r.duration_minutes / 60).toString().replace(/\.5$/, ".5")} hr
                  </td>
                  <td className="px-4 py-3">Boat {r.boat_number}</td>
                  {admin && <td className="px-4 py-3 font-mono text-xs">{shortBookingId(r.booking_id, r.guest_name)}</td>}
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                      {statusLabels[r.status] ?? r.status}
                    </span>
                  </td>
                  <td className={`px-4 py-3 ${muted ? "text-muted-foreground" : ""}`}>
                    {sourceLabels[r.source] ?? r.source}
                  </td>
                  {admin && <td className="px-4 py-3 text-xs">
                    <div>{r.notes}</div>
                    {(r.status === "pending" || r.status === "pending_international_or_dock") && onConfirm && (
                      <Button size="sm" className="mt-1 h-7" onClick={() => onConfirm(r.booking_id)}>
                        Confirm
                      </Button>
                    )}
                    {r.status === "confirmed" && r.guest_phone && (
                      <Button asChild size="sm" variant="outline" className="mt-1 h-7">
                        <a href={buildConfirmationWhatsAppUrl(r, shortBookingId(r.booking_id, r.guest_name))} target="_blank" rel="noopener noreferrer">
                          Send WhatsApp
                        </a>
                      </Button>
                    )}
                    {r.status !== "cancelled" && r.guest_phone && isTomorrowIST(r.booking_date) && (
                      <Button asChild size="sm" className="mt-1 ml-1 h-7 bg-gold text-jet-black hover:bg-gold-light">
                        <a href={buildReminderWhatsAppUrl(r, shortBookingId(r.booking_id, r.guest_name))} target="_blank" rel="noopener noreferrer">
                          Send Reminder
                        </a>
                      </Button>
                    )}
                    {r.status !== "cancelled" && (
                      <div className="flex gap-1 mt-1">
                        {onRescheduled && <RescheduleDialog booking={r} onDone={onRescheduled} />}
                        {onCancel && (
                          <Button size="sm" variant="outline" className="h-7 text-destructive" onClick={() => onCancel(r.booking_id)}>
                            Cancel
                          </Button>
                        )}
                      </div>
                    )}
                  </td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function AddBookingDialog({
  open,
  onOpenChange,
  saving,
  onSaved,
  onSavingChange,
  onError,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  saving: boolean;
  onSaved: () => void;
  onSavingChange: (saving: boolean) => void;
  onError: (message: string) => void;
}) {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [packageName, setPackageName] = useState("");
  const [guestsCount, setGuestsCount] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [source, setSource] = useState("walk-in");
  const [notes, setNotes] = useState("");
  const [calendarOpen, setCalendarOpen] = useState(false);

  // Departure times for the chosen date (Fridays skip the 11 AM–2 PM break)
  const timeOptions = useMemo(() => departureTimeOptionsFor(date, packageName), [date, packageName]);

  // Clear a chosen time that the selected date no longer offers
  useEffect(() => {
    if (time && !timeOptions.includes(time)) {
      setTime("");
    }
  }, [timeOptions, time]);

  const reset = () => {
    setDate(undefined);
    setTime("");
    setPackageName("");
    setGuestsCount("2");
    setName("");
    setPhone("");
    setSource("walk-in");
    setNotes("");
  };

  const isValid =
    date && time && packageName && name.trim() && phone.trim() && parseInt(guestsCount, 10) > 0;

  const handleSave = async () => {
    if (!date || !isValid) return;
    onSavingChange(true);
    try {
      await createBooking({
        booking_date: format(date, "yyyy-MM-dd"),
        start_time: time,
        duration_minutes: durationForPackage(packageName),
        package_name: packageName,
        guest_name: name,
        guest_phone: phone,
        guests_count: parseInt(guestsCount, 10),
        source,
        notes,
      });
      reset();
      onSaved();
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : "Please check the details and try again."
      );
    } finally {
      onSavingChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-gold hover:bg-gold-light text-jet-black font-semibold gap-2">
          <CalendarPlus size={16} />
          Add Booking
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">Add Manual Booking</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              📅 Date
            </Label>
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                    setCalendarOpen(false);
                  }}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label>Departure Time</Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger>
                <SelectValue placeholder="Select departure time" />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((t) => (
                  <SelectItem key={t} value={t}>
                    {formatTimeLabel(t)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Package</Label>
            <Select value={packageName} onValueChange={setPackageName}>
              <SelectTrigger>
                <SelectValue placeholder="Select package" />
              </SelectTrigger>
              <SelectContent>
                {packages.map((pkg) => (
                  <SelectItem key={pkg.id} value={pkg.name}>
                    {pkg.name} — {pkg.duration}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Number of Guests</Label>
            <Input
              type="number"
              min={1}
              max={20}
              value={guestsCount}
              onChange={(e) => setGuestsCount(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Guest Name</Label>
            <Input
              placeholder="Enter guest name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Phone Number</Label>
            <Input
              type="tel"
              placeholder="e.g., 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Booking Source</Label>
            <Select value={source} onValueChange={setSource}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="walk-in">Walk-in</SelectItem>
                <SelectItem value="phone">Phone</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Notes (optional)</Label>
            <Input
              placeholder="Anything to remember"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <Button
            onClick={handleSave}
            disabled={!isValid || saving}
            className="w-full bg-gold hover:bg-gold-light text-jet-black font-semibold"
          >
            {saving ? "Saving..." : "Save Booking"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function RescheduleDialog({ booking, onDone }: { booking: BookingReservation; onDone: () => void }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(() => new Date(`${booking.booking_date}T00:00:00`));
  const [time, setTime] = useState(booking.start_time.slice(0, 5));
  const [packageName, setPackageName] = useState(booking.package_name);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState<BookingReservation | null>(null);
  const timeOptions = useMemo(() => departureTimeOptionsFor(date, packageName), [date, packageName]);
  const valid = date && time && timeOptions.includes(time) && packageName;

  const save = async () => {
    if (!date || !valid) return;
    setSaving(true);
    try {
      const booking_date = format(date, "yyyy-MM-dd");
      await rescheduleBooking(booking.booking_id, { booking_date, start_time: time, package_name: packageName });
      setDone({ ...booking, booking_date, start_time: time, package_name: packageName });
      toast({ title: "Booking rescheduled" });
      onDone();
    } catch (e) {
      toast({ title: "Could not reschedule", description: e instanceof Error ? e.message : "", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setDone(null); }}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="h-7">Reschedule</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">Reschedule — {booking.guest_name}</DialogTitle>
        </DialogHeader>
        {done ? (
          <div className="space-y-4 py-2">
            <p className="text-sm">Moved to {done.booking_date} at {formatTimeLabel(done.start_time)}.</p>
            {done.guest_phone && (
              <Button asChild className="w-full">
                <a href={buildRescheduleWhatsAppUrl(done, shortBookingId(done.booking_id, done.guest_name))} target="_blank" rel="noopener noreferrer">
                  Send new date on WhatsApp
                </a>
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 py-2">
            <p className="text-xs text-muted-foreground">Current: {booking.booking_date} at {formatTimeLabel(booking.start_time)}</p>
            <div className="space-y-2">
              <Label>New Date</Label>
              <Calendar mode="single" selected={date} defaultMonth={date} onSelect={setDate} disabled={{ before: new Date(new Date().setHours(0, 0, 0, 0)) }} className="pointer-events-auto rounded-md border" />
            </div>
            <div className="space-y-2">
              <Label>Package</Label>
              <Select value={packageName} onValueChange={setPackageName}>
                <SelectTrigger><SelectValue placeholder="Select package" /></SelectTrigger>
                <SelectContent>
                  {packages.map((pkg) => (
                    <SelectItem key={pkg.id} value={pkg.name}>{pkg.name} — {pkg.duration}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Departure Time</Label>
              <Select value={time} onValueChange={setTime}>
                <SelectTrigger><SelectValue placeholder="Select departure time" /></SelectTrigger>
                <SelectContent>
                  {timeOptions.map((t) => (
                    <SelectItem key={t} value={t}>{formatTimeLabel(t)}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={save} disabled={!valid || saving} className="w-full bg-gold hover:bg-gold-light text-jet-black font-semibold">
              {saving ? "Saving..." : "Save New Date"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
