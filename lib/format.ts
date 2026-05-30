// Indian numbering (lakh / crore) for INR amounts.
export function inr(amount: number): string {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(2)} Cr`;
  if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(2)} L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}k`;
  return `₹${amount}`;
}

export function inrCompact(amount: number): string {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(1)}Cr`;
  if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}k`;
  return `₹${amount}`;
}

export function inrFull(amount: number): string {
  // Strict Indian number formatting (e.g., 12,34,567)
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function km(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k km`;
  return `${value} km`;
}

export function pct(value: number, sign = true): string {
  const rounded = Math.round(value * 10) / 10;
  if (sign && rounded > 0) return `+${rounded}%`;
  return `${rounded}%`;
}

export function cx(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
