import type {
  Listing,
  ScoredListing,
  Platform,
  City,
  FuelType,
  Transmission,
  BodyType,
  Alert,
  AiInsight,
} from "./types";

// Deterministic PRNG so the dataset is stable across renders.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(0xc24c24);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)];
const between = (lo: number, hi: number) => Math.floor(lo + rand() * (hi - lo + 1));
const noise = (pct: number) => 1 + (rand() - 0.5) * 2 * pct;

const CITIES: City[] = ["Delhi NCR", "Mumbai", "Bangalore", "Hyderabad", "Pune"];
const CITY_PREMIUM: Record<City, number> = {
  Mumbai: 1.05,
  "Delhi NCR": 1.03,
  Bangalore: 1.04,
  Hyderabad: 0.98,
  Pune: 1.0,
};

const PLATFORMS: Platform[] = ["cars24", "spinny", "cardekho"];
const PLATFORM_BIAS: Record<Platform, number> = {
  cars24: 1.0,
  spinny: 0.97,
  cardekho: 1.02,
};

type CarSpec = {
  make: string;
  model: string;
  variants: string[];
  body: BodyType;
  segment: string;
  basePriceLakhs: number; // new-car ex-showroom anchor
  yearMin: number;
  yearMax: number;
};

const CARS: CarSpec[] = [
  // Maruti
  { make: "Maruti Suzuki", model: "Swift", variants: ["LXi", "VXi", "ZXi", "ZXi+"], body: "Hatchback", segment: "B", basePriceLakhs: 7.5, yearMin: 2016, yearMax: 2024 },
  { make: "Maruti Suzuki", model: "Baleno", variants: ["Delta", "Zeta", "Alpha"], body: "Hatchback", segment: "B+", basePriceLakhs: 8.5, yearMin: 2017, yearMax: 2024 },
  { make: "Maruti Suzuki", model: "Dzire", variants: ["LXi", "VXi", "ZXi"], body: "Sedan", segment: "C", basePriceLakhs: 8.5, yearMin: 2016, yearMax: 2024 },
  { make: "Maruti Suzuki", model: "Alto K10", variants: ["LXi", "VXi", "VXi+"], body: "Hatchback", segment: "A", basePriceLakhs: 4.5, yearMin: 2018, yearMax: 2024 },
  { make: "Maruti Suzuki", model: "Wagon R", variants: ["LXi", "VXi", "ZXi"], body: "Hatchback", segment: "A", basePriceLakhs: 5.8, yearMin: 2017, yearMax: 2024 },
  { make: "Maruti Suzuki", model: "Ertiga", variants: ["VXi", "ZXi", "ZXi+"], body: "MPV", segment: "MPV", basePriceLakhs: 10.5, yearMin: 2017, yearMax: 2024 },
  { make: "Maruti Suzuki", model: "Brezza", variants: ["VXi", "ZXi", "ZXi+"], body: "SUV", segment: "Compact-SUV", basePriceLakhs: 11.5, yearMin: 2017, yearMax: 2024 },
  // Hyundai
  { make: "Hyundai", model: "i20", variants: ["Magna", "Sportz", "Asta", "Asta(O)"], body: "Hatchback", segment: "B+", basePriceLakhs: 8.5, yearMin: 2017, yearMax: 2024 },
  { make: "Hyundai", model: "Creta", variants: ["E", "EX", "SX", "SX(O)"], body: "SUV", segment: "Mid-SUV", basePriceLakhs: 14.0, yearMin: 2017, yearMax: 2024 },
  { make: "Hyundai", model: "Venue", variants: ["E", "S", "SX", "SX(O)"], body: "SUV", segment: "Compact-SUV", basePriceLakhs: 9.5, yearMin: 2019, yearMax: 2024 },
  { make: "Hyundai", model: "Verna", variants: ["E", "S", "SX", "SX(O)"], body: "Sedan", segment: "C+", basePriceLakhs: 12.5, yearMin: 2017, yearMax: 2024 },
  { make: "Hyundai", model: "Grand i10 Nios", variants: ["Magna", "Sportz", "Asta"], body: "Hatchback", segment: "A+", basePriceLakhs: 6.5, yearMin: 2019, yearMax: 2024 },
  // Honda
  { make: "Honda", model: "City", variants: ["V", "VX", "ZX"], body: "Sedan", segment: "C+", basePriceLakhs: 12.5, yearMin: 2017, yearMax: 2024 },
  { make: "Honda", model: "Amaze", variants: ["E", "S", "VX"], body: "Sedan", segment: "C", basePriceLakhs: 8.5, yearMin: 2018, yearMax: 2024 },
  { make: "Honda", model: "WR-V", variants: ["S", "VX"], body: "SUV", segment: "Compact-SUV", basePriceLakhs: 10.0, yearMin: 2017, yearMax: 2023 },
  // Tata
  { make: "Tata", model: "Nexon", variants: ["XE", "XM", "XZ", "XZ+"], body: "SUV", segment: "Compact-SUV", basePriceLakhs: 10.5, yearMin: 2018, yearMax: 2024 },
  { make: "Tata", model: "Harrier", variants: ["XE", "XM", "XZ", "XZ+"], body: "SUV", segment: "Mid-SUV", basePriceLakhs: 18.0, yearMin: 2019, yearMax: 2024 },
  { make: "Tata", model: "Altroz", variants: ["XE", "XM", "XZ"], body: "Hatchback", segment: "B+", basePriceLakhs: 8.0, yearMin: 2020, yearMax: 2024 },
  { make: "Tata", model: "Punch", variants: ["Pure", "Adventure", "Accomplished"], body: "SUV", segment: "Compact-SUV", basePriceLakhs: 7.5, yearMin: 2021, yearMax: 2024 },
  // Mahindra
  { make: "Mahindra", model: "XUV700", variants: ["MX", "AX3", "AX5", "AX7"], body: "SUV", segment: "Mid-SUV", basePriceLakhs: 18.0, yearMin: 2021, yearMax: 2024 },
  { make: "Mahindra", model: "Scorpio-N", variants: ["Z2", "Z4", "Z6", "Z8"], body: "SUV", segment: "Mid-SUV", basePriceLakhs: 17.0, yearMin: 2022, yearMax: 2024 },
  { make: "Mahindra", model: "Thar", variants: ["LX", "AX(O)"], body: "SUV", segment: "Lifestyle-SUV", basePriceLakhs: 15.0, yearMin: 2020, yearMax: 2024 },
  // Toyota
  { make: "Toyota", model: "Innova Crysta", variants: ["GX", "VX", "ZX"], body: "MPV", segment: "Premium-MPV", basePriceLakhs: 22.0, yearMin: 2017, yearMax: 2024 },
  { make: "Toyota", model: "Fortuner", variants: ["Sigma", "Legender", "GR-S"], body: "SUV", segment: "Premium-SUV", basePriceLakhs: 38.0, yearMin: 2017, yearMax: 2024 },
  // Kia
  { make: "Kia", model: "Seltos", variants: ["HTE", "HTK", "HTX", "GTX+"], body: "SUV", segment: "Mid-SUV", basePriceLakhs: 14.5, yearMin: 2019, yearMax: 2024 },
  { make: "Kia", model: "Sonet", variants: ["HTE", "HTK", "HTX", "GTX+"], body: "SUV", segment: "Compact-SUV", basePriceLakhs: 10.5, yearMin: 2020, yearMax: 2024 },
  // Renault
  { make: "Renault", model: "Kwid", variants: ["RXE", "RXL", "RXT", "Climber"], body: "Hatchback", segment: "A", basePriceLakhs: 4.8, yearMin: 2017, yearMax: 2024 },
  { make: "Renault", model: "Triber", variants: ["RXE", "RXL", "RXT", "RXZ"], body: "MPV", segment: "Compact-MPV", basePriceLakhs: 7.0, yearMin: 2019, yearMax: 2024 },
  // Skoda + VW
  { make: "Skoda", model: "Octavia", variants: ["Style", "L&K"], body: "Luxury", segment: "Premium-Sedan", basePriceLakhs: 28.0, yearMin: 2017, yearMax: 2024 },
  { make: "Skoda", model: "Kushaq", variants: ["Ambition", "Style", "Monte Carlo"], body: "SUV", segment: "Mid-SUV", basePriceLakhs: 14.0, yearMin: 2021, yearMax: 2024 },
  { make: "Volkswagen", model: "Polo", variants: ["Trendline", "Comfortline", "Highline"], body: "Hatchback", segment: "B+", basePriceLakhs: 8.5, yearMin: 2017, yearMax: 2022 },
  { make: "Volkswagen", model: "Taigun", variants: ["Comfortline", "Highline", "Topline", "GT"], body: "SUV", segment: "Mid-SUV", basePriceLakhs: 14.5, yearMin: 2021, yearMax: 2024 },
  // Luxury
  { make: "BMW", model: "3 Series", variants: ["320d", "330i"], body: "Luxury", segment: "Luxury-Sedan", basePriceLakhs: 55.0, yearMin: 2017, yearMax: 2023 },
  { make: "BMW", model: "X1", variants: ["sDrive20i", "xDrive20d"], body: "Luxury", segment: "Luxury-SUV", basePriceLakhs: 50.0, yearMin: 2017, yearMax: 2023 },
  { make: "Mercedes-Benz", model: "C-Class", variants: ["C 220d", "C 200"], body: "Luxury", segment: "Luxury-Sedan", basePriceLakhs: 60.0, yearMin: 2017, yearMax: 2023 },
  { make: "Mercedes-Benz", model: "GLA", variants: ["220 4MATIC", "200d"], body: "Luxury", segment: "Luxury-SUV", basePriceLakhs: 55.0, yearMin: 2018, yearMax: 2023 },
  { make: "Audi", model: "Q3", variants: ["35 TDI", "40 TFSI"], body: "Luxury", segment: "Luxury-SUV", basePriceLakhs: 50.0, yearMin: 2017, yearMax: 2023 },
  { make: "Ford", model: "Endeavour", variants: ["Titanium", "Titanium+"], body: "SUV", segment: "Premium-SUV", basePriceLakhs: 32.0, yearMin: 2017, yearMax: 2022 },
];

