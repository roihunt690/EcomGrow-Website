import { ArrowRight, Calculator, Globe, ShoppingBag, Package, BarChart3, TrendingUp, MapPin, Receipt, ShoppingCart, Boxes, Users, Target, Layers, Zap } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';
import { Button } from '../components/Button';

interface CalculatorCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  badge?: string;
  badgeColor?: string;
  accent: string;
}

const CALCULATORS: CalculatorCard[] = [
  {
    icon: <ShoppingBag size={24} />,
    title: 'Amazon India Profit Calculator',
    description: 'Calculate exact net profit after referral fees, FBA charges, closing fees, and GST. The most complete Amazon India fee calculator for 2026.',
    href: '/calculators/amazon-india-profit-calculator',
    badge: 'Most Popular',
    badgeColor: 'bg-[#FEF3C7] text-[#92400E]',
    accent: '#FF9900',
  },
  {
    icon: <Package size={24} />,
    title: 'Flipkart Seller Fee Calculator',
    description: 'Full Flipkart fee breakdown including commission, fixed fee, collection fee, shipping, and GST. Supports Gold, Silver, and Standard seller tiers.',
    href: '/calculators/flipkart-seller-fee-calculator',
    badge: 'Updated 2026',
    badgeColor: 'bg-[#DBEAFE] text-[#1E40AF]',
    accent: '#047BD5',
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'Meesho Profit Calculator',
    description: 'Calculate Meesho net profit after shipping fees, GST, return costs, and advertising. Built for India\'s fastest-growing social commerce marketplace.',
    href: '/calculators/meesho-profit-calculator',
    badge: '0% Commission',
    badgeColor: 'bg-[#FCE7F3] text-[#9D174D]',
    accent: '#F43397',
  },
  {
    icon: <Globe size={24} />,
    title: 'Amazon Global Calculator',
    description: 'Calculate profit for Amazon US, UK, UAE, Singapore, and Germany — with INR conversion, VAT modeling, and warehouse shipping costs for Indian exporters.',
    href: '/calculators/amazon-global-calculator',
    badge: '5 Marketplaces',
    badgeColor: 'bg-[#ECFDF5] text-[#065F46]',
    accent: '#10B981',
  },
  {
    icon: <Package size={24} />,
    title: 'Amazon Volumetric Weight Calculator',
    description: 'Calculate dimensional weight using package dimensions. Estimate chargeable weight for Amazon, Shiprocket, Delhivery, and Bluedart shipments. Built for Indian sellers.',
    href: '/calculators/amazon-volumetric-weight-calculator-india',
    badge: 'Free Tool',
    badgeColor: 'bg-[#ECFDF5] text-[#065F46]',
    accent: '#10B981',
  },
  {
    icon: <Package size={24} />,
    title: 'Meesho Shipping Weight Calculator',
    description: 'Calculate volumetric weight, chargeable weight, and courier billing slab weight for Meesho shipments. Estimate shipping cost before you list.',
    href: '/calculators/meesho-shipping-weight-calculator',
    badge: 'New',
    badgeColor: 'bg-[#FCE7F3] text-[#9D174D]',
    accent: '#F43397',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Break Even ROAS Calculator',
    description: 'Find the minimum ROAS your ad campaigns must hit before they become profitable. Includes ROAS simulator table and contribution margin breakdown.',
    href: '/calculators/break-even-roas-calculator',
    badge: 'New',
    badgeColor: 'bg-[#DBEAFE] text-[#1E40AF]',
    accent: '#0B6FFF',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Profit Margin Calculator',
    description: 'Calculate profit, profit margin %, markup %, and break-even price for any ecommerce product. Instant scenario table across price points. Beginner friendly.',
    href: '/calculators/profit-margin-calculator',
    badge: 'New',
    badgeColor: 'bg-[#DCFCE7] text-[#15803D]',
    accent: '#16A34A',
  },
  {
    icon: <Users size={24} />,
    title: 'CAC Calculator',
    description: 'Calculate your true Customer Acquisition Cost from ad spend, salaries, tools, and agency fees. Includes LTV:CAC ratio, scenario table, and industry benchmarks.',
    href: '/calculators/cac-calculator',
    badge: 'New',
    badgeColor: 'bg-[#DBEAFE] text-[#1E40AF]',
    accent: '#1D4ED8',
  },
  {
    icon: <Package size={24} />,
    title: 'Amazon FBA Calculator',
    description: 'Estimate Amazon FBA fees, referral fees, total cost, net profit, and break-even ROAS for any product. Includes price scenario table and referral fee guide by category.',
    href: '/calculators/amazon-fba-calculator',
    badge: 'New',
    badgeColor: 'bg-[#FFEDD5] text-[#C2410C]',
    accent: '#E17229',
  },
  {
    icon: <ShoppingBag size={24} />,
    title: 'eBay Fee Calculator',
    description: 'Calculate eBay final value fees, payment processing, promoted listing costs, international fees, and real profit. Supports all seller levels and categories.',
    href: '/calculators/ebay-fee-calculator',
    badge: 'USD + INR',
    badgeColor: 'bg-[#DBEAFE] text-[#1E3A8A]',
    accent: '#3B82F6',
  },
  {
    icon: <ShoppingBag size={24} />,
    title: 'Etsy Fee Calculator',
    description: 'Estimate Etsy listing fees, transaction fees, payment processing charges, and advertising costs. Supports USD and INR with instant profit calculation.',
    href: '/calculators/etsy-fee-calculator',
    badge: 'USD + INR',
    badgeColor: 'bg-[#FEF3C7] text-[#92400E]',
    accent: '#F97316',
  },
  {
    icon: <Receipt size={24} />,
    title: 'GST Calculator for Ecommerce',
    description: 'Calculate GST amount, GST inclusive price, and GST exclusive base price instantly. Supports 0%, 5%, 12%, 18%, and 28% GST rates. Add or remove GST in one click.',
    href: '/calculators/gst-calculator-india',
    badge: 'India GST',
    badgeColor: 'bg-[#ECFDF5] text-[#065F46]',
    accent: '#059669',
  },
  {
    icon: <ShoppingCart size={24} />,
    title: 'Walmart Seller Fee Calculator',
    description: 'Calculate Walmart referral fees, WFS costs, net profit, and profit margin for any product. Full 2026 fee breakdown by category with real-time instant results.',
    href: '/calculators/walmart-seller-fee-calculator',
    badge: 'USD · Global',
    badgeColor: 'bg-[#EFF6FF] text-[#1D4ED8]',
    accent: '#0061D5',
  },
  {
    icon: <Boxes size={24} />,
    title: 'Alibaba Fees Calculator',
    description: 'Estimate Alibaba commission fees, payment processing fees, import duty, net profit, profit margin, and break-even price. Includes MOQ inventory investment estimate.',
    href: '/calculators/alibaba-fees-calculator',
    badge: 'USD · Sourcing',
    badgeColor: 'bg-[#FFF7ED] text-[#92400E]',
    accent: '#EA580C',
  },
  {
    icon: <Package size={24} />,
    title: 'Amazon Storage Fee Calculator India',
    description: 'Estimate Amazon FBA monthly storage fees based on product dimensions, units stored, and duration. Calculate cost per unit, 3-month and 6-month storage cost for inventory planning.',
    href: '/calculators/amazon-storage-fee-calculator-india',
    badge: 'FBA Tool',
    badgeColor: 'bg-[#FFEDD5] text-[#C2410C]',
    accent: '#E17229',
  },
  {
    icon: <Target size={24} />,
    title: 'Amazon Break Even ACoS Calculator',
    description: 'Find the maximum Advertising Cost of Sale your product can afford before Amazon ads stop being profitable. Enter your costs and instantly see your break even ACoS percentage.',
    href: '/calculators/amazon-break-even-acos-calculator',
    badge: 'PPC Tool',
    badgeColor: 'bg-[#FFEDD5] text-[#C2410C]',
    accent: '#E17229',
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'Amazon ACoS Calculator',
    description: 'Calculate your Amazon Advertising Cost of Sale (ACoS) from ad spend and revenue. Understand if your campaigns are profitable and compare against your target ACoS.',
    href: '/calculators/amazon-acos-calculator',
    badge: 'PPC Tool',
    badgeColor: 'bg-[#FFEDD5] text-[#C2410C]',
    accent: '#E17229',
  },
  {
    icon: <Layers size={24} />,
    title: 'Amazon Size Tier Calculator',
    description: 'Identify the Amazon FBA size tier for your product — Small Standard, Large Standard, or Oversize — based on dimensions and weight. Estimate FBA fee tier instantly.',
    href: '/calculators/amazon-size-tier-calculator',
    badge: 'FBA Tool',
    badgeColor: 'bg-[#FFEDD5] text-[#C2410C]',
    accent: '#E17229',
  },
  {
    icon: <Zap size={24} />,
    title: 'Amazon PPC Break Even Calculator',
    description: 'Calculate the maximum PPC advertising spend your product can afford before losing profit. Enter all costs to instantly get your break even ACoS and safe advertising limit.',
    href: '/calculators/amazon-ppc-break-even-calculator',
    badge: 'PPC Tool',
    badgeColor: 'bg-[#FFEDD5] text-[#C2410C]',
    accent: '#E17229',
  },
  {
    icon: <Zap size={24} />,
    title: 'Blinkit Fee Calculator',
    description: 'Estimate Blinkit commission, GST, total selling cost, and net profit before listing your product. Built for Indian brands and quick commerce sellers.',
    href: '/calculators/blinkit-seller-fee-calculator',
    badge: 'Quick Commerce',
    badgeColor: 'bg-[#DCFCE7] text-[#15803D]',
    accent: '#00C851',
  },
];

