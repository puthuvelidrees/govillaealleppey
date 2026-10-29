import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createOpenAI } from "npm:@ai-sdk/openai";
import { Output, streamText } from "npm:ai";
import { z } from "npm:zod";
import { getLovableAiGatewayResponseHeaders, getLovableAiGatewayRunId, createLovableAiGatewayRunIdFetch } from "../_shared/run-id.ts";
import { getPackagesForGuestCount, recommendationInterests } from "../_shared/package-catalog.ts";

const inputSchema = z.object({
  travelDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guestCount: z.number().int().min(1).max(7),
  interests: z.array(z.enum(recommendationInterests)).min(1).max(recommendationInterests.length),
}).strict();

const recommendationSchema = z.object({
  packageSlug: z.string(),
  reason: z.string(),
}).strict();

function jsonResponse(body: unknown, status: number, runId?: string) {
  const providerHeaders = new Headers();
  if (runId) providerHeaders.set("X-Lovable-AIG-Run-ID", runId);
  const headers = getLovableAiGatewayResponseHeaders(providerHeaders, {
    ...corsHeaders,
    "Content-Type": "application/json",
  });
  return new Response(JSON.stringify(body), { status, headers });
}

function isValidTravelDate(value: string) {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

function getKeralaDate() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function getErrorDetails(error: unknown) {
  if (typeof error !== "object" || error === null) return { status: 500, message: "AI recommendation unavailable." };

  const errorInfo = error as { statusCode?: unknown; message?: unknown };
  const reportedStatus = typeof errorInfo.statusCode === "number" ? errorInfo.statusCode : 500;
  const status = [400, 401, 402, 403, 404, 429].includes(reportedStatus)
    ? reportedStatus
    : reportedStatus >= 500 && reportedStatus <= 599
      ? reportedStatus
      : 500;
  const message = typeof errorInfo.message === "string" && errorInfo.message.trim()
    ? errorInfo.message.trim().slice(0, 500)
    : "AI recommendation unavailable.";

  if (status === 401) return { status, message: "The recommendation service is not configured correctly. Please contact us." };
  if (status === 400) return { status, message: "We couldn’t process these trip details. Please check them and try again." };
  return { status, message };
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return jsonResponse({ error: "Use the recommendation form to submit trip details." }, 405);

  let requestBody: unknown;
  try {
    requestBody = await request.json();
  } catch {
    return jsonResponse({ error: "Please enter a travel date, group size, and at least one interest." }, 400);
  }

  const parsed = inputSchema.safeParse(requestBody);
  if (!parsed.success || !isValidTravelDate(parsed.data?.travelDate ?? "")) {
    return jsonResponse({ error: "Please enter a valid travel date, a group of 1–7 people, and at least one interest." }, 400);
  }

  const { travelDate, guestCount, interests } = parsed.data;
  if (travelDate < getKeralaDate()) {
    return jsonResponse({ error: "Please choose today or a future travel date." }, 400);
  }

  const eligiblePackages = getPackagesForGuestCount(guestCount);
  if (eligiblePackages.length === 0) {
    return jsonResponse({ error: "We couldn’t find a suitable package for that group size. Please contact us." }, 422);
  }

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return jsonResponse({ error: "The recommendation service is not configured correctly. Please contact us." }, 500);

  const gateway = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const model = "openai/gpt-6-astra";
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: gateway.fetch,
  });

  try {
    const result = streamText({
      model: provider.responses(model),
      instructions: [
        "Recommend exactly one existing Alleppey Shikara boat package for the traveler.",
        "Choose only from the supplied package catalog and use its exact slug.",
        "Respect the group size and each package's minimum and maximum guest limits.",
        "Base the explanation only on the package highlights and the traveler's selected interests.",
        "The requested date is trip context only. You cannot check schedules, weather, or real-time availability; never claim a booking is available.",
        "Return one concise, helpful explanation. Do not invent prices, inclusions, timings, or package names.",
      ].join(" "),
      prompt: JSON.stringify({
        travelDate,
        guestCount,
        interests,
        packages: eligiblePackages,
      }),
      output: Output.object({ schema: recommendationSchema }),
      abortSignal: request.signal,
      providerOptions: {
        openai: {
          forceReasoning: true,
          reasoningEffort: "low",
          reasoningSummary: "auto",
          store: false,
          include: ["reasoning.encrypted_content"],
        },
      },
    });

    const suggestion = await result.output;
    const selectedPackage = eligiblePackages.find((pkg) => pkg.slug === suggestion.packageSlug);
    if (!selectedPackage) {
      return jsonResponse({ error: "We couldn’t find a suitable package for that group size. Please choose another group size or contact us." }, 422, gateway.getRunId());
    }

    const reason = suggestion.reason.trim().slice(0, 240);
    if (!reason) return jsonResponse({ error: "We couldn’t create a recommendation just now. Please try again." }, 502, gateway.getRunId());

    return jsonResponse({ packageSlug: selectedPackage.slug, reason }, 200, gateway.getRunId());
  } catch (error) {
    if (request.signal.aborted && error instanceof Error && error.name === "AbortError") {
      return jsonResponse({ error: "The recommendation was cancelled." }, 499, gateway.getRunId());
    }
    const details = getErrorDetails(error);
    return jsonResponse({ error: details.message }, details.status, gateway.getRunId());
  }
});