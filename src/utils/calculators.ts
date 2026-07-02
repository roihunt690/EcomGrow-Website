import { AmazonCalculatorInputs, CalculatorResults } from '../types';

export function calculateAmazonIndiaProfit(inputs: AmazonCalculatorInputs): CalculatorResults {
  const { sellingPrice, productCost, category, weight, fulfillmentType, gstEnabled } = inputs;

  const referralFeePercentage = getCategoryReferralFee(category);
  const referralFee = (sellingPrice * referralFeePercentage) / 100;

  const closingFee = sellingPrice <= 250 ? 4 : sellingPrice <= 500 ? 9 : sellingPrice <= 1000 ? 26 : 61;

  const shippingFee = fulfillmentType === 'FBA' ? calculateFBAShippingFee(weight) : 0;
  const fbaFee = fulfillmentType === 'FBA' ? calculateFBAFee(weight) : 0;

  const gstRate = 0.18;
  const gstOnFees = gstEnabled ? (referralFee + closingFee + shippingFee + fbaFee) * gstRate : 0;

  const totalFees = referralFee + closingFee + shippingFee + fbaFee + gstOnFees;
  const settlement = sellingPrice - totalFees;
  const netProfit = settlement - productCost;
  const netMargin = sellingPrice > 0 ? (netProfit / sellingPrice) * 100 : 0;
  const roi = productCost > 0 ? (netProfit / productCost) * 100 : 0;

  return { settlement, netProfit, netMargin, roi, referralFee, closingFee, shippingFee, fbaFee, gstImpact: gstOnFees, totalFees };
}

function getCategoryReferralFee(category: string): number {
  const fees: { [key: string]: number } = {
    'Electronics': 7, 'Fashion': 15, 'Home & Kitchen': 15, 'Beauty': 13,
    'Books': 15, 'Toys': 12, 'Sports': 10, 'Groceries': 8
  };
  return fees[category] || 15;
}

function calculateFBAShippingFee(weight: number): number {
  if (weight <= 0.5) return 36;
  if (weight <= 1) return 45;
  if (weight <= 2) return 58;
  if (weight <= 5) return 89;
  return 89 + (weight - 5) * 15;
}

function calculateFBAFee(weight: number): number {
  if (weight <= 0.5) return 25;
  if (weight <= 1) return 32;
  if (weight <= 2) return 39;
  if (weight <= 5) return 52;
  return 52 + (weight - 5) * 10;
}

export interface FlipkartInputs {
  sellingPrice: number;
  productCost: number;
  category: string;
  weight: number;
  sellerTier: 'Gold' | 'Silver' | 'Standard';
  fulfillmentType: 'Flipkart Fulfillment' | 'Self Ship';
  shippingZone: 'Local' | 'Zonal' | 'National';
  gstRate: number;
  returnRate: number;
}

export interface FlipkartResults {
  commissionFee: number;
  fixedFee: number;
  collectionFee: number;
  shippingFee: number;
  gstOnFees: number;
  returnCost: number;
  totalFees: number;
  netRevenue: number;
  netProfit: number;
  netMargin: number;
  contributionMargin: number;
  roi: number;
}

function getFlipkartCommissionRate(category: string, tier: string): number {
  const tierMultiplier = tier === 'Gold' ? 0.9 : tier === 'Silver' ? 0.95 : 1;
  const baseRates: { [key: string]: number } = {
    'Electronics': 5.5, 'Mobile Phones': 3, 'Large Appliances': 4, 'Fashion': 13,
    'Footwear': 12, 'Home & Furniture': 11, 'Beauty & Personal Care': 12,
    'Books & Media': 10, 'Toys & Baby': 10, 'Sports & Fitness': 9,
    'Groceries': 6, 'Automotive': 7,
  };
  const base = baseRates[category] ?? 10;
  return parseFloat((base * tierMultiplier).toFixed(2));
}

function getFlipkartFixedFee(sellingPrice: number): number {
  if (sellingPrice < 100) return 10;
  if (sellingPrice < 250) return 20;
  if (sellingPrice < 500) return 30;
  if (sellingPrice < 1000) return 50;
  if (sellingPrice < 5000) return 75;
  return 100;
}

function getFlipkartCollectionFee(sellingPrice: number): number {
  if (sellingPrice <= 500) return 15;
  if (sellingPrice <= 2000) return 25;
  return 35;
}

function getFlipkartShippingFee(weight: number, zone: string, fulfillment: string): number {
  if (fulfillment === 'Flipkart Fulfillment') {
    const base = zone === 'Local' ? 30 : zone === 'Zonal' ? 45 : 65;
    const extra = weight > 0.5 ? Math.ceil((weight - 0.5) / 0.5) * 10 : 0;
    return base + extra;
  }
  const base = zone === 'Local' ? 40 : zone === 'Zonal' ? 60 : 85;
  const extra = weight > 0.5 ? Math.ceil((weight - 0.5) / 0.5) * 12 : 0;
  return base + extra;
}