const CURRENT_YEAR = 2026;

function depreciation(age: number): number {
  // Roughly 18% Y1, then 12%/yr — typical Indian market curve, asymptote ~0.30
  if (age <= 0) return 0.97;
  let v = 0.82;
  for (let i = 1; i < age; i++) v *= 0.88;
  return Math.max(0.28, v);
}

function kmDiscount(km: number, age: number): number {
  const expected = age * 12000;
  const excess = Math.max(0, km - expected);
  return Math.max(0.85, 1 - (excess / 100000) * 0.15);
}

function fuelMultiplier(fuel: FuelType): number {
  switch (fuel) {
    case "Diesel": return 1.07;
    case "Petrol": return 1.0;
    case "CNG": return 0.95;
    case "Electric": return 1.10;
  }
}

function transMultiplier(t: Transmission): number {
  return t === "Automatic" ? 1.05 : 1.0;
}

function ownerMultiplier(n: 1 | 2 | 3): number {
  return n === 1 ? 1.02 : n === 2 ? 0.97 : 0.92;
}

// Generate ~500 listings across platforms × cities.
function generate(): Listing[] {
  const out: Listing[] = [];
  let idCounter = 10000;

  for (const platform of PLATFORMS) {
    for (const city of CITIES) {
      const perCity = platform === "cars24" ? 50 : platform === "spinny" ? 30 : 25;
      for (let i = 0; i < perCity; i++) {
        const car = pick(CARS);
        const year = between(car.yearMin, Math.min(car.yearMax, CURRENT_YEAR - 1));
        const age = CURRENT_YEAR - year;
        const variant = pick(car.variants);
        const fuel: FuelType =
          car.body === "Luxury" || car.body === "MPV" ? (rand() < 0.7 ? "Diesel" : "Petrol")
          : car.body === "SUV" ? (rand() < 0.55 ? "Diesel" : "Petrol")
          : (rand() < 0.15 ? "Diesel" : rand() < 0.05 ? "CNG" : "Petrol");
        const transmission: Transmission = car.body === "Luxury" ? "Automatic" : rand() < 0.35 ? "Automatic" : "Manual";
        const owner = (rand() < 0.65 ? 1 : rand() < 0.85 ? 2 : 3) as 1 | 2 | 3;
        const km = Math.max(5000, Math.round(age * between(8000, 16000) + (rand() - 0.5) * 5000));

        // Fair price calculation
        const fair =
          car.basePriceLakhs * 1e5 *
          depreciation(age) *
          kmDiscount(km, age) *
          fuelMultiplier(fuel) *
          transMultiplier(transmission) *
          ownerMultiplier(owner) *
          CITY_PREMIUM[city] *
          PLATFORM_BIAS[platform];

        const platformNoise = platform === "cars24" ? 0.09 : 0.05;
        const listedPrice = Math.round((fair * noise(platformNoise)) / 1000) * 1000;

        const dol = platform === "cars24"
          ? Math.max(1, Math.round(between(1, 75)))
          : Math.max(1, Math.round(between(2, 60)));

        const listedDateObj = new Date(2026, 4, 30);
        listedDateObj.setDate(listedDateObj.getDate() - dol);

        out.push({
          listing_id: `${platform.toUpperCase().slice(0, 3)}-${idCounter++}`,
          platform,
          city,
          make: car.make,
          model: car.model,
          variant,
          body_type: car.body,
          segment: car.segment,
          model_year: year,
          fuel_type: fuel,
          transmission,
          km_driven: km,
          owner_number: owner,
          listed_price_inr: listedPrice,
          warranty_months: platform === "cars24" ? (rand() < 0.7 ? 12 : 6) : 0,
          refurb_grade: platform === "cars24" ? (rand() < 0.5 ? "A" : rand() < 0.8 ? "B" : "C") : "C",
          listed_date: listedDateObj.toISOString().slice(0, 10),
          days_on_lot: dol,
          source_url: `https://www.${platform}.com/listing/${idCounter}`,
        });
      }
    }
  }

  return out;
}

