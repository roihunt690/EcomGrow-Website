import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import { createRequire } from 'module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ROUTES = [
  {
    url: '/calculators/etsy-fee-calculator',
    title: 'Etsy Fee Calculator 2026 – Seller Profit Tool',
    description: 'Free Etsy Fee Calculator to estimate listing fees, transaction fees, payment charges & real profit. Calculate margins instantly before listing products.',
    canonical: 'https://ecomgrow.in/calculators/etsy-fee-calculator',
    ogTitle: 'Etsy Fee Calculator 2026 – Seller Profit Tool',
    ogDescription: 'Free Etsy Fee Calculator to estimate listing fees, transaction fees, payment charges & real profit. Calculate margins instantly before listing products.',
    ogUrl: 'https://ecomgrow.in/calculators/etsy-fee-calculator',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Etsy Fee Calculator 2026 – Seller Profit Tool',
    twitterDescription: 'Free Etsy Fee Calculator to estimate listing fees, transaction fees, payment charges & real profit. Calculate margins instantly before listing products.',
  },
  {
    url: '/calculators/meesho-shipping-weight-calculator',
    title: 'Meesho Shipping Weight Calculator Tool',
    description: 'Calculate Meesho shipping weight using dimensions. Find volumetric weight, chargeable weight, slab billing weight & estimate courier cost instantly.',
    canonical: 'https://ecomgrow.in/calculators/meesho-shipping-weight-calculator',
    ogTitle: 'Meesho Shipping Weight Calculator Tool',
    ogDescription: 'Calculate Meesho shipping weight using dimensions. Find volumetric weight, chargeable weight, slab billing weight & estimate courier cost instantly.',
    ogUrl: 'https://ecomgrow.in/calculators/meesho-shipping-weight-calculator',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Meesho Shipping Weight Calculator Tool',
    twitterDescription: 'Calculate Meesho shipping weight using dimensions. Find volumetric weight, chargeable weight, slab billing weight & estimate courier cost instantly.',
  },
  {
    url: '/guides/zepto-onboarding-guide',
    title: 'Zepto Seller Onboarding Guide for Brands',
    description: 'Complete Zepto seller onboarding guide for brands. Learn documents, fees, dark store setup, commission & launch strategy to maximize quick commerce growth.',
    canonical: 'https://ecomgrow.in/guides/zepto-onboarding-guide',
    ogTitle: 'Zepto Seller Onboarding Guide for Brands',
    ogDescription: 'Complete Zepto seller onboarding guide for brands. Learn documents, fees, dark store setup, commission & launch strategy to maximize quick commerce growth.',
    ogUrl: 'https://ecomgrow.in/guides/zepto-onboarding-guide',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Zepto Seller Onboarding Guide for Brands',
    twitterDescription: 'Complete Zepto seller onboarding guide for brands. Learn documents, fees, dark store setup, commission & launch strategy to maximize quick commerce growth.',
  },
  {
    url: '/calculators/ebay-fee-calculator',
    title: 'eBay Fee Calculator 2026 | eBay Seller Fees & Final Value Fee Calculator',
    description: 'Use our free eBay Fee Calculator 2026 to calculate eBay seller fees, final value fee, payment processing charges & real profit. Supports USD & INR.',
    canonical: 'https://ecomgrow.in/calculators/ebay-fee-calculator',
    ogTitle: 'eBay Fee Calculator 2026 | eBay Seller Fees & Final Value Fee Calculator',
    ogDescription: 'Use our free eBay Fee Calculator 2026 to calculate eBay seller fees, final value fee, payment processing charges & real profit. Supports USD & INR.',
    ogUrl: 'https://ecomgrow.in/calculators/ebay-fee-calculator',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'eBay Fee Calculator 2026 | eBay Seller Fees & Final Value Fee Calculator',
    twitterDescription: 'Use our free eBay Fee Calculator 2026 to calculate eBay seller fees, final value fee, payment processing charges & real profit. Supports USD & INR.',
  },
];

function buildHeadTags(route) {
  return `
    <title>${route.title}</title>
    <meta name="description" content="${route.description}" />
    <link rel="canonical" href="${route.canonical}" />
    <meta property="og:title" content="${route.ogTitle}" />
    <meta property="og:description" content="${route.ogDescription}" />
    <meta property="og:url" content="${route.ogUrl}" />
    <meta property="og:type" content="${route.ogType}" />
    <meta property="og:site_name" content="EcomGrow" />
    <meta name="twitter:card" content="${route.twitterCard}" />
    <meta name="twitter:title" content="${route.twitterTitle}" />
    <meta name="twitter:description" content="${route.twitterDescription}" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`.trim();
}

function injectHeadIntoHtml(templateHtml, headTags) {
  const headPlaceholderComment = '<!-- HEAD_META_PLACEHOLDER -->';
  if (templateHtml.includes(headPlaceholderComment)) {
    return templateHtml.replace(headPlaceholderComment, headTags);
  }
  return templateHtml.replace('</head>', `${headTags}\n  </head>`);
}

async function prerender() {
  const distDir = path.join(__dirname, 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run `npm run build` first.');
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  console.log('Prerendering routes...');

  for (const route of ROUTES) {
    const routeDir = path.join(distDir, ...route.url.split('/').filter(Boolean));
    fs.mkdirSync(routeDir, { recursive: true });

    const headTags = buildHeadTags(route);
    const html = injectHeadIntoHtml(templateHtml, headTags);

    const outFile = path.join(routeDir, 'index.html');
    fs.writeFileSync(outFile, html, 'utf-8');
    console.log(`  Written: dist${route.url}/index.html`);
  }

  console.log('Prerender complete.');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
