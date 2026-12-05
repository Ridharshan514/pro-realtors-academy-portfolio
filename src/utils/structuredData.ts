// Organization Schema - Optimized for Real Estate Education Keywords
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "Pro Realtors Academy",
  "alternateName": "Pro Realtors Academy Sri Lanka",
  "url": "https://www.prorealtorsacademy.com",
  "logo": "https://www.prorealtorsacademy.com/favicon.png",
  "description": "Sri Lanka's only registered real estate course provider. Government approved real estate training with TVEC certification. Professional real estate course in Sri Lanka for aspiring property agents.",
  "knowsAbout": [
    "Real Estate",
    "Real Estate Course",
    "Real Estate Course in Sri Lanka",
    "Registered Real Estate Course",
    "Government Approved Real Estate Course in Sri Lanka",
    "Real Estate Training",
    "TVEC Approved Real Estate Course",
    "Real Estate Certification Sri Lanka",
    "Property Agent Education",
    "Property Management Courses",
    "Real Estate Agent Training"
  ],
  "areaServed": {
    "@type": "Country",
    "name": "Sri Lanka"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "11 Fife Rd",
    "addressLocality": "Colombo 00500",
    "addressRegion": "Western Province",
    "addressCountry": "LK"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Admissions",
    "telephone": "+94-71-301-2012",
    "areaServed": "LK",
    "availableLanguage": ["English", "Sinhala"]
  },
  "sameAs": [
    "https://www.facebook.com/prorealtorsacademy",
    "https://www.instagram.com/prorealtorsacademy",
    "https://www.linkedin.com/company/pro-realtors-academy",
    "https://www.youtube.com/@ProRealtorsAcademy",
    "https://www.tiktok.com/@pro.realtors.academy"
  ]
};

// Course Schema - Optimized for Real Estate Training Keywords
export const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Registered Real Estate Course in Sri Lanka",
  "alternateName": [
    "Real Estate Course",
    "Real Estate Course in Sri Lanka",
    "Registered Real Estate Course",
    "Government Approved Real Estate Course in Sri Lanka",
    "TVEC Approved Real Estate Course",
    "Real Estate Training Sri Lanka",
    "Real Estate Certification Sri Lanka",
    "Professional Real Estate Course"
  ],
  "description": "Sri Lanka's only registered real estate course. Government approved, TVEC certified real estate training program. Learn real estate fundamentals, property evaluation, negotiation, marketing, and legal procedures. Best real estate course in Sri Lanka.",
  "keywords": "real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, TVEC approved, real estate training, real estate certification",
  "provider": {
    "@type": "EducationalOrganization",
    "name": "Pro Realtors Academy",
    "url": "https://www.prorealtorsacademy.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "11 Fife Rd",
      "addressLocality": "Colombo 00500",
      "addressCountry": "LK"
    }
  },
  "educationalCredentialAwarded": "TVEC Certified Real Estate Professional",
  "coursePrerequisites": "No prior real estate experience required",
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": ["online", "blended"],
    "courseWorkload": "PT90H",
    "duration": "P2M",
    "inLanguage": ["en", "si"],
    "location": {
      "@type": "Place",
      "name": "Sri Lanka",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "LK"
      }
    },
    "instructor": [
      {
        "@type": "Person",
        "name": "Asir Nawaz",
        "jobTitle": "Chief Executive Officer"
      }
    ]
  },
  "occupationalCategory": [
    "Real Estate Agent",
    "Property Consultant",
    "Real Estate Professional"
  ],
  "offers": {
    "@type": "Offer",
    "price": "33000",
    "priceCurrency": "LKR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.prorealtorsacademy.com/register-now"
  },
  "timeToComplete": "P2M"
};

// Local Business Schema - Optimized for Sri Lanka Real Estate Training
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "ProfessionalService"],
  "name": "Pro Realtors Academy",
  "description": "Registered real estate course in Sri Lanka. Government approved, TVEC certified real estate training with Professional real estate course for property agents in Colombo and across Sri Lanka.",
  "image": "https://www.prorealtorsacademy.com/favicon.png",
  "url": "https://www.prorealtorsacademy.com",
  "telephone": "+94-71-301-2012",
  "priceRange": "LKR 33,000 - 36,000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "11 Fife Rd",
    "addressLocality": "Colombo 00500",
    "addressRegion": "Western Province",
    "addressCountry": "LK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "6.9271",
    "longitude": "79.8612"
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "Sri Lanka"
    },
    {
      "@type": "City",
      "name": "Colombo"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Real Estate Training Courses",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": "Real Estate Course Sri Lanka",
          "description": "Professional real estate training and certification"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Real Estate Coaching Sri Lanka",
          "description": "Expert real estate coaching and workshops"
        }
      }
    ]
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/prorealtorsacademy",
    "https://www.instagram.com/prorealtorsacademy",
    "https://www.linkedin.com/company/pro-realtors-academy",
    "https://www.youtube.com/@ProRealtorsAcademy"
  ],
  "knowsAbout": [
    "Real Estate",
    "Real Estate Course",
    "Real Estate Course in Sri Lanka",
    "Registered Real Estate Course",
    "Government Approved Real Estate Course in Sri Lanka",
    "TVEC Approved Real Estate Course",
    "Real Estate Training Sri Lanka",
    "Real Estate Certification",
    "Property Management Course",
    "Real Estate Agent Training"
  ]
};

// FAQ Schema Generator
export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

// Breadcrumb Schema Generator
export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