const HOW_IT_HELPS = [
  {
    icon: <TrendingUp size={20} />,
    title: 'Price Products Correctly',
    description: 'Know your exact break-even price before listing. Never sell at a loss due to miscalculated fees.',
  },
  {
    icon: <Calculator size={20} />,
    title: 'Compare Marketplaces',
    description: 'Run the same product through multiple calculators to identify which platform delivers the best margin.',
  },
  {
    icon: <BarChart3 size={20} />,
    title: 'Model Scenarios',
    description: 'Test different price points, fulfillment methods, and categories to find your optimal selling strategy.',
  },
  {
    icon: <Globe size={20} />,
    title: 'Plan Global Expansion',
    description: 'Evaluate international marketplace economics in INR terms before committing to export inventory.',
  },
];

interface GlobalCalcCard {
  flag: string;
  country: string;
  currency: string;
  marketplace: string;
  href: string;
  tag?: string;
}

const GLOBAL_CALCULATORS: GlobalCalcCard[] = [
  { flag: '🇺🇸', country: 'United States', currency: 'USD', marketplace: 'amazon.com', href: '/amazon-profit-calculator/us', tag: 'Largest Market' },
  { flag: '🇬🇧', country: 'United Kingdom', currency: 'GBP', marketplace: 'amazon.co.uk', href: '/amazon-profit-calculator/uk', tag: 'Post-Brexit VAT' },
  { flag: '🇩🇪', country: 'Germany', currency: 'EUR', marketplace: 'amazon.de', href: '/amazon-profit-calculator/germany', tag: '19% MwSt' },
  { flag: '🇯🇵', country: 'Japan', currency: 'JPY', marketplace: 'amazon.co.jp', href: '/amazon-profit-calculator/japan', tag: '10% Tax' },
  { flag: '🇮🇳', country: 'India', currency: 'INR', marketplace: 'amazon.in', href: '/amazon-profit-calculator/india', tag: '18% GST' },
  { flag: '🇨🇦', country: 'Canada', currency: 'CAD', marketplace: 'amazon.ca', href: '/amazon-profit-calculator/canada', tag: 'HST / GST' },
  { flag: '🇫🇷', country: 'France', currency: 'EUR', marketplace: 'amazon.fr', href: '/amazon-profit-calculator/france', tag: '20% TVA' },
  { flag: '🇮🇹', country: 'Italy', currency: 'EUR', marketplace: 'amazon.it', href: '/amazon-profit-calculator/italy', tag: '22% IVA' },
  { flag: '🇪🇸', country: 'Spain', currency: 'EUR', marketplace: 'amazon.es', href: '/amazon-profit-calculator/spain', tag: '21% IVA' },
  { flag: '🇦🇺', country: 'Australia', currency: 'AUD', marketplace: 'amazon.com.au', href: '/amazon-profit-calculator/australia', tag: '10% GST' },
  { flag: '🇦🇪', country: 'UAE', currency: 'AED', marketplace: 'amazon.ae', href: '/amazon-profit-calculator/uae', tag: '5% VAT' },
  { flag: '🇸🇦', country: 'Saudi Arabia', currency: 'SAR', marketplace: 'amazon.sa', href: '/amazon-profit-calculator/saudi-arabia', tag: '15% VAT' },
  { flag: '🇲🇽', country: 'Mexico', currency: 'MXN', marketplace: 'amazon.com.mx', href: '/amazon-profit-calculator/mexico', tag: '16% IVA' },
  { flag: '🇳🇱', country: 'Netherlands', currency: 'EUR', marketplace: 'amazon.nl', href: '/amazon-profit-calculator/netherlands', tag: '21% BTW' },
  { flag: '🇧🇷', country: 'Brazil', currency: 'BRL', marketplace: 'amazon.com.br', href: '/amazon-profit-calculator/brazil', tag: 'ICMS Complex' },
];

