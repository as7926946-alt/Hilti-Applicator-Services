import React, { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../../config/business';

interface SEOHeadProps {
  title?: string;
  description?: string;
  path?: string;
  schemaType?: 'LocalBusiness' | 'Service';
  serviceData?: {
    name: string;
    description: string;
  };
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  path = '/',
  schemaType = 'LocalBusiness',
  serviceData
}) => {
  const finalTitle = title 
    ? `${title} | ${BUSINESS_CONFIG.displayName}` 
    : `${BUSINESS_CONFIG.displayName} in Boirdadar, Chhattisgarh`;

  const finalDescription = description || 
    "Contact Hilti Applicator Services in Boirdadar, Chhattisgarh, to discuss construction application requirements and request a quotation.";

  useEffect(() => {
    // Update document title
    document.title = finalTitle;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', finalDescription);

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.origin + path);

    // Update OpenGraph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', finalTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', finalDescription);

    // Inject structured data
    let scriptTag = document.getElementById('schema-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'schema-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "name": BUSINESS_CONFIG.displayName,
      "description": finalDescription,
      "telephone": BUSINESS_CONFIG.phone,
      "email": BUSINESS_CONFIG.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": BUSINESS_CONFIG.address.line1,
        "addressLocality": BUSINESS_CONFIG.address.locality,
        "addressRegion": BUSINESS_CONFIG.address.state,
        "postalCode": BUSINESS_CONFIG.address.postalCode,
        "addressCountry": "IN"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      ],
      "url": window.location.origin,
      "priceRange": "$$"
    };

    if (schemaType === 'Service' && serviceData) {
      const combinedSchema = {
        "@context": "https://schema.org",
        "@graph": [
          localBusinessSchema,
          {
            "@type": "Service",
            "name": serviceData.name,
            "description": serviceData.description,
            "provider": {
              "@type": "HomeAndConstructionBusiness",
              "name": BUSINESS_CONFIG.displayName
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Chhattisgarh"
            }
          }
        ]
      };
      scriptTag.text = JSON.stringify(combinedSchema);
    } else {
      scriptTag.text = JSON.stringify(localBusinessSchema);
    }
  }, [finalTitle, finalDescription, path, schemaType, serviceData]);

  return null;
};
