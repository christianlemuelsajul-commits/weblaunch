import { useEffect } from "react";
import { DEFAULT_DESCRIPTION, DEFAULT_IMAGE, SITE_NAME, siteConfig, toAbsoluteUrl } from "../seo/siteConfig";

function ensureMeta(attributeName, attributeValue, content) {
  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function ensureLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function syncStructuredData(structuredData) {
  const existingElements = Array.from(document.head.querySelectorAll('script[data-seo^="structured-data-"]'));
  existingElements.forEach((element) => element.remove());

  structuredData.forEach((item, index) => {
    const element = document.createElement("script");
    element.type = "application/ld+json";
    element.dataset.seo = `structured-data-${index}`;
    element.textContent = JSON.stringify(item);
    document.head.appendChild(element);
  });
}

export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  keywords = siteConfig.defaultKeywords,
  image = DEFAULT_IMAGE,
  imageAlt = siteConfig.defaultImageAlt,
  type = "website",
  robots = "index, follow",
  structuredData,
}) {
  useEffect(() => {
    const resolvedTitle = title ? siteConfig.titleTemplate.replace("%s", title) : siteConfig.defaultTitle;
    const resolvedUrl = toAbsoluteUrl(path);
    const resolvedImage = toAbsoluteUrl(image);
    const structuredDataItems = Array.isArray(structuredData) ? structuredData : structuredData ? [structuredData] : [];

    document.title = resolvedTitle;
    document.documentElement.lang = siteConfig.language;

    ensureMeta("name", "description", description);
    ensureMeta("name", "keywords", keywords);
    ensureMeta("name", "robots", robots);
    ensureMeta("name", "googlebot", robots);
    ensureMeta("name", "author", SITE_NAME);
    ensureMeta("name", "theme-color", siteConfig.themeColor);
    ensureMeta("name", "application-name", SITE_NAME);
    ensureMeta("name", "apple-mobile-web-app-title", SITE_NAME);
    ensureMeta("name", "format-detection", "telephone=no");
    ensureMeta("name", "referrer", "strict-origin-when-cross-origin");

    ensureMeta("property", "og:locale", siteConfig.locale);
    ensureMeta("property", "og:title", resolvedTitle);
    ensureMeta("property", "og:description", description);
    ensureMeta("property", "og:type", type);
    ensureMeta("property", "og:url", resolvedUrl);
    ensureMeta("property", "og:image", resolvedImage);
    ensureMeta("property", "og:image:alt", imageAlt);
    ensureMeta("property", "og:site_name", SITE_NAME);

    ensureMeta("name", "twitter:card", "summary_large_image");
    ensureMeta("name", "twitter:title", resolvedTitle);
    ensureMeta("name", "twitter:description", description);
    ensureMeta("name", "twitter:image", resolvedImage);
    ensureMeta("name", "twitter:image:alt", imageAlt);
    ensureMeta("name", "twitter:url", resolvedUrl);

    ensureLink("canonical", resolvedUrl);

    syncStructuredData(structuredDataItems);
  }, [description, image, imageAlt, keywords, path, robots, structuredData, title, type]);

  return null;
}

export { SITE_NAME, DEFAULT_IMAGE, DEFAULT_DESCRIPTION };