export const listings: Listing[] = generate();

// Build scored listings for CARS24 only — those are the ones we evaluate.
function median(nums: number[]): number | null {
  if (nums.length === 0) return null;
  const s = [...nums].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? Math.round((s[m - 1] + s[m]) / 2) : s[m];
}

function scoreAll(): ScoredListing[] {
  const cars24 = listings.filter((l) => l.platform === "cars24");
  const others = listings.filter((l) => l.platform !== "cars24");

  return cars24.map((l) => {
    // Comparable matching
    const matches = others.filter((o) =>
      o.make === l.make &&
      o.model === l.model &&
      o.fuel_type === l.fuel_type &&
      o.transmission === l.transmission &&
      o.city === l.city &&
      Math.abs(o.model_year - l.model_year) <= 1 &&
      Math.abs(o.km_driven - l.km_driven) <= 18000
    );

    const spinny = matches.filter((m) => m.platform === "spinny").map((m) => m.listed_price_inr);
    const cardekho = matches.filter((m) => m.platform === "cardekho").map((m) => m.listed_price_inr);

    const spinnyMed = median(spinny);
    const cardekhoMed = median(cardekho);

    // Fair value: anchor on car spec + age, with model noise
    const carSpec = CARS.find((c) => c.make === l.make && c.model === l.model)!;
    const age = CURRENT_YEAR - l.model_year;
    const modelFair =
      carSpec.basePriceLakhs * 1e5 *
      depreciation(age) *
      kmDiscount(l.km_driven, age) *
      fuelMultiplier(l.fuel_type) *
      transMultiplier(l.transmission) *
      ownerMultiplier(l.owner_number) *
      CITY_PREMIUM[l.city];

    const fair = Math.round(modelFair * noise(0.025) / 1000) * 1000;
    const ci = Math.round(fair * 0.06);

    const gap = ((l.listed_price_inr - fair) / fair) * 100;
    const gap_label =
      gap < -5 ? "underpriced" : gap > 5 ? "overpriced" : "fairly_priced";

    const recPrice = Math.round(
      (0.4 * fair +
        0.35 * (cardekhoMed ?? fair) +
        0.25 * (spinnyMed ?? fair)) / 1000
    ) * 1000;

    const conf: "high" | "medium" | "low" =
      matches.length >= 4 ? "high" : matches.length >= 2 ? "medium" : "low";

    // SHAP-style contributions
    const shap = [
      { feature: "Model & Variant", impact_inr: Math.round(carSpec.basePriceLakhs * 1e5 * 0.4) },
      { feature: "Age", impact_inr: -Math.round(carSpec.basePriceLakhs * 1e5 * (1 - depreciation(age))) },
      { feature: "KM Driven", impact_inr: -Math.round(modelFair * (1 - kmDiscount(l.km_driven, age))) },
      { feature: "City Demand", impact_inr: Math.round(modelFair * (CITY_PREMIUM[l.city] - 1)) },
      { feature: "Fuel Type", impact_inr: Math.round(modelFair * (fuelMultiplier(l.fuel_type) - 1)) },
      { feature: "Transmission", impact_inr: Math.round(modelFair * (transMultiplier(l.transmission) - 1)) },
      { feature: "Owner History", impact_inr: Math.round(modelFair * (ownerMultiplier(l.owner_number) - 1)) },
    ];

    return {
      ...l,
      predicted_fair_value_inr: fair,
      fair_value_lower_inr: fair - ci,
      fair_value_upper_inr: fair + ci,
      price_gap_pct: Math.round(gap * 10) / 10,
      gap_label,
      spinny_median_comparable: spinnyMed,
      cardekho_median_comparable: cardekhoMed,
      vs_spinny_pct: spinnyMed ? Math.round(((l.listed_price_inr - spinnyMed) / spinnyMed) * 1000) / 10 : null,
      vs_cardekho_pct: cardekhoMed ? Math.round(((l.listed_price_inr - cardekhoMed) / cardekhoMed) * 1000) / 10 : null,
      market_median_pct:
        spinnyMed && cardekhoMed
          ? Math.round(((l.listed_price_inr - (spinnyMed + cardekhoMed) / 2) / ((spinnyMed + cardekhoMed) / 2)) * 1000) / 10
          : 0,
      recommended_price: recPrice,
      recommended_price_lower: Math.round(recPrice * 0.97 / 1000) * 1000,
      recommended_price_upper: Math.round(recPrice * 1.03 / 1000) * 1000,
      confidence: conf,
      comparables_found: matches.length,
      shap_contributions: shap,
    };
  });
}

