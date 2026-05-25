# The Caldera Throne - SEO and Metadata Audit

Date: 2026-05-25  
Audit type: read-only.

## Summary

SEO score: 55/100.

The site has a useful SEO foundation: most main pages have titles, meta descriptions, canonical tags, Open Graph tags, Twitter card tags, and some structured data. However, the system is not professional yet because sitemap URLs conflict with canonical policy, hreflang is absent, structured data is incomplete, image SEO is unmanaged, and hundreds of duplicate landing/redirect pages create crawl bloat.

## Metadata Inventory

| Page | Title | Description | Canonical | OG/Twitter | Schema | Hreflang |
|---|---|---|---|---|---|---|
| `index.html` | Present | Present | `/` | Present | Present | Missing |
| `novels.html` | Present | Present | `/novels` | Present | Missing | Missing |
| `characters.html` | Present | Present | `/characters` | Present | Missing | Missing |
| `illustrations.html` | Present | Present | `/illustrations` | Present | Missing | Missing |
| `world.html` | Present | Thin/truncated | `/world` | Present | Missing | Missing |
| `adaptation.html` | Present | Present | `/adaptation` | Present | Present | Missing |
| `author.html` | Present | Present | `/author` | Present | Present | Missing |
| `rights.html` | Present | Present | `/rights` | Present | Missing | Missing |
| `book-illustrations.html` | Redirect/moved title | Missing | `/illustrations` | Missing | Missing | Missing |

## Keyword Discoverability

| Search intent | Current strength | Notes |
|---|---|---|
| The Caldera Throne | Strong | Homepage and metadata are clearly branded. |
| Mustafa EL Ahwal | Medium | Present, but mixed capitalization with `Mustafa El Ahwal`. |
| Mustafa El Ahwal | Medium | Present as alternate in some places. |
| مصطفى محمد الأحول | Weak | Arabic name appears through JS/localization, not true metadata/page content. |
| adult epic fantasy | Medium | Present in homepage/novels metadata. |
| political fantasy series | Medium | Present. |
| war fantasy novels | Medium | Present, but page targeting could be cleaner. |
| fantasy book series | Medium | Present. |
| book adaptation rights | Medium | Rights/adaptation pages target this but need schema/disclaimer. |
| screen rights | Strong | Adaptation metadata targets screen rights. |
| TV adaptation fantasy series | Medium | Present but should avoid implying an existing adaptation. |
| premium fantasy series | Medium | Present. |
| political war fantasy | Strong | Core positioning. |
| fantasy author Qatar | Weak | No strong visible/metadata strategy found. Use only if factually intended. |
| fantasy novelist | Medium | Author page can improve this. |

## Findings

Finding: Sitemap URL policy is inconsistent.  
Location: `sitemap.xml`.  
Severity: High  
Category: SEO  
Why it matters: Search engines should see one canonical URL pattern.  
Evidence: Canonicals use `/novels`, `/illustrations`, `/adaptation`, `/rights`; sitemap includes `.html` URLs for several pages. Live `.html` URLs redirect to extensionless.  
Recommended fix: Use extensionless URLs in sitemap and internal canonical strategy.  
Template impact: High.  
Priority: Phase 1.

Finding: Sitemap omits important pages.  
Location: `sitemap.xml`.  
Severity: Medium  
Category: SEO  
Why it matters: `characters` and `world` are live pages but absent from sitemap.  
Evidence: Live `/characters` and `/world` return 200; sitemap does not list them.  
Recommended fix: Add all intended canonical pages, or redirect/noindex pages not meant for search.  
Template impact: High.  
Priority: Phase 1.

Finding: No hreflang exists.  
Location: all root pages.  
Severity: High  
Category: Multilingual SEO  
Why it matters: Arabic/English discovery and correct regional indexing require language alternates.  
Evidence: inventory found 0 `hreflang` tags.  
Recommended fix: Generate `/en/` and `/ar/` pages with `hreflang="en"`, `hreflang="ar"`, and `x-default`.  
Template impact: Critical.  
Priority: Phase 3/4.

Finding: Structured data is incomplete.  
Location: `novels.html`, `characters.html`, `illustrations.html`, `rights.html`, `world.html`.  
Severity: Medium  
Category: SEO  
Why it matters: Books, author, creative work, image gallery, and contact page entities should be explicit.  
Evidence: schema blocks detected only on `index.html`, `author.html`, and `adaptation.html`.  
Recommended fix: Generate schema from shared data: `Book`, `CreativeWorkSeries`, `Person`, `WebSite`, `WebPage`, `ImageGallery`, `ContactPage`.  
Template impact: High.  
Priority: Phase 4.

