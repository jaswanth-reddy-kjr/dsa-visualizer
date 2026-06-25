import React from 'react';
import { Helmet } from 'react-helmet';

const SITE_URL = 'https://dsasimulator.com';

const SEO = ({
  title,
  description,
  keywords = 'DSA simulator, algorithm visualizer, data structures, sorting visualizer',
  ogImage = `${SITE_URL}/og-image.png`,
  twitterHandle = '@DSASimulator',
  ogUrl,
  url,
  schemaMarkup = null
}) => {
  const finalUrl = ogUrl || url || `${SITE_URL}${window.location.pathname}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      <link rel="canonical" href={finalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={finalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="DSA Visualizer" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={twitterHandle} />
      <meta name="twitter:creator" content={twitterHandle} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {schemaMarkup && (
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;