export const scoredListings: ScoredListing[] = scoreAll();

// Derived aggregates
export function kpiSummary() {
  const total = scoredListings.length;
  const under = scoredListings.filter((s) => s.gap_label === "underpriced").length;
  const over = scoredListings.filter((s) => s.gap_label === "overpriced").length;
  const avgDol = Math.round(
    scoredListings.reduce((a, s) => a + s.days_on_lot, 0) / Math.max(1, total)
  );
  // Total opportunity = sum of |listed - fair| where gap exceeds 5%
  const opportunityInr = scoredListings
    .filter((s) => Math.abs(s.price_gap_pct) > 5)
    .reduce((a, s) => a + Math.abs(s.listed_price_inr - s.predicted_fair_value_inr), 0);

  return {
    analysed: total,
    underpricedPct: Math.round((under / total) * 1000) / 10,
    overpricedPct: Math.round((over / total) * 1000) / 10,
    avgDaysOnLot: avgDol,
    opportunityInr,
    dataFreshness: "4h ago",
  };
}

export function topUnderpriced(n = 10) {
  return [...scoredListings]
    .filter((s) => s.gap_label === "underpriced")
    .sort((a, b) => a.price_gap_pct - b.price_gap_pct)
    .slice(0, n);
}

export function topOverpricedStale(n = 10) {
  return [...scoredListings]
    .filter((s) => s.gap_label === "overpriced" && s.days_on_lot > 20)
    .sort((a, b) => b.price_gap_pct - a.price_gap_pct)
    .slice(0, n);
}

