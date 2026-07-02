export interface GlobalAmazonInputs {
  sellingPrice: number;
  productCost: number;
  shippingCost: number;
  referralFeePercent: number;
  fbaFulfillmentFee: number;
  storageFee: number;
  vatGstPercent: number;
  advertisingCost: number;
  returnRatePercent: number;
}

export interface GlobalAmazonResults {
  referralFee: number;
  fbaFulfillmentFee: number;
  storageFee: number;
  vatGstAmount: number;
  advertisingCost: number;
  returnCost: number;
  totalAmazonFees: number;
  netRevenue: number;
  netProfit: number;
  profitPercent: number;
  contributionMargin: number;
}

export function calculateGlobalAmazonProfit(inputs: GlobalAmazonInputs): GlobalAmazonResults {
  const sp = Math.max(0, inputs.sellingPrice);
  const cost = Math.max(0, inputs.productCost);
  const shipping = Math.max(0, inputs.shippingCost);
  const refRate = Math.max(0, inputs.referralFeePercent);
  const fbaFee = Math.max(0, inputs.fbaFulfillmentFee);
  const storage = Math.max(0, inputs.storageFee);
  const vatRate = Math.max(0, inputs.vatGstPercent);
  const adCost = Math.max(0, inputs.advertisingCost);
  const returnRate = Math.max(0, inputs.returnRatePercent);

  const referralFee = round2((sp * refRate) / 100);
  const vatGstAmount = round2((sp * vatRate) / 100);
  const returnCost = round2(((returnRate / 100) * (fbaFee + shipping)));

  const totalAmazonFees = round2(referralFee + fbaFee + storage + vatGstAmount + returnCost);
  const netRevenue = round2(sp - totalAmazonFees);
  const netProfit = round2(netRevenue - cost - shipping - adCost);
  const profitPercent = sp > 0 ? round2((netProfit / sp) * 100) : 0;
  const contributionMargin = sp > 0 ? round2((netRevenue / sp) * 100) : 0;

  return {
    referralFee,
    fbaFulfillmentFee: fbaFee,
    storageFee: storage,
    vatGstAmount,
    advertisingCost: adCost,
    returnCost,
    totalAmazonFees,
    netRevenue,
    netProfit,
    profitPercent,
    contributionMargin,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export const COUNTRY_CONFIG = {
  us: { currency: 'USD', symbol: '$', locale: 'en-US', decimals: 2 },
  germany: { currency: 'EUR', symbol: '€', locale: 'de-DE', decimals: 2 },
  uk: { currency: 'GBP', symbol: '£', locale: 'en-GB', decimals: 2 },
  japan: { currency: 'JPY', symbol: '¥', locale: 'ja-JP', decimals: 0 },
  india: { currency: 'INR', symbol: '₹', locale: 'en-IN', decimals: 2 },
  canada: { currency: 'CAD', symbol: 'CA$', locale: 'en-CA', decimals: 2 },
  france: { currency: 'EUR', symbol: '€', locale: 'fr-FR', decimals: 2 },
  italy: { currency: 'EUR', symbol: '€', locale: 'it-IT', decimals: 2 },
  spain: { currency: 'EUR', symbol: '€', locale: 'es-ES', decimals: 2 },
  australia: { currency: 'AUD', symbol: 'A$', locale: 'en-AU', decimals: 2 },
  uae: { currency: 'AED', symbol: 'AED', locale: 'ar-AE', decimals: 2 },
  'saudi-arabia': { currency: 'SAR', symbol: 'SAR', locale: 'ar-SA', decimals: 2 },
  mexico: { currency: 'MXN', symbol: 'MX$', locale: 'es-MX', decimals: 2 },
  netherlands: { currency: 'EUR', symbol: '€', locale: 'nl-NL', decimals: 2 },
  brazil: { currency: 'BRL', symbol: 'R$', locale: 'pt-BR', decimals: 2 },
} as const;

export type CountryKey = keyof typeof COUNTRY_CONFIG;

export function formatCurrency(value: number, countryKey: CountryKey): string {
  const config = COUNTRY_CONFIG[countryKey];
  if (config.decimals === 0) {
    return `${config.symbol}${Math.round(value).toLocaleString()}`;
  }
  return `${config.symbol}${value.toFixed(config.decimals)}`;
}