export function CalculatorsPage() {
  return (
    <>
      <SEOHead
        title="Free Ecommerce Profit Calculators 2026 – Amazon, Flipkart, Meesho, eBay, Etsy | EcomGrow"
        description="Free professional profit calculators for Amazon India, Flipkart, Meesho, eBay, Etsy, and Amazon global (15 countries). Calculate exact fees, profit margins, and net revenue. Break even ROAS, volumetric weight, and shipping cost calculators included."
        canonical="https://ecomgrow.in/calculators"
        keywords="amazon profit calculator india, flipkart fee calculator, meesho profit calculator, ebay fee calculator, etsy fee calculator, break even roas calculator, volumetric weight calculator india, ecommerce profit calculator 2026, marketplace fee calculator india, amazon fba calculator india"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Ecommerce Profit Calculator Suite',
            description: 'Free professional profit calculators for Amazon India, Flipkart, Meesho, eBay, Etsy, and Amazon global marketplaces.',
            url: 'https://ecomgrow.in/calculators',
            hasPart: [
              { '@type': 'SoftwareApplication', name: 'Amazon India Profit Calculator', url: 'https://ecomgrow.in/calculators/amazon-india-profit-calculator' },
              { '@type': 'SoftwareApplication', name: 'Flipkart Seller Fee Calculator', url: 'https://ecomgrow.in/calculators/flipkart-seller-fee-calculator' },
              { '@type': 'SoftwareApplication', name: 'Meesho Profit Calculator', url: 'https://ecomgrow.in/calculators/meesho-profit-calculator' },
              { '@type': 'SoftwareApplication', name: 'Amazon Global Calculator', url: 'https://ecomgrow.in/calculators/amazon-global-calculator' },
              { '@type': 'SoftwareApplication', name: 'Amazon Volumetric Weight Calculator', url: 'https://ecomgrow.in/calculators/amazon-volumetric-weight-calculator-india' },
              { '@type': 'SoftwareApplication', name: 'Meesho Shipping Weight Calculator', url: 'https://ecomgrow.in/calculators/meesho-shipping-weight-calculator' },
              { '@type': 'SoftwareApplication', name: 'Break Even ROAS Calculator', url: 'https://ecomgrow.in/calculators/break-even-roas-calculator' },
              { '@type': 'SoftwareApplication', name: 'eBay Fee Calculator', url: 'https://ecomgrow.in/calculators/ebay-fee-calculator' },
              { '@type': 'SoftwareApplication', name: 'Etsy Fee Calculator', url: 'https://ecomgrow.in/calculators/etsy-fee-calculator' },
              { '@type': 'SoftwareApplication', name: 'GST Calculator for Ecommerce', url: 'https://ecomgrow.in/calculators/gst-calculator-india' },
              { '@type': 'SoftwareApplication', name: 'Walmart Seller Fee Calculator', url: 'https://ecomgrow.in/calculators/walmart-seller-fee-calculator' },
              { '@type': 'SoftwareApplication', name: 'Alibaba Fees Calculator', url: 'https://ecomgrow.in/calculators/alibaba-fees-calculator' },
            ],
          },
        ]}
      />

      <section className="bg-[#F8FAFC] py-10 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[{ label: 'Calculators', href: '/calculators' }]} />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EFF6FF] rounded-full text-xs font-600 text-[#1D4ED8] mb-4">
              <Calculator size={13} />
              Marketplace Intelligence Tools
            </div>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Indian Marketplace Calculators
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Professional fee and profit calculators for Amazon India, Flipkart, Meesho, and Amazon Global. Accurate, updated for 2026, and designed to give Indian D2C sellers complete cost visibility before every listing decision.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CALCULATORS.map((calc) => (
              <Link key={calc.href} href={calc.href} className="group block">
                <div className="h-full bg-white border border-[#E5E7EB] rounded-2xl p-7 hover:shadow-lg hover:border-[#D1D5DB] transition-all duration-200">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: calc.accent + '15', color: calc.accent }}>
                      {calc.icon}
                    </div>
                    {calc.badge && (
                      <span className={`text-xs font-600 px-2.5 py-1 rounded-full ${calc.badgeColor}`}>
                        {calc.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-700 text-[#0B1F33] mb-2 group-hover:text-[#113A63] transition-colors">
                    {calc.title}
                  </h2>
                  <p className="text-[#6B7280] text-sm leading-relaxed mb-5">
                    {calc.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-600" style={{ color: calc.accent }}>
                    Open Calculator
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EFF6FF] rounded-full text-xs font-600 text-[#1D4ED8] mb-4">
                <Globe size={13} />
                Amazon Global Marketplace Calculators
              </div>
              <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">
                Amazon Profit Calculator — 15 Countries
              </h2>
              <p className="text-[#6B7280] max-w-2xl leading-relaxed">
                Country-specific Amazon profit calculators covering all major global marketplaces. Each calculator includes local VAT/GST rates, FBA fee structures, referral fee schedules, and country-specific compliance costs.
              </p>
            </div>
            <Link href="/amazon-profit-calculator" className="flex-shrink-0 inline-flex items-center gap-2 text-sm font-600 text-[#1D4ED8] hover:text-[#1E40AF] transition-colors">
              View Global Hub
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {GLOBAL_CALCULATORS.map((calc) => (
              <Link key={calc.href} href={calc.href} className="group block">
                <article className="h-full bg-white border border-[#E5E7EB] rounded-xl p-5 hover:shadow-md hover:border-[#BFDBFE] transition-all duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl leading-none">{calc.flag}</span>
                    {calc.tag && (
                      <span className="text-[10px] font-600 bg-[#F0F6FF] text-[#1D4ED8] px-2 py-0.5 rounded-full">
                        {calc.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-700 text-[#0B1F33] mb-1 group-hover:text-[#1D4ED8] transition-colors leading-snug">
                    Amazon {calc.country} Profit Calculator
                  </h3>
                  <div className="flex items-center gap-1.5 mb-3">
                    <MapPin size={10} className="text-[#9CA3AF]" />
                    <span className="text-[11px] text-[#9CA3AF]">{calc.marketplace}</span>
                    <span className="text-[11px] text-[#9CA3AF]">·</span>
                    <span className="text-[11px] font-600 text-[#6B7280]">{calc.currency}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-600 text-[#1D4ED8]">
                    Calculate
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">How This Calculator Suite Helps D2C Sellers</h2>
            <p className="text-[#6B7280] leading-relaxed">
              Built specifically for Indian D2C brands and marketplace sellers who need accurate data to make profitable decisions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_HELPS.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#1D4ED8] mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-700 text-[#0B1F33] mb-2">{item.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <article>
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-5">Why Accurate Fee Calculation Matters for Indian Sellers</h2>
            <p className="text-[#4B5563] leading-relaxed mb-5">
              Marketplace fee structures in India are complex and multi-layered. Amazon India charges referral fees, closing fees, FBA fees, shipping fees, and 18% GST on all fees. Flipkart adds commission, fixed fee, and collection fee on top. Meesho's zero-commission model is misleading without accounting for shipping fees, GST, and high return rates. Selling on any Indian marketplace without accurate fee calculation is one of the most common reasons D2C brands experience margin erosion at scale.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-8">
              Our marketplace calculator suite was built by EcomGrow — India's specialist D2C profitability consultancy — to give sellers the same analytical tools used by enterprise marketplace teams. Whether you're launching your first product or managing a multi-crore GMV operation, these calculators help you understand your true unit economics.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">How to Use These Calculators for Maximum Impact</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Start with the calculator for your target marketplace. Input your actual product cost (including all costs until the product reaches the warehouse — manufacturing, packaging, quality control, freight to fulfillment center). Enter your planned selling price and select the correct category.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Review the net margin output. If the margin is below 20%, you need to either reduce product cost, increase selling price, or choose a different fulfillment method. Run the same inputs through multiple marketplace calculators to identify which platform is most profitable for your specific product.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-8">
              Use the return rate input to model worst-case scenarios, especially for fashion categories where returns can reach 30-40%. A product with 25% margin at 5% return rate may be unprofitable at 30% return rate — this calculator helps you identify that risk before investing in inventory.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Marketplace Comparison: Amazon India vs Flipkart vs Meesho</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Each marketplace has distinct fee structures and buyer demographics. Amazon India generally delivers higher selling prices but higher total fees (especially FBA and GST impact). Flipkart has a strong mid-market buyer base with competitive commission rates and a meaningful seller tier program. Meesho excels for value-priced fashion and lifestyle products with its zero-commission model but requires strong return management.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-8">
              For most D2C brands, a multi-marketplace strategy delivers the best combination of reach and profitability. Use Amazon for premium positioning and FBA-driven conversion, Flipkart for mid-market volume, and Meesho for value-segment penetration and new customer acquisition. Each channel requires different pricing strategies — use these calculators to build channel-specific pricing models.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Going Global: When to Add International Marketplaces</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              International marketplace expansion becomes viable when you have a proven product with consistent demand on Indian marketplaces, unit economics that support the higher complexity of cross-border selling, and operational capacity to manage international fulfillment. Products with strong cultural differentiation (ethnic fashion, Ayurvedic beauty, yoga accessories, Indian food products) often find less competition and higher margins in international markets.
            </p>
            <p className="text-[#4B5563] leading-relaxed">
              Use our Amazon Global Calculator to model your economics before committing to international inventory. Focus on UAE as the easiest entry point (proximity, Indian diaspora, low VAT), then US for scale. Ensure your per-unit economics support at least 20% net margin in INR terms after all international costs before scaling.
            </p>
          </article>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EFF6FF] rounded-full text-xs font-600 text-[#1D4ED8] mb-4">
              <Calculator size={13} />
              Complete Calculator Directory
            </div>
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">All Profit Calculators</h2>
            <p className="text-[#6B7280] max-w-2xl leading-relaxed">
              Every marketplace calculator in one place. Select any tool below to calculate exact fees, margins, and net profit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-[11px] font-700 uppercase tracking-widest text-[#1D4ED8] mb-4 pb-2 border-b border-[#E5E7EB]">India Marketplaces</p>
              <ul className="space-y-3">
                {[
                  { label: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator' },
                  { label: 'Flipkart Seller Fee Calculator', href: '/calculators/flipkart-seller-fee-calculator' },
                  { label: 'Meesho Profit Calculator', href: '/calculators/meesho-profit-calculator' },
                  { label: 'Amazon Global (INR) Calculator', href: '/calculators/amazon-global-calculator' },
                  { label: 'GST Calculator for Ecommerce', href: '/calculators/gst-calculator-india' },
                  { label: 'Walmart Seller Fee Calculator', href: '/calculators/walmart-seller-fee-calculator' },
                  { label: 'Alibaba Fees Calculator', href: '/calculators/alibaba-fees-calculator' },
                  { label: 'Profit Margin Calculator', href: '/calculators/profit-margin-calculator' },
                  { label: 'CAC Calculator', href: '/calculators/cac-calculator' },
                  { label: 'Amazon FBA Calculator', href: '/calculators/amazon-fba-calculator' },
                  { label: 'Amazon Storage Fee Calculator', href: '/calculators/amazon-storage-fee-calculator-india' },
                  { label: 'Amazon Break Even ACoS Calculator', href: '/calculators/amazon-break-even-acos-calculator' },
                ].map(item => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center gap-2 text-sm text-[#4B5563] hover:text-[#1D4ED8] transition-colors group">
                      <ArrowRight size={13} className="text-[#9CA3AF] group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-700 uppercase tracking-widest text-[#1D4ED8] mb-4 pb-2 border-b border-[#E5E7EB]">Amazon – Americas & Pacific</p>
              <ul className="space-y-3">
                {[
                  { label: 'Amazon US Profit Calculator', href: '/amazon-profit-calculator/us', flag: '🇺🇸' },
                  { label: 'Amazon Canada Profit Calculator', href: '/amazon-profit-calculator/canada', flag: '🇨🇦' },
                  { label: 'Amazon Mexico Profit Calculator', href: '/amazon-profit-calculator/mexico', flag: '🇲🇽' },
                  { label: 'Amazon Brazil Profit Calculator', href: '/amazon-profit-calculator/brazil', flag: '🇧🇷' },
                  { label: 'Amazon Australia Profit Calculator', href: '/amazon-profit-calculator/australia', flag: '🇦🇺' },
                ].map(item => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center gap-2 text-sm text-[#4B5563] hover:text-[#1D4ED8] transition-colors group">
                      <span className="text-base leading-none flex-shrink-0">{item.flag}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-700 uppercase tracking-widest text-[#1D4ED8] mb-4 pb-2 border-b border-[#E5E7EB]">Amazon – Europe</p>
              <ul className="space-y-3">
                {[
                  { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', flag: '🇬🇧' },
                  { label: 'Amazon Germany Profit Calculator', href: '/amazon-profit-calculator/germany', flag: '🇩🇪' },
                  { label: 'Amazon France Profit Calculator', href: '/amazon-profit-calculator/france', flag: '🇫🇷' },
                  { label: 'Amazon Italy Profit Calculator', href: '/amazon-profit-calculator/italy', flag: '🇮🇹' },
                  { label: 'Amazon Spain Profit Calculator', href: '/amazon-profit-calculator/spain', flag: '🇪🇸' },
                  { label: 'Amazon Netherlands Profit Calculator', href: '/amazon-profit-calculator/netherlands', flag: '🇳🇱' },
                ].map(item => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center gap-2 text-sm text-[#4B5563] hover:text-[#1D4ED8] transition-colors group">
                      <span className="text-base leading-none flex-shrink-0">{item.flag}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-700 uppercase tracking-widest text-[#1D4ED8] mb-4 pb-2 border-b border-[#E5E7EB]">Amazon – Asia & Middle East</p>
              <ul className="space-y-3">
                {[
                  { label: 'Amazon Japan Profit Calculator', href: '/amazon-profit-calculator/japan', flag: '🇯🇵' },
                  { label: 'Amazon India FBA Calculator', href: '/amazon-profit-calculator/india', flag: '🇮🇳' },
                  { label: 'Amazon UAE Profit Calculator', href: '/amazon-profit-calculator/uae', flag: '🇦🇪' },
                  { label: 'Amazon Saudi Arabia Calculator', href: '/amazon-profit-calculator/saudi-arabia', flag: '🇸🇦' },
                ].map(item => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center gap-2 text-sm text-[#4B5563] hover:text-[#1D4ED8] transition-colors group">
                      <span className="text-base leading-none flex-shrink-0">{item.flag}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0B1F33]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-800 text-white mb-4">Need a Complete Profitability Audit?</h2>
          <p className="text-[#8CA9C0] leading-relaxed mb-8 max-w-xl mx-auto">
            Our tools give you the numbers. Our team gives you the strategy. Get a detailed analysis of your marketplace economics and a custom roadmap to profitable scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="secondary" className="px-8">
                Book a Strategy Call
              </Button>
            </Link>
            <Link href="/contact">
              <button className="px-8 py-3 border border-[#5E7F99] text-[#B3C5D6] rounded-lg font-600 hover:border-[#8CA9C0] hover:text-white transition-colors text-sm">
                Request a Profitability Audit
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
