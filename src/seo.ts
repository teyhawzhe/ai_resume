import type { ResumeData } from "./data/resume";

interface HeadMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords: string;
  author: string;
  locale: string;
  ogType: string;
  twitterCard: string;
}

interface SeoArtifacts {
  head: HeadMetadata;
  jsonLd: Record<string, unknown>;
  robotsTxt: string;
  sitemapXml: string;
}

function ensureTrailingSlash(url: string) {
  return url.slice(-1) === "/" ? url : `${url}/`;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function ensureMetaTag(
  attribute: "name" | "property",
  value: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${value}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function ensureLinkTag(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]`,
  );

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

export function buildSeoArtifacts(data: ResumeData): SeoArtifacts {
  const canonicalUrl = ensureTrailingSlash(data.seo.siteUrl);
  const head: HeadMetadata = {
    title: data.seo.title,
    description: data.seo.description,
    canonicalUrl,
    keywords: data.seo.keywords.join(", "),
    author: data.profile.name,
    locale: data.seo.locale,
    ogType: "profile",
    twitterCard: "summary",
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${canonicalUrl}#profile-page`,
        url: canonicalUrl,
        name: head.title,
        description: head.description,
        inLanguage: data.seo.inLanguage,
        about: {
          "@id": `${canonicalUrl}#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${canonicalUrl}#person`,
        name: data.profile.name,
        alternateName: data.seo.aliases,
        givenName: "希寓",
        familyName: "鄭",
        jobTitle: data.profile.title,
        description: head.description,
        email: `mailto:${data.profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: data.profile.location,
          addressCountry: "TW",
        },
        knowsAbout: data.hero.strengths,
        alumniOf: data.education.map((entry) => ({
          "@type": "CollegeOrUniversity",
          name: entry.school,
          department: entry.department,
        })),
        worksFor: {
          "@type": "Organization",
          name: data.workExperience[0]?.company,
        },
        url: canonicalUrl,
      },
    ],
  };

  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${canonicalUrl}sitemap.xml\n`;
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    "  <url>",
    `    <loc>${escapeXml(canonicalUrl)}</loc>`,
    "    <changefreq>monthly</changefreq>",
    "    <priority>1.0</priority>",
    "  </url>",
    "</urlset>",
  ].join("\n");

  return {
    head,
    jsonLd,
    robotsTxt,
    sitemapXml,
  };
}

export function applyDocumentMetadata(data: ResumeData) {
  const { head } = buildSeoArtifacts(data);

  document.title = head.title;
  ensureLinkTag("canonical", head.canonicalUrl);

  ensureMetaTag("name", "description", head.description);
  ensureMetaTag("name", "keywords", head.keywords);
  ensureMetaTag("name", "author", head.author);
  ensureMetaTag("name", "robots", "index, follow");
  ensureMetaTag("property", "og:title", head.title);
  ensureMetaTag("property", "og:description", head.description);
  ensureMetaTag("property", "og:type", head.ogType);
  ensureMetaTag("property", "og:url", head.canonicalUrl);
  ensureMetaTag("property", "og:locale", head.locale);
  ensureMetaTag("name", "twitter:card", head.twitterCard);
  ensureMetaTag("name", "twitter:title", head.title);
  ensureMetaTag("name", "twitter:description", head.description);
}
