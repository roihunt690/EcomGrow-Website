import { Component, ErrorInfo, ReactNode } from 'react';
import { Router } from './router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
          <h1 className="text-2xl font-bold text-[#0B1F33] mb-3">Something went wrong</h1>
          <p className="text-[#6B7280] mb-6">Please try refreshing the page.</p>
          <button
            onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
            className="px-6 py-2.5 bg-[#0B1F33] text-white rounded-lg font-semibold text-sm hover:bg-[#0D2A47] transition-colors"
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
import { HomePage } from './pages/HomePage';
import { AmazonIndiaCalculator } from './pages/AmazonIndiaCalculator';
import { FlipkartCalculator } from './pages/FlipkartCalculator';
import { MeeshoCalculator } from './pages/MeeshoCalculator';
import { AmazonGlobalCalculator } from './pages/AmazonGlobalCalculator';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { GuidesPage } from './pages/GuidesPage';
import { BlogPage } from './pages/BlogPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { FAQPage } from './pages/FAQPage';
import { ProfitabilityAuditPage } from './pages/services/ProfitabilityAuditPage';
import { ROIOptimizationPage } from './pages/services/ROIOptimizationPage';
import { MarketplaceStrategyPage } from './pages/services/MarketplaceStrategyPage';
import { FeeAnalysisPage } from './pages/services/FeeAnalysisPage';
import { StrategicConsultingPage } from './pages/services/StrategicConsultingPage';
import { CareerPage } from './pages/CareerPage';
import { GlobalHubPage } from './pages/amazon-profit-calculator/GlobalHubPage';
import { USCalculator } from './pages/amazon-profit-calculator/USCalculator';
import { GermanyCalculator } from './pages/amazon-profit-calculator/GermanyCalculator';
import { UKCalculator } from './pages/amazon-profit-calculator/UKCalculator';
import { JapanCalculator } from './pages/amazon-profit-calculator/JapanCalculator';
import { IndiaCalculator } from './pages/amazon-profit-calculator/IndiaCalculator';
import { CanadaCalculator } from './pages/amazon-profit-calculator/CanadaCalculator';
import { FranceCalculator } from './pages/amazon-profit-calculator/FranceCalculator';
import { ItalyCalculator } from './pages/amazon-profit-calculator/ItalyCalculator';
import { SpainCalculator } from './pages/amazon-profit-calculator/SpainCalculator';
import { AustraliaCalculator } from './pages/amazon-profit-calculator/AustraliaCalculator';
import { UAECalculator } from './pages/amazon-profit-calculator/UAECalculator';
import { SaudiArabiaCalculator } from './pages/amazon-profit-calculator/SaudiArabiaCalculator';
import { MexicoCalculator } from './pages/amazon-profit-calculator/MexicoCalculator';
import { NetherlandsCalculator } from './pages/amazon-profit-calculator/NetherlandsCalculator';
import { BrazilCalculator } from './pages/amazon-profit-calculator/BrazilCalculator';
import { CancellationRefundPage } from './pages/CancellationRefundPage';
import { D2CPillarPage } from './pages/D2CPillarPage';
import { RevenueControlFrameworkPage } from './pages/RevenueControlFrameworkPage';
import { FashionPage } from './pages/industries/FashionPage';
import { BeautyPage } from './pages/industries/BeautyPage';
import { FoodBeveragePage } from './pages/industries/FoodBeveragePage';
import { ElectronicsPage } from './pages/industries/ElectronicsPage';
import { HomeDecorPage } from './pages/industries/HomeDecorPage';
import { AmazonVsFlipkartPage } from './pages/marketplace-comparison/AmazonVsFlipkartPage';
import { FBAVsSelfFulfilledPage } from './pages/marketplace-comparison/FBAVsSelfFulfilledPage';
import { MarketplaceVsWebsitePage } from './pages/marketplace-comparison/MarketplaceVsWebsitePage';
import { HowToCalculateAmazonProfitMarginArticle } from './pages/blog/HowToCalculateAmazonProfitMarginArticle';
import { AmazonFBAFeesIndiaArticle } from './pages/blog/AmazonFBAFeesIndiaArticle';
import { D2CBrandProfitabilityArticle } from './pages/blog/D2CBrandProfitabilityArticle';
import { FlipkartSellerFeeGuideArticle } from './pages/blog/FlipkartSellerFeeGuideArticle';
import { AmazonPPCStrategyArticle } from './pages/blog/AmazonPPCStrategyArticle';
import { FlipkartCompareGuideArticle } from './pages/blog/FlipkartCompareGuideArticle';
import { WhyROIHuntPage } from './pages/WhyROIHuntPage';
import { MarketplaceComparisonToolsPage } from './pages/MarketplaceComparisonToolsPage';
import { AmazonVsFlipkartCalculatorPage } from './pages/marketplace-comparison/AmazonVsFlipkartCalculatorPage';
import { AmazonVsMeeshoCalculatorPage } from './pages/marketplace-comparison/AmazonVsMeeshoCalculatorPage';
import { MarketplaceVsD2CCalculatorPage } from './pages/marketplace-comparison/MarketplaceVsD2CCalculatorPage';
import { FBAVsEasyShipPage } from './pages/marketplace-comparison/FBAVsEasyShipPage';
import { MyntraBarcodeNumberPage } from './pages/MyntraBarcodeNumberPage';
import { WhereisBarcodeOnMyntraArticle } from './pages/blog/WhereisBarcodeOnMyntraArticle';
import { MyntraReturnBarcodeMistakesArticle } from './pages/blog/MyntraReturnBarcodeMistakesArticle';
import { MyntraProductCodeVsBarcodeArticle } from './pages/blog/MyntraProductCodeVsBarcodeArticle';
import { MyntraReturnTagMissingArticle } from './pages/blog/MyntraReturnTagMissingArticle';
import { BlinkitOnboardingPage } from './pages/BlinkitOnboardingPage';
import { ZeptoOnboardingPage } from './pages/ZeptoOnboardingPage';
import { AmazonFBAFeesAndProfitGuide } from './pages/guides/AmazonFBAFeesAndProfitGuide';
import { AmazonListingOptimizationGuide } from './pages/guides/AmazonListingOptimizationGuide';
import { AmazonTACOSExplained } from './pages/guides/AmazonTACOSExplained';
import { ReduceACOSGuide } from './pages/guides/ReduceACOSGuide';
import { ClientsPage } from './pages/ClientsPage';
import { EtsyCalculator } from './pages/EtsyCalculator';
import { EbayCalculator } from './pages/EbayCalculator';
import { AmazonVolumetricCalculator } from './pages/AmazonVolumetricCalculator';
import { MeeshoShippingCalculator } from './pages/MeeshoShippingCalculator';
import { BreakEvenROASCalculator } from './pages/BreakEvenROASCalculator';
import { GSTCalculator } from './pages/GSTCalculator';
import { WalmartCalculator } from './pages/WalmartCalculator';
import { AlibabaCalculator } from './pages/AlibabaCalculator';
import { ProfitMarginCalculator } from './pages/ProfitMarginCalculator';
import { CACCalculator } from './pages/CACCalculator';
import { AmazonFBACalculatorPage } from './pages/AmazonFBACalculatorPage';
import { AmazonASINPage } from './pages/blog/AmazonASINPage';
import { AmazonReferralFeeIndia2026Article } from './pages/blog/AmazonReferralFeeIndia2026Article';
import { AmazonStorageFeeCalculator } from './pages/AmazonStorageFeeCalculator';
import { AmazonBreakEvenACOSCalculator } from './pages/AmazonBreakEvenACOSCalculator';
import { AmazonACOSCalculator } from './pages/AmazonACOSCalculator';
import { AmazonSizeTierCalculator } from './pages/AmazonSizeTierCalculator';
import { AmazonPPCBreakEvenCalculator } from './pages/AmazonPPCBreakEvenCalculator';
import { BlinkitFeeCalculator } from './pages/BlinkitFeeCalculator';
import { QuickCommercePage } from './pages/quick-commerce/QuickCommercePage';
import { BlinkitPage } from './pages/quick-commerce/platform/BlinkitPage';
import { ZeptoPage } from './pages/quick-commerce/platform/ZeptoPage';
import { SwiggyInstamartPage } from './pages/quick-commerce/platform/SwiggyInstamartPage';
import { FlipkartMinutesPage } from './pages/quick-commerce/platform/FlipkartMinutesPage';
import { AmazonNowPage } from './pages/quick-commerce/platform/AmazonNowPage';
import { JioMartPage } from './pages/quick-commerce/platform/JioMartPage';
import { KhushikaPage } from './pages/KhushikaPage';
import { useEffect } from 'react';