export function calculateFlipkartProfit(inputs: FlipkartInputs): FlipkartResults {
  const { sellingPrice, productCost, category, weight, sellerTier, fulfillmentType, shippingZone, gstRate, returnRate } = inputs;

  const commissionRate = getFlipkartCommissionRate(category, sellerTier);
  const commissionFee = parseFloat(((sellingPrice * commissionRate) / 100).toFixed(2));
  const fixedFee = getFlipkartFixedFee(sellingPrice);
  const collectionFee = getFlipkartCollectionFee(sellingPrice);
  const shippingFee = getFlipkartShippingFee(weight, shippingZone, fulfillmentType);

  const feesBeforeGST = commissionFee + fixedFee + collectionFee + shippingFee;
  const gstOnFees = parseFloat((feesBeforeGST * (gstRate / 100)).toFixed(2));
  const returnCost = parseFloat(((returnRate / 100) * (shippingFee * 2 + productCost * 0.1)).toFixed(2));

  const totalFees = parseFloat((feesBeforeGST + gstOnFees + returnCost).toFixed(2));
  const netRevenue = parseFloat((sellingPrice - totalFees).toFixed(2));
  const netProfit = parseFloat((netRevenue - productCost).toFixed(2));
  const netMargin = sellingPrice > 0 ? parseFloat(((netProfit / sellingPrice) * 100).toFixed(2)) : 0;
  const contributionMargin = sellingPrice > 0 ? parseFloat(((netRevenue / sellingPrice) * 100).toFixed(2)) : 0;
  const roi = productCost > 0 ? parseFloat(((netProfit / productCost) * 100).toFixed(2)) : 0;

  return { commissionFee, fixedFee, collectionFee, shippingFee, gstOnFees, returnCost, totalFees, netRevenue, netProfit, netMargin, contributionMargin, roi };
}

export interface MeeshoInputs {
  sellingPrice: number;
  productCost: number;
  category: string;
  weight: number;
  commissionRate: number;
  shippingZone: 'Local' | 'Zonal' | 'National';
  gstRate: number;
  returnRate: number;
  advertisingCost: number;
}

export interface MeeshoResults {
  commissionFee: number;
  shippingFee: number;
  gstOnFees: number;
  returnCost: number;
  advertisingCost: number;
  totalFees: number;
  netRevenue: number;
  netProfit: number;
  netMargin: number;
  contributionMargin: number;
  roi: number;
}

function getMeeshoShippingFee(weight: number, zone: string): number {
  const base = zone === 'Local' ? 28 : zone === 'Zonal' ? 42 : 60;
  const extra = weight > 0.5 ? Math.ceil((weight - 0.5) / 0.5) * 8 : 0;
  return base + extra;
}

export function calculateMeeshoProfit(inputs: MeeshoInputs): MeeshoResults {
  const { sellingPrice, productCost, weight, commissionRate, shippingZone, gstRate, returnRate, advertisingCost } = inputs;

  const commissionFee = parseFloat(((sellingPrice * commissionRate) / 100).toFixed(2));
  const shippingFee = getMeeshoShippingFee(weight, shippingZone);
  const feesBeforeGST = commissionFee + shippingFee;
  const gstOnFees = parseFloat((feesBeforeGST * (gstRate / 100)).toFixed(2));
  const returnCost = parseFloat(((returnRate / 100) * (shippingFee * 2 + productCost * 0.05)).toFixed(2));

  const totalFees = parseFloat((feesBeforeGST + gstOnFees + returnCost + advertisingCost).toFixed(2));
  const netRevenue = parseFloat((sellingPrice - feesBeforeGST - gstOnFees - returnCost).toFixed(2));
  const netProfit = parseFloat((netRevenue - productCost - advertisingCost).toFixed(2));
  const netMargin = sellingPrice > 0 ? parseFloat(((netProfit / sellingPrice) * 100).toFixed(2)) : 0;
  const contributionMargin = sellingPrice > 0 ? parseFloat(((netRevenue / sellingPrice) * 100).toFixed(2)) : 0;
  const roi = productCost > 0 ? parseFloat(((netProfit / productCost) * 100).toFixed(2)) : 0;

  return { commissionFee, shippingFee, gstOnFees, returnCost, advertisingCost, totalFees, netRevenue, netProfit, netMargin, contributionMargin, roi };
}

