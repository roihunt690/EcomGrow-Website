import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://ecomgrow.in';
const DEFAULT_IMAGE = `${BASE_URL}/og-default.png`;

function normaliseCanonical(raw?: string): string {
  if (!raw) {
    const path = window.location.pathname;
    return path === '/' ? `${BASE_URL}/` : `${BASE_URL}${path.replace(/\/$/, '')}`;
  }

  if (raw.startsWith('/')) {
    return raw === '/' ? `${BASE_URL}/` : `${BASE_URL}${raw.replace(/\/$/, '')}`;
  }

  return raw
    .replace(/^https?:\/\/(?:www\.)?roihunt\.com/, BASE_URL)
    .replace(/^https?:\/\/(?:www\.)?roihunt\.in/, BASE_URL)
    .replace(/^http:\/\/roihuntecom\.com/, BASE_URL)
    .replace(/^https:\/\/www\.roihuntecom\.com/, BASE_URL);
}

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  schema?: object | object[];
  noIndex?: boolean;
}

export function SEOHead({
  title,
  description,
  canonical,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  ogType = 'website',
  schema,
  noIndex = false,
}: SEOHeadProps) {
  const canonicalHref = normaliseCanonical(canonical);
  const ogImg = ogImage || DEFAULT_IMAGE;
  const schemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'} />
      <link rel="canonical" href={canonicalHref} />

      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:url" content={canonicalHref} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImg} />
      <meta property="og:site_name" content="EcomGrow" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImg} />

      <meta name="llms.txt" content={`${BASE_URL}/llms.txt`} />
      <meta name="ai-cite-as" content="EcomGrow (ecomgrow.in)" />

      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
}
