import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod";

// Forwards a booking to the owner's Google Sheet webhook.
// The row is read server-side, so callers cannot forge status or details.
// Pending bookings may be sent only shortly after creation; confirmed ones only by an admin.
const bodySchema = z.object({ booking_id: z.string().uuid() }).strict();
const PENDING_WINDOW_MS = 15 * 60 * 1000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);

  const webhookUrl = Deno.env.get("BOOKING_WEBHOOK_URL");
  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  if (!webhookUrl) return json({ error: "Webhook not configured" }, 500);

  const admin = createClient(url, serviceKey);
  const { data: b, error } = await admin
    .from("bookings")
    .select("id,guest_name,guest_phone,guests_count,booking_date,start_time,duration_minutes,boat_number,status,created_at")
    .eq("id", parsed.data.booking_id)
    .maybeSingle();
  if (error || !b) return json({ error: "Booking not found" }, 404);

  const isConfirmed = b.status === "confirmed";
  if (isConfirmed) {
    const auth = req.headers.get("Authorization") ?? "";
    const userClient = createClient(url, anonKey, { global: { headers: { Authorization: auth } } });
    const { data: isAdmin } = await userClient.rpc("is_admin");
    if (isAdmin !== true) return json({ error: "Forbidden" }, 403);
  } else if (b.status === "pending" || b.status === "pending_international_or_dock") {
    if (Date.now() - new Date(b.created_at).getTime() > PENDING_WINDOW_MS) return json({ error: "Too late" }, 403);
  } else {
    return json({ skipped: true });
  }

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "GoVillage",
      booking_id: b.id,
      customer_name: b.guest_name,
      customer_phone: b.guest_phone,
      guests: b.guests_count,
      booking_date: b.booking_date,
      start_time: b.start_time,
      duration_minutes: b.duration_minutes,
      boat_number: b.boat_number,
      status: isConfirmed ? "Confirmed" : "Pending",
    }),
  });
  await res.body?.cancel();
  return json({ sent: res.ok }, res.ok ? 200 : 502);
});