export interface AmazonGlobalInputs {
  sellingPrice: number;
  productCost: number;
  currency: 'USD' | 'GBP' | 'EUR' | 'AED' | 'SGD';
  exchangeRate: number;
  category: string;
  weight: number;
  fulfillmentType: 'FBA' | 'FBM';
  marketplace: 'US' | 'UK' | 'UAE' | 'Singapore' | 'Germany';
  vatRate: number;
  shippingToWarehouseCost: number;
  returnRate: number;
}

export interface AmazonGlobalResults {
  sellingPriceINR: number;
  referralFee: number;
  referralFeeINR: number;
  fbaFee: number;
  fbaFeeINR: number;
  shippingToWarehouseCost: number;
  vatAmount: number;
  vatAmountINR: number;
  returnCost: number;
  totalFees: number;
  totalFeesINR: number;
  netRevenue: number;
  netRevenueINR: number;
  netProfit: number;
  netProfitINR: number;
  netMargin: number;
  roi: number;
}

function getGlobalReferralRate(category: string, marketplace: string): number {
  const usRates: { [key: string]: number } = {
    'Electronics': 8, 'Fashion': 17, 'Home & Kitchen': 15, 'Beauty': 8,
    'Books': 15, 'Toys': 15, 'Sports': 15, 'Grocery': 8,
  };
  const ukRates: { [key: string]: number } = {
    'Electronics': 7, 'Fashion': 15, 'Home & Kitchen': 15, 'Beauty': 8,
    'Books': 15, 'Toys': 15, 'Sports': 15, 'Grocery': 7,
  };
  if (marketplace === 'UK' || marketplace === 'Germany') return ukRates[category] ?? 15;
  return usRates[category] ?? 15;
}

function getGlobalFBAFee(weight: number, marketplace: string): number {
  const base = marketplace === 'US' ? 3.22 : marketplace === 'UK' ? 2.80 : marketplace === 'UAE' ? 12 : marketplace === 'Singapore' ? 4.5 : 3.0;
  const extra = weight > 0.5 ? (weight - 0.5) * (marketplace === 'US' ? 0.38 : 0.35) : 0;
  return parseFloat((base + extra).toFixed(2));
}

export function calculateAmazonGlobalProfit(inputs: AmazonGlobalInputs): AmazonGlobalResults {
  const { sellingPrice, productCost, exchangeRate, category, weight, fulfillmentType, marketplace, vatRate, shippingToWarehouseCost, returnRate } = inputs;

  const sellingPriceINR = parseFloat((sellingPrice * exchangeRate).toFixed(2));

  const referralRate = getGlobalReferralRate(category, marketplace);
  const referralFee = parseFloat(((sellingPrice * referralRate) / 100).toFixed(2));
  const referralFeeINR = parseFloat((referralFee * exchangeRate).toFixed(2));

  const fbaFee = fulfillmentType === 'FBA' ? getGlobalFBAFee(weight, marketplace) : 0;
  const fbaFeeINR = parseFloat((fbaFee * exchangeRate).toFixed(2));

  const vatAmount = parseFloat(((sellingPrice * vatRate) / 100).toFixed(2));
  const vatAmountINR = parseFloat((vatAmount * exchangeRate).toFixed(2));

  const returnCost = parseFloat(((returnRate / 100) * (fbaFee * 2 + (productCost / exchangeRate) * 0.05) * exchangeRate).toFixed(2));

  const totalFeesLocal = referralFee + fbaFee + vatAmount;
  const totalFeesINR = parseFloat((totalFeesLocal * exchangeRate + shippingToWarehouseCost + returnCost).toFixed(2));
  const totalFees = parseFloat(totalFeesLocal.toFixed(2));

  const netRevenue = parseFloat((sellingPrice - totalFees).toFixed(2));
  const netRevenueINR = parseFloat((sellingPriceINR - totalFeesINR).toFixed(2));

  const productCostLocal = parseFloat((productCost / exchangeRate).toFixed(2));
  const netProfit = parseFloat((netRevenue - productCostLocal).toFixed(2));
  const netProfitINR = parseFloat((netRevenueINR - productCost).toFixed(2));

  const netMargin = sellingPrice > 0 ? parseFloat(((netProfit / sellingPrice) * 100).toFixed(2)) : 0;
  const roi = productCost > 0 ? parseFloat(((netProfitINR / productCost) * 100).toFixed(2)) : 0;

  return {
    sellingPriceINR, referralFee, referralFeeINR, fbaFee, fbaFeeINR,
    shippingToWarehouseCost, vatAmount, vatAmountINR, returnCost,
    totalFees, totalFeesINR, netRevenue, netRevenueINR, netProfit, netProfitINR, netMargin, roi,
  };
}
