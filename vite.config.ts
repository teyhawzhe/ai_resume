import type { Plugin } from "vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resumeData } from "./src/data/resume";
import { buildSeoArtifacts } from "./src/seo";

function resolveBasePath(siteUrl: string) {
  const pathname = new URL(siteUrl).pathname;
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.slice(-1) === "/" ? pathname : `${pathname}/`;
}

function resumeSeoPlugin(): Plugin {
  const seo = buildSeoArtifacts(resumeData);

  return {
    name: "resume-seo",
    transformIndexHtml(html) {
      return {
        html,
        tags: [
          { tag: "title", children: seo.head.title, injectTo: "head" },
          {
            tag: "meta",
            attrs: { name: "description", content: seo.head.description },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { name: "keywords", content: seo.head.keywords },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { name: "author", content: seo.head.author },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { name: "robots", content: "index, follow" },
            injectTo: "head",
          },
          {
            tag: "link",
            attrs: { rel: "canonical", href: seo.head.canonicalUrl },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { property: "og:title", content: seo.head.title },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { property: "og:description", content: seo.head.description },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { property: "og:type", content: seo.head.ogType },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { property: "og:url", content: seo.head.canonicalUrl },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { property: "og:locale", content: seo.head.locale },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { name: "twitter:card", content: seo.head.twitterCard },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { name: "twitter:title", content: seo.head.title },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: {
              name: "twitter:description",
              content: seo.head.description,
            },
            injectTo: "head",
          },
        ],
      };
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const requestUrl = (request as { url?: string }).url ?? "";

        if (requestUrl === "/robots.txt") {
          response.setHeader("Content-Type", "text/plain; charset=utf-8");
          response.end(seo.robotsTxt);
          return;
        }

        if (requestUrl === "/sitemap.xml") {
          response.setHeader("Content-Type", "application/xml; charset=utf-8");
          response.end(seo.sitemapXml);
          return;
        }

        next();
      });
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: seo.robotsTxt,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: seo.sitemapXml,
      });
    },
  };
}

export default defineConfig({
  base: resolveBasePath(resumeData.seo.siteUrl),
  plugins: [react(), resumeSeoPlugin()],
});
