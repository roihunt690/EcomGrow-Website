import { useState } from 'react';
import { RotateCcw, TrendingUp, TrendingDown, Globe } from 'lucide-react';
import { Card } from './Card';
import { Link } from '../router';
import { calculateGlobalAmazonProfit, GlobalAmazonInputs, CountryKey, formatCurrency } from '../utils/globalCalculators';

interface DefaultInputs extends Partial<GlobalAmazonInputs> {}

interface Props {
  countryKey: CountryKey;
  currencySymbol: string;
  currencyCode: string;
  defaultInputs?: DefaultInputs;
  categories: Array<{ label: string; referralFee: number }>;
  vatLabel: string;
}

const DEFAULTS: GlobalAmazonInputs = {
  sellingPrice: 0,
  productCost: 0,
  shippingCost: 0,
  referralFeePercent: 15,
  fbaFulfillmentFee: 0,
  storageFee: 0,
  vatGstPercent: 0,
  advertisingCost: 0,
  returnRatePercent: 3,
};

export function AmazonCountryCalculator({ countryKey, currencySymbol, currencyCode, defaultInputs, categories, vatLabel }: Props) {
  const [inputs, setInputs] = useState<GlobalAmazonInputs>({ ...DEFAULTS, ...defaultInputs });
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.label || '');

  const fmt = (v: number) => formatCurrency(v, countryKey);

  const handleCategoryChange = (catLabel: string) => {
    setSelectedCategory(catLabel);
    const cat = categories.find(c => c.label === catLabel);
    if (cat) setInputs(prev => ({ ...prev, referralFeePercent: cat.referralFee }));
  };

  const handleReset = () => {
    setInputs({ ...DEFAULTS, ...defaultInputs });
    setSelectedCategory(categories[0]?.label || '');
  };

  const results = calculateGlobalAmazonProfit(inputs);
  const isProfit = results.netProfit >= 0;

  const field = (label: string, key: keyof GlobalAmazonInputs, suffix?: string, hint?: string) => (
    <div className="mb-4">
      <label className="block text-sm font-600 text-[#0B1F33] mb-1">{label}{hint && <span className="text-[#8CA9C0] font-400 ml-1 text-xs">{hint}</span>}</label>
      <div className="relative">
        <input
          type="number"
          min="0"
          value={inputs[key] as number}
          onChange={e => {
            const val = parseFloat(e.target.value);
            setInputs(prev => ({ ...prev, [key]: isNaN(val) ? 0 : Math.max(0, val) }));
          }}
          className="w-full border border-[#E6ECF2] rounded-lg px-4 py-3 text-sm text-[#0B1F33] focus:outline-none focus:border-[#0B1F33] bg-white"
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8CA9C0] font-500">{suffix}</span>}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-700 text-[#0B1F33]">Calculator Inputs</h2>
            <button onClick={handleReset} className="flex items-center gap-1.5 text-sm text-[#5E7F99] hover:text-[#0B1F33] transition-colors">
              <RotateCcw size={14} />
              Reset
            </button>
          </div>

          {field('Selling Price', 'sellingPrice', currencyCode)}
          {field('Product Cost (COGS)', 'productCost', currencyCode)}
          {field('Shipping to Warehouse', 'shippingCost', currencyCode)}

          <div className="mb-4">
            <label className="block text-sm font-600 text-[#0B1F33] mb-1">Category</label>
            <select
              value={selectedCategory}
              onChange={e => handleCategoryChange(e.target.value)}
              className="w-full border border-[#E6ECF2] rounded-lg px-4 py-3 text-sm text-[#0B1F33] focus:outline-none focus:border-[#0B1F33] bg-white"
            >
              {categories.map(c => (
                <option key={c.label} value={c.label}>{c.label} ({c.referralFee}%)</option>
              ))}
            </select>
          </div>

          {field('Referral Fee %', 'referralFeePercent', '%')}
          {field('FBA Fulfillment Fee', 'fbaFulfillmentFee', currencyCode)}
          {field('Monthly Storage Fee', 'storageFee', currencyCode)}
          {field(`${vatLabel} %`, 'vatGstPercent', '%')}
          {field('Advertising Cost / Unit', 'advertisingCost', currencyCode)}
          {field('Return Rate', 'returnRatePercent', '%', '(per 100 units)')}
        </Card>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Card className={`border-l-4 ${isProfit ? 'border-l-[#059669]' : 'border-l-[#DC2626]'}`}>
            <div className="text-xs text-[#8CA9C0] font-500 uppercase tracking-wider mb-1">Net Profit</div>
            <div className={`text-2xl font-800 flex items-center gap-1 ${isProfit ? 'text-[#059669]' : 'text-[#DC2626]'}`}>
              {isProfit ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
              {fmt(results.netProfit)}
            </div>
          </Card>

          <Card className={`border-l-4 ${isProfit ? 'border-l-[#059669]' : 'border-l-[#DC2626]'}`}>
            <div className="text-xs text-[#8CA9C0] font-500 uppercase tracking-wider mb-1">Profit %</div>
            <div className={`text-2xl font-800 ${isProfit ? 'text-[#059669]' : 'text-[#DC2626]'}`}>
              {results.profitPercent.toFixed(1)}%
            </div>
          </Card>

          <Card>
            <div className="text-xs text-[#8CA9C0] font-500 uppercase tracking-wider mb-1">Net Revenue</div>
            <div className="text-2xl font-800 text-[#0B1F33]">{fmt(results.netRevenue)}</div>
          </Card>

          <Card>
            <div className="text-xs text-[#8CA9C0] font-500 uppercase tracking-wider mb-1">Contribution Margin</div>
            <div className="text-2xl font-800 text-[#0B1F33]">{results.contributionMargin.toFixed(1)}%</div>
          </Card>
        </div>

        <Card>
          <h3 className="text-base font-700 text-[#0B1F33] mb-4">Total Amazon Fees Breakdown</h3>
          <div className="space-y-2">
            <FeeRow label="Selling Price" value={fmt(inputs.sellingPrice)} positive />
            <FeeRow label="Referral Fee" value={fmt(results.referralFee)} />
            <FeeRow label="FBA Fulfillment Fee" value={fmt(results.fbaFulfillmentFee)} />
            <FeeRow label="Storage Fee" value={fmt(results.storageFee)} />
            <FeeRow label={vatLabel} value={fmt(results.vatGstAmount)} />
            <FeeRow label="Return Cost (est.)" value={fmt(results.returnCost)} />
            <div className="border-t-2 border-[#0B1F33] pt-3 mt-3">
              <FeeRow label="Total Amazon Fees" value={fmt(results.totalAmazonFees)} bold />
            </div>
            <FeeRow label="Net Revenue" value={fmt(results.netRevenue)} bold positive={results.netRevenue >= 0} />
            <FeeRow label="Product Cost" value={fmt(inputs.productCost)} />
            <FeeRow label="Shipping Cost" value={fmt(inputs.shippingCost)} />
            <FeeRow label="Advertising Cost" value={fmt(results.advertisingCost)} />
            <div className="border-t-2 border-[#0B1F33] pt-3 mt-3">
              <FeeRow label="Net Profit" value={fmt(results.netProfit)} bold positive={isProfit} />
            </div>
          </div>
        </Card>

        <Card className="bg-[#F2F4F8]">
          <div className="flex items-start gap-3">
            <Globe size={20} className="text-[#113A63] mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-700 text-[#0B1F33] mb-1">EcomGrow Marketplace Intelligence</div>
              <p className="text-xs text-[#5E7F99] leading-relaxed mb-3">
                This tool is part of EcomGrow's Marketplace Revenue Intelligence System. Get a personalized fee audit and profit optimization roadmap for your store.
              </p>
              <Link href="/contact">
                <button className="bg-[#0B1F33] text-white text-xs font-600 px-4 py-2 rounded-lg hover:bg-[#113A63] transition-colors">
                  Request Profit Audit
                </button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function FeeRow({ label, value, bold, positive }: { label: string; value: string; bold?: boolean; positive?: boolean }) {
  const valueColor = positive === undefined ? 'text-[#DC2626]' : positive ? 'text-[#059669]' : 'text-[#DC2626]';
  return (
    <div className={`flex justify-between py-1.5 border-b border-[#E6ECF2] last:border-0 ${bold ? 'font-700' : ''}`}>
      <span className={`text-sm ${bold ? 'text-[#0B1F33]' : 'text-[#5E7F99]'}`}>{label}</span>
      <span className={`text-sm ${bold ? valueColor : 'text-[#DC2626]'} ${positive && bold ? 'text-[#059669]' : ''}`}>{value}</span>
    </div>
  );
}