// Parity matrix: rows = body type, cols = city; cell = median % gap vs market.
export function parityMatrix(opponent: "spinny" | "cardekho" | "blend" = "blend") {
  const bodies: BodyType[] = ["Hatchback", "Sedan", "SUV", "MPV", "Luxury"];
  return bodies.map((body) => ({
    body,
    cells: CITIES.map((city) => {
      const slice = scoredListings.filter(
        (s) => s.body_type === body && s.city === city
      );
      if (slice.length === 0) return { city, pct: null, count: 0 };
      const vals = slice
        .map((s) =>
          opponent === "spinny" ? s.vs_spinny_pct :
          opponent === "cardekho" ? s.vs_cardekho_pct :
          s.market_median_pct
        )
        .filter((v): v is number => v !== null && !Number.isNaN(v));
      if (vals.length === 0) return { city, pct: null, count: slice.length };
      const med = median(vals.map((v) => Math.round(v * 10))) ?? 0;
      return { city, pct: med / 10, count: slice.length };
    }),
  }));
}

export function alertsList(): Alert[] {
  // Top overpriced + stale
  const red: Alert[] = topOverpricedStale(4).map((s, i) => ({
    id: `alert-red-${i}`,
    severity: "red",
    type: "overpriced_stale",
    title: `Overpriced + Stale: ${s.make} ${s.model} ${s.variant}`,
    listing_ids: [s.listing_id],
    current_price_inr: s.listed_price_inr,
    recommended_price_inr: s.recommended_price,
    days_on_lot: s.days_on_lot,
    detail: `${s.city} · ${s.km_driven.toLocaleString("en-IN")} km · ${s.model_year} · +${s.price_gap_pct}% vs fair value, ${s.days_on_lot} days on lot.`,
    created_at: "2h ago",
  }));

  const amber: Alert[] = [...scoredListings]
    .filter((s) => s.gap_label === "underpriced" && s.days_on_lot < 10)
    .slice(0, 4)
    .map((s, i) => ({
      id: `alert-amber-${i}`,
      severity: "amber",
      type: "underpriced_fast",
      title: `Underpriced + Fast-moving: ${s.make} ${s.model}`,
      listing_ids: [s.listing_id],
      current_price_inr: s.listed_price_inr,
      recommended_price_inr: s.recommended_price,
      days_on_lot: s.days_on_lot,
      detail: `${s.city} · margin leak detected · ${s.price_gap_pct}% below fair value with only ${s.days_on_lot} days on lot.`,
      created_at: "6h ago",
    }));

  const green: Alert[] = [
    {
      id: "alert-green-0",
      severity: "green",
      type: "optimization_success",
      title: "Optimization Success",
      listing_ids: [],
      detail: "45 alerts resolved automatically by AI Re-Pricing Engine in Delhi NCR.",
      created_at: "Last 24h",
    },
    {
      id: "alert-green-1",
      severity: "green",
      type: "optimization_success",
      title: "Inventory Velocity: High",
      listing_ids: [],
      detail: "Cars under 15 days DoL are showing 1.2× higher lead-to-close conversion.",
      created_at: "Yesterday",
    },
  ];

  return [...red, ...amber, ...green];
}