Finding: Duplicate/keyword folders create crawl bloat.  
Location: many root keyword directories.  
Severity: High  
Category: SEO  
Why it matters: Hundreds of duplicate pages can look manipulative and dilute crawl budget.  
Evidence: duplicate groups include 100+ identical author/fantasy redirect pages and 80+ miniature/dollhouse pages.  
Recommended fix: Replace with explicit redirect rules, document purpose, and exclude from future template source.  
Template impact: Critical.  
Priority: Phase 1.

Finding: Social preview images are large PNGs and not centrally configured.  
Location: page OG/Twitter image tags.  
Severity: Medium  
Category: Social Metadata  
Why it matters: Social previews need stable 1200x630 images and predictable file size.  
Evidence: OG images reference multi-megabyte PNG covers/author image paths.  
Recommended fix: Create dedicated `og-default.jpg/webp`, `og-author.jpg`, `og-rights.jpg` assets.  
Template impact: High.  
Priority: Phase 4/5.

Finding: `world.html` overlaps with `illustrations.html`.  
Location: `world.html`, `illustrations.html`.  
Severity: Medium  
Category: Search Intent  
Why it matters: Two pages with similar titles and visual-gallery intent compete with each other.  
Evidence: `world.html` title is "Illustrations | The Caldera Throne Political War Fantasy Series"; `illustrations.html` is also the official illustrations page.  
Recommended fix: Decide whether `world` is legacy, a world guide, or a gallery. Redirect or retitle accordingly.  
Template impact: Medium.  
Priority: Phase 1/4.

Finding: Author name capitalization is inconsistent.  
Location: page metadata/content.  
Severity: Medium  
Category: Entity SEO  
Why it matters: Entity consistency matters for author discovery.  
Evidence: both `Mustafa EL Ahwal` and `Mustafa El Ahwal` appear.  
Recommended fix: Use visible canonical name `Mustafa EL Ahwal`; use alternate spellings only in schema `alternateName`.  
Template impact: Medium.  
Priority: Phase 4.

## Recommended Title Patterns

- Home: `The Caldera Throne | Premium Adult Political War Fantasy Series`
- Novels: `The Caldera Throne Novels | Adult Political War Fantasy by Mustafa EL Ahwal`
- Characters: `Characters | The Caldera Throne Fantasy Series`
- Illustrations: `Concept Art & Illustrations | The Caldera Throne`
- Adaptation: `Screen Rights & TV Adaptation Potential | The Caldera Throne`
- Author: `Mustafa EL Ahwal | Author of The Caldera Throne`
- Rights: `Rights & Contact | The Caldera Throne by Mustafa EL Ahwal`

## Recommended Meta Description Pattern

Use 140-165 characters where possible:

- Include page topic.
- Include `The Caldera Throne`.
- Include `Mustafa EL Ahwal` where relevant.
- Include "adult political war fantasy" on core pages.
- Avoid overloading every page with every keyword.

## Recommended Structured Data

| Page | Recommended schema |
|---|---|
| Home | `WebSite`, `CreativeWorkSeries`, `Person` |
| Novels | `ItemList` of `Book`, plus `CreativeWorkSeries` |
| Individual book sections | `Book` |
| Characters | `ItemList` / `CreativeWork` character entity list |
| Illustrations | `ImageGallery`, `CreativeWork` |
| Adaptation | `CreativeWorkSeries`, `WebPage`, clear adaptation status |
| Author | `Person` with `alternateName` including Arabic and spelling variants |
| Rights | `ContactPage`, `Person`, rights inquiry contact point |

## Sitemap Recommendations

- Use only canonical extensionless URLs if live hosting keeps that pattern.
- Include every public page.
- Remove or redirect legacy pages from crawlable sitemap.
- Add image sitemap only after image assets are optimized and named cleanly.
- Generate sitemap from page data, not manual editing.

## Robots Recommendations

Current file is simple and acceptable for the clean page set:

```text
User-agent: *
Allow: /
Sitemap: https://thecalderathrone.com/sitemap.xml
```

Improve only after deciding whether legacy folders are deployed/indexable. If old artifacts stay in deploy output, disallow or remove them from hosting.

## Internal Linking Recommendations

- Standardize all internal links to extensionless public URLs or use generated routing.
- Link from adaptation and rights pages to each other with clear professional labels.
- Link from novels to characters and illustrations contextually.
- Add breadcrumbs only if the future site grows deeper than the current page set.

Final SEO verdict: the SEO base is promising but manually managed. It needs URL cleanup, hreflang, structured data expansion, and duplicate-folder cleanup before professional template use.

