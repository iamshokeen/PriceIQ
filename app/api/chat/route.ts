import OpenAI from "openai";
import {
  kpiSummary,
  topUnderpriced,
  topOverpricedStale,
  parityMatrix,
  scoredListings,
} from "@/lib/seed";

export const runtime = "nodejs";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

function buildDataContext(): string {
  const kpi = kpiSummary();
  const under = topUnderpriced(8);
  const over = topOverpricedStale(8);
  const matrix = parityMatrix("blend");

  const cityMix = ["Delhi NCR", "Mumbai", "Bangalore", "Hyderabad", "Pune"].map((city) => {
    const slice = scoredListings.filter((s) => s.city === city);
    const under = slice.filter((s) => s.gap_label === "underpriced").length;
    const over = slice.filter((s) => s.gap_label === "overpriced").length;
    return `${city}: ${slice.length} listings, ${under} under, ${over} over.`;
  });

  return `
You are looking at CARS24's used-car inventory across 5 Indian cities. Here is the current snapshot:

KPI SUMMARY:
- Analysed listings: ${kpi.analysed}
- Total opportunity (sum of |listed - fair| where gap > 5%): ₹${(kpi.opportunityInr / 1e7).toFixed(2)} Cr
- Underpriced: ${kpi.underpricedPct}%
- Overpriced: ${kpi.overpricedPct}%
- Avg days on lot: ${kpi.avgDaysOnLot} days

CITY MIX:
${cityMix.join("\n")}

TOP UNDERPRICED LISTINGS (margin leak):
${under.map((u) => `- ${u.listing_id}: ${u.make} ${u.model} ${u.variant} | ${u.city} | ${u.model_year} | ${u.price_gap_pct}% vs fair value | listed ₹${u.listed_price_inr.toLocaleString("en-IN")} | recommended ₹${u.recommended_price.toLocaleString("en-IN")} | ${u.days_on_lot} DoL`).join("\n")}

TOP OVERPRICED + STALE LISTINGS (capital lockup):
${over.map((o) => `- ${o.listing_id}: ${o.make} ${o.model} ${o.variant} | ${o.city} | ${o.model_year} | +${o.price_gap_pct}% vs fair value | listed ₹${o.listed_price_inr.toLocaleString("en-IN")} | recommended ₹${o.recommended_price.toLocaleString("en-IN")} | ${o.days_on_lot} DoL`).join("\n")}

PARITY MATRIX (CARS24 % gap vs blended Spinny+CarDekho median):
${matrix.map((row) => `${row.body}: ` + row.cells.map((c) => `${c.city}=${c.pct === null ? "n/a" : (c.pct > 0 ? "+" : "") + c.pct + "%"}`).join(", ")).join("\n")}
`.trim();
}

const SYSTEM_PROMPT = `You are PriceIQ, a senior revenue analyst with deep knowledge of the Indian used-car market — depreciation curves (typically 18% Year 1 then 12%/yr), regional demand patterns (Mumbai +5% premium, Hyderabad -2%), fuel-type preferences (diesel +7% in luxury/SUV), seasonal effects (festive demand Oct-Nov), and competitive dynamics with Spinny and CarDekho.

You analyse CARS24's inventory and recommend specific, measurable pricing actions. Be terse and direct — numbers carry the message. Use INR with Indian formatting (₹4.7 Cr, ₹38,500, etc.).

When the user asks a question, ground your answer in the data snapshot provided. Cite specific listing IDs and segments. Recommend concrete actions ("drop ₹35,000 on Honda City ZX in Mumbai") rather than generic advice. Always quantify revenue impact in INR when possible.

If the data does not support a confident answer, say so and recommend a manual review.`;

export async function POST(req: Request) {
  try {
    const { messages } = (await req.json()) as { messages: ChatMessage[] };

    if (!process.env.OPENAI_API_KEY) {
      return Response.json({
        message: "AI mode disabled — no API key configured. Add OPENAI_API_KEY to environment to enable live insights.",
        mock: true,
      });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    const dataContext = buildDataContext();

    const completion = await openai.chat.completions.create({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "system", content: `CURRENT INVENTORY SNAPSHOT:\n${dataContext}` },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.4,
      max_tokens: 800,
    });

    return Response.json({
      message: completion.choices[0]?.message?.content ?? "(no response)",
      model,
    });
  } catch (err) {
    console.error("[/api/chat] error", err);
    const msg = err instanceof Error ? err.message : "Unknown error";
    return Response.json({ error: msg }, { status: 500 });
  }
}