function App() {
  const { currentPath } = Router();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') return <HomePage />;
    if (currentPath === '/clients') return <ClientsPage />;
    if (currentPath === '/why-roi-hunt') return <WhyROIHuntPage />;
    if (currentPath === '/calculators') return <CalculatorsPage />;
    if (currentPath === '/calculators/amazon-india-profit-calculator') return <AmazonIndiaCalculator />;
    if (currentPath === '/calculators/flipkart-seller-fee-calculator') return <FlipkartCalculator />;
    if (currentPath === '/calculators/meesho-profit-calculator') return <MeeshoCalculator />;
    if (currentPath === '/calculators/amazon-global-calculator') return <AmazonGlobalCalculator />;
    if (currentPath === '/calculators/etsy-fee-calculator') return <EtsyCalculator />;
    if (currentPath === '/calculators/ebay-fee-calculator') return <EbayCalculator />;
    if (currentPath === '/calculators/amazon-volumetric-weight-calculator-india') return <AmazonVolumetricCalculator />;
    if (currentPath === '/calculators/meesho-shipping-weight-calculator') return <MeeshoShippingCalculator />;
    if (currentPath === '/calculators/break-even-roas-calculator') return <BreakEvenROASCalculator />;
    if (currentPath === '/calculators/gst-calculator-india') return <GSTCalculator />;
    if (currentPath === '/calculators/walmart-price-calculator') { window.location.replace('/calculators/walmart-seller-fee-calculator'); return null; }
    if (currentPath === '/calculators/walmart-seller-fee-calculator') return <WalmartCalculator />;
    if (currentPath === '/calculators/alibaba-fees-calculator') return <AlibabaCalculator />;
    if (currentPath === '/calculators/profit-margin-calculator') return <ProfitMarginCalculator />;
    if (currentPath === '/calculators/cac-calculator') return <CACCalculator />;
    if (currentPath === '/calculators/amazon-fba-calculator') return <AmazonFBACalculatorPage />;
    if (currentPath === '/calculators/amazon-storage-fee-calculator-india') return <AmazonStorageFeeCalculator />;
    if (currentPath === '/calculators/amazon-break-even-acos-calculator') return <AmazonBreakEvenACOSCalculator />;
    if (currentPath === '/calculators/amazon-acos-calculator') return <AmazonACOSCalculator />;
    if (currentPath === '/calculators/amazon-size-tier-calculator') return <AmazonSizeTierCalculator />;
    if (currentPath === '/calculators/amazon-ppc-break-even-calculator') return <AmazonPPCBreakEvenCalculator />;
    if (currentPath === '/calculators/blinkit-fee-calculator-india') { window.location.replace('/calculators/blinkit-seller-fee-calculator'); return null; }
    if (currentPath === '/calculators/blinkit-seller-fee-calculator') return <BlinkitFeeCalculator />;
    if (currentPath === '/quick-commerce') return <QuickCommercePage />;
    if (currentPath === '/quick-commerce/blinkit') return <BlinkitPage />;
    if (currentPath === '/quick-commerce/zepto') return <ZeptoPage />;
    if (currentPath === '/quick-commerce/swiggy-instamart') return <SwiggyInstamartPage />;
    if (currentPath === '/quick-commerce/flipkart-minutes') return <FlipkartMinutesPage />;
    if (currentPath === '/quick-commerce/amazon-now') return <AmazonNowPage />;
    if (currentPath === '/quick-commerce/jiomart') return <JioMartPage />;
    if (currentPath === '/amazon-profit-calculator') return <GlobalHubPage />;
    if (currentPath === '/amazon-profit-calculator/us') return <USCalculator />;
    if (currentPath === '/amazon-profit-calculator/germany') return <GermanyCalculator />;
    if (currentPath === '/amazon-profit-calculator/uk') return <UKCalculator />;
    if (currentPath === '/amazon-profit-calculator/japan') return <JapanCalculator />;
    if (currentPath === '/amazon-profit-calculator/india') return <IndiaCalculator />;
    if (currentPath === '/amazon-profit-calculator/canada') return <CanadaCalculator />;
    if (currentPath === '/amazon-profit-calculator/france') return <FranceCalculator />;
    if (currentPath === '/amazon-profit-calculator/italy') return <ItalyCalculator />;
    if (currentPath === '/amazon-profit-calculator/spain') return <SpainCalculator />;
    if (currentPath === '/amazon-profit-calculator/australia') return <AustraliaCalculator />;
    if (currentPath === '/amazon-profit-calculator/uae') return <UAECalculator />;
    if (currentPath === '/amazon-profit-calculator/saudi-arabia') return <SaudiArabiaCalculator />;
    if (currentPath === '/amazon-profit-calculator/mexico') return <MexicoCalculator />;
    if (currentPath === '/amazon-profit-calculator/netherlands') return <NetherlandsCalculator />;
    if (currentPath === '/amazon-profit-calculator/brazil') return <BrazilCalculator />;
    if (currentPath === '/about') return <AboutPage />;
    if (currentPath === '/portfolio') return <PortfolioPage />;
    if (currentPath === '/contact') return <ContactPage />;
    if (currentPath === '/terms') return <TermsPage />;
    if (currentPath === '/privacy') return <PrivacyPage />;
    if (currentPath === '/guides') return <GuidesPage />;
    if (currentPath === '/blog') return <BlogPage />;
    if (currentPath === '/case-studies') return <CaseStudiesPage />;
    if (currentPath === '/marketplace') return <MarketplacePage />;
    if (currentPath === '/faq') return <FAQPage />;
    if (currentPath === '/services/profitability-audit') return <ProfitabilityAuditPage />;
    if (currentPath === '/services/roi-optimization') return <ROIOptimizationPage />;
    if (currentPath === '/services/marketplace-strategy') return <MarketplaceStrategyPage />;
    if (currentPath === '/services/fee-analysis') return <FeeAnalysisPage />;
    if (currentPath === '/services/consulting') return <StrategicConsultingPage />;
    if (currentPath === '/careers') return <CareerPage />;
    if (currentPath === '/cancellation-refund-policy') return <CancellationRefundPage />;
    if (currentPath === '/guides/profitable-d2c-growth-india') return <D2CPillarPage />;
    if (currentPath === '/revenue-control-framework') return <RevenueControlFrameworkPage />;
    if (currentPath === '/industries/d2c-fashion-marketing') return <FashionPage />;
    if (currentPath === '/industries/d2c-beauty-marketing') return <BeautyPage />;
    if (currentPath === '/industries/d2c-food-beverage-marketing') return <FoodBeveragePage />;
    if (currentPath === '/industries/d2c-electronics-marketing') return <ElectronicsPage />;
    if (currentPath === '/industries/d2c-home-decor-marketing') return <HomeDecorPage />;
    if (currentPath === '/marketplace-comparison/amazon-vs-flipkart') return <AmazonVsFlipkartPage />;
    if (currentPath === '/marketplace-comparison/fba-vs-self-fulfilled') return <FBAVsSelfFulfilledPage />;
    if (currentPath === '/marketplace-comparison/marketplace-vs-website') return <MarketplaceVsWebsitePage />;
    if (currentPath === '/blog/how-to-calculate-amazon-profit-margin-india') return <HowToCalculateAmazonProfitMarginArticle />;
    if (currentPath === '/blog/amazon-fba-fees-india-complete-guide') return <AmazonFBAFeesIndiaArticle />;
    if (currentPath === '/blog/d2c-brand-profitability-india-guide') return <D2CBrandProfitabilityArticle />;
    if (currentPath === '/blog/flipkart-seller-fee-guide-2026' || currentPath === '/blog/flipkart-seller-fees-guide') return <FlipkartSellerFeeGuideArticle />;
    if (currentPath === '/blog/amazon-ppc-strategy-india-2026') return <AmazonPPCStrategyArticle />;
    if (currentPath === '/blog/how-to-compare-products-on-flipkart') return <FlipkartCompareGuideArticle />;
    if (currentPath === '/marketplace-comparison-tools') return <MarketplaceComparisonToolsPage />;
    if (currentPath === '/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator') return <AmazonVsFlipkartCalculatorPage />;
    if (currentPath === '/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator') return <AmazonVsMeeshoCalculatorPage />;
    if (currentPath === '/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator') return <MarketplaceVsD2CCalculatorPage />;
    if (currentPath === '/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator') return <FBAVsEasyShipPage />;
    if (currentPath === '/myntra-barcode-number') { window.location.replace('/how-to-get-myntra-barcode'); return null; }
    if (currentPath === '/how-to-get-myntra-barcode') return <MyntraBarcodeNumberPage />;
    if (currentPath === '/where-is-barcode-number-on-myntra-product') return <WhereisBarcodeOnMyntraArticle />;
    if (currentPath === '/common-myntra-return-barcode-mistakes') return <MyntraReturnBarcodeMistakesArticle />;
    if (currentPath === '/myntra-product-code-vs-barcode-number') return <MyntraProductCodeVsBarcodeArticle />;
    if (currentPath === '/myntra-return-tag-missing-what-to-do') return <MyntraReturnTagMissingArticle />;
    if (currentPath === '/guides/blinkit-onboarding-agency') return <BlinkitOnboardingPage />;
    if (currentPath === '/guides/zepto-onboarding-guide') return <ZeptoOnboardingPage />;
    if (currentPath === '/guide/amazon-fba-fees-and-profit-guide') return <AmazonFBAFeesAndProfitGuide />;
    if (currentPath === '/guide/amazon-listing-optimization-guide') return <AmazonListingOptimizationGuide />;
    if (currentPath === '/guide/amazon-tacos-explained') return <AmazonTACOSExplained />;
    if (currentPath === '/guide/how-to-reduce-acos-amazon') return <ReduceACOSGuide />;
    if (currentPath === '/blog/amazon-asin-number') return <AmazonASINPage />;
    if (currentPath === '/blog/amazon-referral-fee-india-2026-category-wise') return <AmazonReferralFeeIndia2026Article />;
    if (currentPath === '/khushika') return <KhushikaPage />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1">
        <ErrorBoundary key={currentPath}>
          {renderPage()}
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
