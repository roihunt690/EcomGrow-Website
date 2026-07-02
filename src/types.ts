export interface Calculator {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface Guide {
  id: string;
  title: string;
  category: string;
  readTime: string;
  url: string;
  excerpt: string;
}

export interface AmazonCalculatorInputs {
  sellingPrice: number;
  productCost: number;
  category: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  fulfillmentType: 'FBA' | 'FBM';
  shippingType: 'Local' | 'Regional' | 'National';
  gstEnabled: boolean;
}

export interface CalculatorResults {
  settlement: number;
  netProfit: number;
  netMargin: number;
  roi: number;
  referralFee: number;
  closingFee: number;
  shippingFee: number;
  fbaFee: number;
  gstImpact: number;
  totalFees: number;
}
