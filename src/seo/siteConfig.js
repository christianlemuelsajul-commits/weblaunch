import { contactLinks, projectItems, services } from "../content.js";

const FALLBACK_SITE_URL = "https://weblaunch-brand-site.vercel.app";

function normalizeSiteUrl(url) {
  return (url || FALLBACK_SITE_URL).replace(/\/+$/, "");
}

const siteUrlFromEnv =
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_SITE_URL) ||
  (typeof globalThis !== "undefined" &&
    globalThis.process &&
    globalThis.process.env &&
    (globalThis.process.env.VITE_SITE_URL || globalThis.process.env.SITE_URL)) ||
  FALLBACK_SITE_URL;

export const siteConfig = {
  name: "WebLaunch",
  shortName: "WebLaunch",
  legalName: "WebLaunch",
  siteUrl: normalizeSiteUrl(siteUrlFromEnv),
  defaultTitle: "WebLaunch | Build. Launch. Grow.",
  titleTemplate: "%s | WebLaunch",
  defaultDescription:
    "WebLaunch builds SEO-ready landing pages and business websites for startups and small businesses that want to launch fast and look credible online.",
  defaultKeywords:
    "WebLaunch, SEO-ready business websites, landing page development, responsive web design, small business website, web design Philippines",
  defaultImage: "/og-image.png",
  defaultImageAlt: "WebLaunch brand preview with the tagline Build. Launch. Grow.",
  language: "en-PH",
  locale: "en_PH",
  themeColor: "#0C45C8",
  areaServed: "Philippines",
  addressCountry: "PH",
  email: contactLinks.email,
  sameAs: [contactLinks.facebook],
  lastModified: "2026-04-20",
};

export function toAbsoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.siteUrl}/`).toString();
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    url: `${siteConfig.siteUrl}/`,
    name: siteConfig.name,
    description: siteConfig.defaultDescription,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.siteUrl}/#organization`,
    name: siteConfig.legalName,
    url: `${siteConfig.siteUrl}/`,
    image: toAbsoluteUrl(siteConfig.defaultImage),
    logo: toAbsoluteUrl("/favicon.svg"),
    description: siteConfig.defaultDescription,
    email: siteConfig.email,
    areaServed: siteConfig.areaServed,
    address: {
      "@type": "PostalAddress",
      addressCountry: siteConfig.addressCountry,
    },
    sameAs: siteConfig.sameAs,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        availableLanguage: ["en", "fil"],
        areaServed: siteConfig.areaServed,
        url: contactLinks.facebook,
      },
    ],
    serviceType: services.map((service) => service.title),
  };
}

export function buildWebPageSchema({ path, title, description, pageType = "WebPage" }) {
  const pageUrl = toAbsoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: siteConfig.language,
    dateModified: siteConfig.lastModified,
    isPartOf: {
      "@id": `${siteConfig.siteUrl}/#website`,
    },
    about: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: toAbsoluteUrl(siteConfig.defaultImage),
    },
  };
}

function buildServicesCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "WebLaunch Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@id": `${siteConfig.siteUrl}/#organization`,
        },
      },
    })),
  };
}

function buildProjectsListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured WebLaunch Projects",
    itemListElement: projectItems.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      description: project.description,
      url: project.url,
    })),
  };
}

const pageSeoEntries = {
  "/": {
    path: "/",
    title: "SEO-Ready Business Websites and Landing Pages",
    description:
      "WebLaunch creates SEO-ready business websites and landing pages for startups and small businesses in the Philippines, with mobile-responsive design and launch-ready structure.",
    keywords:
      "SEO-ready business websites, landing page development, responsive web design, small business websites, WebLaunch Philippines",
    type: "website",
    changeFrequency: "weekly",
    priority: "1.0",
    buildStructuredData() {
      return [
        buildOrganizationSchema(),
        buildWebsiteSchema(),
        buildWebPageSchema({
          path: "/",
          title: this.title,
          description: this.description,
          pageType: "WebPage",
        }),
        buildServicesCatalogSchema(),
      ];
    },
  },
  "/about": {
    path: "/about",
    title: "About WebLaunch",
    description:
      "Learn how WebLaunch builds startup-inspired, SEO-ready websites for small businesses that want fast delivery, clean design, and a stronger online presence.",
    keywords:
      "about WebLaunch, web design process, startup-inspired websites, small business web designer",
    type: "website",
    changeFrequency: "monthly",
    priority: "0.8",
    buildStructuredData() {
      return [
        buildWebPageSchema({
          path: "/about",
          title: this.title,
          description: this.description,
          pageType: "AboutPage",
        }),
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ];
    },
  },
  "/projects": {
    path: "/projects",
    title: "Projects",
    description:
      "Explore WebLaunch projects featuring business websites and landing pages designed for credibility, mobile responsiveness, and stronger online visibility.",
    keywords:
      "web design portfolio, business website projects, landing page portfolio, WebLaunch projects",
    type: "website",
    changeFrequency: "monthly",
    priority: "0.9",
    buildStructuredData() {
      return [
        buildWebPageSchema({
          path: "/projects",
          title: this.title,
          description: this.description,
          pageType: "CollectionPage",
        }),
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
        buildProjectsListSchema(),
      ];
    },
  },
  "/contact": {
    path: "/contact",
    title: "Contact WebLaunch",
    description:
      "Contact WebLaunch to start your landing page or business website project and get a mobile-ready, SEO-friendly online presence built for growth.",
    keywords:
      "contact web designer, business website inquiry, landing page project, WebLaunch contact",
    type: "website",
    changeFrequency: "monthly",
    priority: "0.8",
    buildStructuredData() {
      return [
        buildWebPageSchema({
          path: "/contact",
          title: this.title,
          description: this.description,
          pageType: "ContactPage",
        }),
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ];
    },
  },
};

export function getPageSeo(path) {
  const entry = pageSeoEntries[path] || pageSeoEntries["/"];

  return {
    ...entry,
    image: siteConfig.defaultImage,
    imageAlt: siteConfig.defaultImageAlt,
    robots: "index, follow",
    structuredData: entry.buildStructuredData ? entry.buildStructuredData() : [],
  };
}

export function getAllPageSeo() {
  return Object.keys(pageSeoEntries).map((path) => getPageSeo(path));
}

export const SITE_NAME = siteConfig.name;
export const SITE_URL = siteConfig.siteUrl;
export const DEFAULT_IMAGE = siteConfig.defaultImage;
export const DEFAULT_DESCRIPTION = siteConfig.defaultDescription;
