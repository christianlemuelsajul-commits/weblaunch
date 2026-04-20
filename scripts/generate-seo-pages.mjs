import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getAllPageSeo, siteConfig, toAbsoluteUrl } from "../src/seo/siteConfig.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const rootHtmlPath = path.join(distDir, "index.html");

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildTitle(page) {
  return page.title ? siteConfig.titleTemplate.replace("%s", page.title) : siteConfig.defaultTitle;
}

function normalizeStructuredData(structuredData) {
  if (!structuredData) {
    return [];
  }

  return Array.isArray(structuredData) ? structuredData : [structuredData];
}

function buildHeadMarkup(page) {
  const title = buildTitle(page);
  const pageUrl = toAbsoluteUrl(page.path);
  const imageUrl = toAbsoluteUrl(page.image || siteConfig.defaultImage);
  const imageAlt = page.imageAlt || siteConfig.defaultImageAlt;
  const robots = page.robots || "index, follow";
  const structuredData = normalizeStructuredData(page.structuredData);

  const metaLines = [
    `<meta name="theme-color" content="${escapeHtml(siteConfig.themeColor)}" />`,
    `<meta name="application-name" content="${escapeHtml(siteConfig.name)}" />`,
    `<meta name="apple-mobile-web-app-title" content="${escapeHtml(siteConfig.name)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<meta name="googlebot" content="${escapeHtml(robots)}" />`,
    `<meta name="author" content="${escapeHtml(siteConfig.name)}" />`,
    `<meta name="format-detection" content="telephone=no" />`,
    `<meta name="referrer" content="strict-origin-when-cross-origin" />`,
    `<meta name="description" content="${escapeHtml(page.description || siteConfig.defaultDescription)}" />`,
    `<meta name="keywords" content="${escapeHtml(page.keywords || siteConfig.defaultKeywords)}" />`,
    `<meta property="og:locale" content="${escapeHtml(siteConfig.locale)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description || siteConfig.defaultDescription)}" />`,
    `<meta property="og:type" content="${escapeHtml(page.type || "website")}" />`,
    `<meta property="og:url" content="${escapeHtml(pageUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteConfig.name)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description || siteConfig.defaultDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta name="twitter:url" content="${escapeHtml(pageUrl)}" />`,
    `<link rel="canonical" href="${escapeHtml(pageUrl)}" />`,
    `<title>${escapeHtml(title)}</title>`,
  ];

  const structuredDataLines = structuredData.map(
    (item, index) => `<script type="application/ld+json" data-seo="structured-data-${index}">${JSON.stringify(item)}</script>`
  );

  return [
    "<!-- SEO_HEAD_START -->",
    ...metaLines.map((line) => `    ${line}`),
    ...structuredDataLines.map((line) => `    ${line}`),
    "    <!-- SEO_HEAD_END -->",
  ].join("\n");
}

function buildSitemap(pages) {
  const urls = pages
    .map((page) => {
      const entries = [
        `    <loc>${toAbsoluteUrl(page.path)}</loc>`,
        `    <lastmod>${siteConfig.lastModified}</lastmod>`,
      ];

      if (page.changeFrequency) {
        entries.push(`    <changefreq>${page.changeFrequency}</changefreq>`);
      }

      if (page.priority) {
        entries.push(`    <priority>${page.priority}</priority>`);
      }

      return ["  <url>", ...entries, "  </url>"].join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function buildRobots() {
  return `User-agent: *\nAllow: /\n\nHost: ${new URL(siteConfig.siteUrl).host}\nSitemap: ${siteConfig.siteUrl}/sitemap.xml\n`;
}

async function writeRouteHtml(templateHtml, page) {
  const pageHtml = templateHtml.replace(
    /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
    buildHeadMarkup(page)
  );

  const outputPath =
    page.path === "/"
      ? rootHtmlPath
      : path.join(distDir, page.path.replace(/^\//, ""), "index.html");

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, pageHtml, "utf8");
}

async function main() {
  const templateHtml = await fs.readFile(rootHtmlPath, "utf8");
  const pages = getAllPageSeo();

  await Promise.all(pages.map((page) => writeRouteHtml(templateHtml, page)));
  await fs.writeFile(path.join(distDir, "sitemap.xml"), buildSitemap(pages), "utf8");
  await fs.writeFile(path.join(distDir, "robots.txt"), buildRobots(), "utf8");
}

main().catch((error) => {
  console.error("Failed to generate SEO pages:", error);
  process.exitCode = 1;
});