export function marketPulseBullets(): string[] {
  // Five static-but-realistic bullets derived from the corpus
  const hatchbackCities = ["Bangalore", "Pune", "Hyderabad"];
  const c1 = hatchbackCities[0];
  return [
    `Hatchbacks in ${c1} are 5% underpriced vs Spinny benchmarks — ~₹38L total margin recovery available.`,
    "Demand for white SUVs in Delhi NCR surged 22% this week; recommend +3% repricing on Creta/Seltos stock.",
    "Price volatility detected in Honda City (2018–20) segment (+₹15k vs last week).",
    "Inventory age in Hyderabad crossing 30-day critical threshold for 42 listings.",
    "Maruti Swift (VXi) is the highest-turnover SKU in Mumbai — 4-day average days-on-lot.",
  ];
}

export function aiInsights(): AiInsight[] {
  return [
    {
      segment: "Hatchback · Bangalore · Maruti",
      hypothesis: "Spinny acquired ~120 ex-fleet units in Q1, dragging Bangalore hatchback medians down 4–6%. CARS24 list prices set before this supply shock.",
      confidence: "high",
      action: "Drop list price ₹15,000–₹22,000 on Swift/Baleno (VXi+/Delta) in Bangalore. Re-evaluate weekly.",
      monthly_revenue_impact_inr: 4700000,
      risk_flag: null,
    },
    {
      segment: "Premium SUV · Delhi NCR · Toyota",
      hypothesis: "Fortuner stock is +9–14% above market with 30+ DoL. CarDekho has 4 comparable units priced 8% below CARS24 listings.",
      confidence: "high",
      action: "Cut ₹80k on Sigma 4 trims (2019–20). Bundle warranty for 2018 stock instead of a deeper cut.",
      monthly_revenue_impact_inr: 2100000,
      risk_flag: "Aggressive cut may anchor segment pricing downward — watch for Spinny matching.",
    },
    {
      segment: "Compact SUV · Hyderabad · Hyundai",
      hypothesis: "Venue and Sonet listings have insufficient market comparables (mean comparables_found = 1.8). Pricing model confidence is low.",
      confidence: "low",
      action: "Hold current pricing; route Hyderabad compact-SUV inventory through manual review for 14 days.",
      monthly_revenue_impact_inr: 0,
      risk_flag: "Insufficient market data — automated repricing not recommended.",
    },
  ];
}
