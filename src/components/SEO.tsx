import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { pageTitle, pageUrl, robotsDirective } from '@/utils/seoPolicy';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  structuredData?: object;
  noindex?: boolean;
}

export const SEO = ({
  title,
  description,
  canonical,
  keywords,
  ogImage,
  ogType = "website",
  structuredData,
  noindex = false,
}: SEOProps) => {
  const location = useLocation();
  const fullTitle = pageTitle(title);
  const fullCanonical = pageUrl(canonical || location.pathname);

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {!noindex && <link rel="canonical" href={fullCanonical} />}

      {/* Open Graph Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      {ogImage && <meta property="og:image" content={pageUrl(ogImage)} />}
      <meta property="og:site_name" content="Pro Realtors Academy" />
      <meta property="og:locale" content="en_LK" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content={ogImage ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:url" content={fullCanonical} />
      {ogImage && <meta name="twitter:image" content={pageUrl(ogImage)} />}

      {/* Additional Meta Tags */}
      <meta name="author" content="Pro Realtors Academy" />
      <meta name="robots" content={robotsDirective(noindex)} />
      <meta name="googlebot" content={noindex ? "noindex, follow" : "index, follow"} />

      {/* Geo Tags for Local SEO */}
      <meta name="geo.region" content="LK" />
      <meta name="geo.placename" content="Sri Lanka" />

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};