// Price of gold or silver jewellery from the rate a jeweller quotes. No market data: the user supplies the rate.
// GST on jewellery sold by a jeweller is 3% of the full value, making charges included.
// Tests: growth/test/gold-price.test.mjs
export const JEWELLERY_GST_PCT = 3;

/** BIS hallmark fineness (parts per 1,000) for common gold purities. */
export const FINENESS: Record<string, number> = { '24K': 999, '22K': 916, '18K': 750, '14K': 585 };

export interface JewelleryInput {
  ratePerGram: number; // rate quoted for the purity being bought
  grams: number;
  makingPct?: number; // making charge as % of metal value
  makingPerGram?: number; // or a flat charge per gram (used if given)
  gstPct?: number;
}

export function jewelleryPrice(i: JewelleryInput) {
  const metal = Math.max(0, i.ratePerGram) * Math.max(0, i.grams);
  const making = i.makingPerGram !== undefined ? Math.max(0, i.makingPerGram) * Math.max(0, i.grams) : (metal * Math.max(0, i.makingPct ?? 0)) / 100;
  const gst = ((metal + making) * (i.gstPct ?? JEWELLERY_GST_PCT)) / 100;
  return { metal, making, gst, total: metal + making + gst, effectivePerGram: i.grams > 0 ? (metal + making + gst) / i.grams : 0 };
}

/** Converts a 24K (999) rate into the rate for a lower purity by fineness. Jewellers' own quotes can differ slightly. */
export const rateForPurity = (rate24k: number, karat: keyof typeof FINENESS) => (rate24k * FINENESS[karat]) / FINENESS['24K'];
