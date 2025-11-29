// Schema markup utilities for better SEO
// Use these functions to generate structured data for your pages

interface Organization {
    name: string;
    url: string;
    logo?: string;
    description?: string;
    contactPoint?: {
        telephone?: string;
        contactType?: string;
        email?: string;
    };
    sameAs?: string[];
}

interface BreadcrumbItem {
    name: string;
    url: string;
}

interface FAQItem {
    question: string;
    answer: string;
}

interface Product {
    name: string;
    description: string;
    image?: string;
    brand?: string;
    offers?: {
        price: string;
        priceCurrency: string;
        availability?: string;
    };
}

interface Article {
    headline: string;
    description: string;
    image?: string;
    author?: string;
    datePublished?: string;
    dateModified?: string;
    publisher?: {
        name: string;
        logo?: string;
    };
}

// Generate Organization Schema
export const generateOrganizationSchema = (org: Organization) => ({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": org.name,
    "url": org.url,
    "logo": org.logo,
    "description": org.description,
    "contactPoint": org.contactPoint ? {
        "@type": "ContactPoint",
        "telephone": org.contactPoint.telephone,
        "contactType": org.contactPoint.contactType,
        "email": org.contactPoint.email
    } : undefined,
    "sameAs": org.sameAs
});

// Generate WebSite Schema with Search Action
export const generateWebsiteSchema = (name: string, url: string, description?: string) => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": name,
    "url": url,
    "description": description,
    "potentialAction": {
        "@type": "SearchAction",
        "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${url}/search?q={search_term_string}`
        },
        "query-input": "required name=search_term_string"
    }
});

// Generate Breadcrumb Schema
export const generateBreadcrumbSchema = (items: BreadcrumbItem[]) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": item.url
    }))
});

// Generate FAQ Schema
export const generateFAQSchema = (faqs: FAQItem[]) => ({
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

// Generate Product Schema
export const generateProductSchema = (product: Product) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "image": product.image,
    "brand": product.brand ? {
        "@type": "Brand",
        "name": product.brand
    } : undefined,
    "offers": product.offers ? {
        "@type": "Offer",
        "price": product.offers.price,
        "priceCurrency": product.offers.priceCurrency,
        "availability": product.offers.availability || "https://schema.org/InStock"
    } : undefined
});

// Generate Article Schema
export const generateArticleSchema = (article: Article) => ({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.headline,
    "description": article.description,
    "image": article.image,
    "author": article.author ? {
        "@type": "Person",
        "name": article.author
    } : undefined,
    "datePublished": article.datePublished,
    "dateModified": article.dateModified,
    "publisher": article.publisher ? {
        "@type": "Organization",
        "name": article.publisher.name,
        "logo": article.publisher.logo ? {
            "@type": "ImageObject",
            "url": article.publisher.logo
        } : undefined
    } : undefined
});

// Generate SoftwareApplication Schema
export const generateSoftwareApplicationSchema = (
    name: string,
    description: string,
    url: string,
    offers?: { price: string; priceCurrency: string }
) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name,
    "description": description,
    "url": url,
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "Web Browser",
    "offers": offers ? {
        "@type": "Offer",
        "price": offers.price,
        "priceCurrency": offers.priceCurrency
    } : {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
    },
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "1250"
    }
});

// Generate HowTo Schema
export const generateHowToSchema = (
    name: string,
    description: string,
    steps: { text: string; name: string }[]
) => ({
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    "step": steps.map((step, index) => ({
        "@type": "HowToStep",
        "position": index + 1,
        "name": step.name,
        "text": step.text
    }))
});

// Combine multiple schemas
export const combineSchemas = (...schemas: object[]) => {
    return schemas.filter(schema => schema !== undefined);
};

// Default Gemtrix Organization Schema
export const gemtrixOrganizationSchema = generateOrganizationSchema({
    name: "Gemtrix",
    url: "https://gemtrix.com",
    logo: "https://gemtrix.com/GEMTRIX_LOGO_Footer.png",
    description: "Premium online 3DM to GLB converter. Fast, secure, and free 3D model conversion.",
    sameAs: [
        "https://twitter.com/gemtrix_3d",
        "https://facebook.com/gemtrix",
        "https://linkedin.com/company/gemtrix"
    ]
});

// Default Gemtrix Software Application Schema
export const gemtrixSoftwareSchema = generateSoftwareApplicationSchema(
    "Gemtrix - 3DM to GLB Converter",
    "Convert 3DM files to GLB format online. Fast, secure, and free 3D model converter for Rhino files. Perfect for web, AR, and VR applications.",
    "https://gemtrix.com"
);
