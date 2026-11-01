import { useState } from "react";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { formatTimeLabel, isValidUtr, shortBookingId } from "@/lib/booking";

type Result = {
  status: string;
  booking_id: string | null;
  booking_date: string;
  start_time: string;
  package_name: string;
} | "not-found" | null;

export default function BookingStatusPage() {
  const [phone, setPhone] = useState("");
  const [utr, setUtr] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const valid = phone.replace(/\D/g, "").length >= 10 && isValidUtr(utr);

  const check = async () => {
    setLoading(true);
    const { data, error } = await supabase.rpc("check_booking_status", {
      _phone: phone.trim(),
      _utr: utr.trim(),
    });
    setLoading(false);
    const row = !error && Array.isArray(data) ? data[0] : null;
    setResult(row ? (row as Result) : "not-found");
  };

  return (
    <Layout>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-md">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-2">Booking</p>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-primary mb-3">Booking Status</h1>
          <p className="text-muted-foreground mb-8">
            Enter the phone number and 12-digit UTR you used while booking. Your booking ID appears here once
            we verify your advance payment.
          </p>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="bs-phone">Phone Number</Label>
              <Input id="bs-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bs-utr">UTR Number</Label>
              <Input id="bs-utr" inputMode="numeric" maxLength={12} value={utr} onChange={(e) => setUtr(e.target.value)} />
            </div>
            <Button onClick={check} disabled={!valid || loading} className="bg-gold hover:bg-gold-light text-jet-black font-semibold">
              {loading ? "Checking..." : "Check Status"}
            </Button>
          </div>

          {result === "not-found" && (
            <p className="mt-8 text-sm text-destructive">No booking found with these details. Please check and try again.</p>
          )}
          {result && result !== "not-found" && (
            <div className="mt-8 p-5 rounded-xl border border-border bg-card text-center space-y-3">
              {result.status === "confirmed" && result.booking_id ? (
                <>
                  <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
                  <p className="text-sm text-muted-foreground">Booking confirmed. Your booking ID:</p>
                  <p className="text-2xl font-display font-bold text-primary">{shortBookingId(result.booking_id)}</p>
                </>
              ) : result.status === "cancelled" ? (
                <>
                  <XCircle className="w-12 h-12 text-destructive mx-auto" />
                  <p className="font-medium">This booking was cancelled. Please contact +91 99955 19860.</p>
                </>
              ) : (
                <>
                  <Clock className="w-12 h-12 text-gold mx-auto" />
                  <p className="font-medium">Payment verification pending</p>
                  <p className="text-sm text-muted-foreground">Your booking ID will appear here once we confirm your advance.</p>
                </>
              )}
              <p className="text-sm text-muted-foreground">
                {result.package_name} · {result.booking_date} · {formatTimeLabel(result.start_time)}
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
