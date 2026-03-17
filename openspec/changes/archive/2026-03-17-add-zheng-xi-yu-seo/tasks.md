## 1. Resume SEO Data Model

- [x] 1.1 Extend `src/data/resume.ts` types and exported data with SEO-specific fields such as metadata summary, keywords, aliases, and canonical site URL
- [x] 1.2 Ensure SEO fields reuse the same personal identity and career content as the visible resume sections

## 2. Head Metadata and Structured Data

- [x] 2.1 Add homepage logic to set document title, meta description, canonical, Open Graph, and Twitter metadata from the structured resume data
- [x] 2.2 Add JSON-LD output for `Person` and `ProfilePage` using the structured resume data

## 3. Search Discovery Assets

- [x] 3.1 Add `robots.txt` and `sitemap.xml` assets that expose the homepage canonical URL consistently
- [x] 3.2 Review homepage semantic structure to ensure major sections remain discoverable to crawlers and assistive technology

## 4. Verification

- [x] 4.1 Build the site and verify generated output includes the expected SEO metadata and search discovery assets
- [x] 4.2 Manually validate that the homepage presents "鄭希寓" as the primary searchable page topic across visible content and metadata
