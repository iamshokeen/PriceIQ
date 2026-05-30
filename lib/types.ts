export type Platform = "cars24" | "spinny" | "cardekho";

export type City = "Delhi NCR" | "Mumbai" | "Bangalore" | "Hyderabad" | "Pune";

export type FuelType = "Petrol" | "Diesel" | "CNG" | "Electric";

export type Transmission = "Manual" | "Automatic";

export type BodyType = "Hatchback" | "Sedan" | "SUV" | "MPV" | "Luxury";

export type GapLabel = "underpriced" | "fairly_priced" | "overpriced";

export interface Listing {
  listing_id: string;
  platform: Platform;
  city: City;
  make: string;
  model: string;
  variant: string;
  body_type: BodyType;
  segment: string;
  model_year: number;
  fuel_type: FuelType;
  transmission: Transmission;
  km_driven: number;
  owner_number: 1 | 2 | 3;
  listed_price_inr: number;
  warranty_months: number;
  refurb_grade: "A" | "B" | "C";
  listed_date: string; // ISO date
  days_on_lot: number;
  source_url: string;
}

export interface ScoredListing extends Listing {
  predicted_fair_value_inr: number;
  fair_value_lower_inr: number;
  fair_value_upper_inr: number;
  price_gap_pct: number;
  gap_label: GapLabel;
  spinny_median_comparable: number | null;
  cardekho_median_comparable: number | null;
  vs_spinny_pct: number | null;
  vs_cardekho_pct: number | null;
  market_median_pct: number;
  recommended_price: number;
  recommended_price_lower: number;
  recommended_price_upper: number;
  confidence: "high" | "medium" | "low";
  comparables_found: number;
  shap_contributions: ShapContribution[];
}

export interface ShapContribution {
  feature: string;
  impact_inr: number; // positive = pushes price up, negative = down
}

export interface Comparable {
  listing_id: string;
  platform: Platform;
  price_inr: number;
  km_driven: number;
  model_year: number;
  city: City;
  similarity: number; // 0..1
  source_url: string;
}

export interface AiInsight {
  segment: string;
  hypothesis: string;
  confidence: "high" | "medium" | "low";
  action: string;
  monthly_revenue_impact_inr: number;
  risk_flag: string | null;
}

export interface Alert {
  id: string;
  severity: "red" | "amber" | "green";
  type: "overpriced_stale" | "underpriced_fast" | "data_quality" | "competitor_move" | "stale_data" | "optimization_success";
  title: string;
  listing_ids: string[];
  current_price_inr?: number;
  recommended_price_inr?: number;
  days_on_lot?: number;
  detail: string;
  created_at: string;
}
