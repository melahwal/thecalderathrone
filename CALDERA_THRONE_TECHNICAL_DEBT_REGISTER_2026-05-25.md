# The Caldera Throne - Technical Debt Register

Date: 2026-05-25  
Audit type: read-only.

| ID | Category | File/Page | Issue | Severity | Risk | Recommended Fix | Effort Estimate | Priority | Template Impact |
|---|---|---|---|---|---|---|---|---|---|
| TD-001 | Structure | Root project | 333 HTML files in a small official site | High | Crawl bloat, confusion, deployment clutter | Inventory and convert legitimate alternates to host redirects; exclude/archive the rest | Medium | P1 | Critical |
| TD-002 | SEO | Keyword folders | Many duplicate 640/644/681 byte pages | High | Doorway-page signal and duplicate content risk | Replace with explicit 301 redirect map if truly needed | Medium | P1 | Critical |
| TD-003 | Legacy files | `novels_files` | Downloaded external web app artifacts with broken references | Medium | Unprofessional deploy output, stale assets | Archive outside deploy output after verification | Low | P1 | High |
| TD-004 | Media | `images`, `assets` | 777 MB of PNG images | Critical | Slow deploys, slow pages, poor mobile UX | Optimize to WebP/AVIF/JPEG and keep originals out of deploy | High | P1/P5 | Critical |
| TD-005 | Media | `assets` and `images\Book Covers` | Duplicate book cover files | Medium | Repo bloat and inconsistent source of truth | Keep one canonical public derivative and one source original | Low | P5 | High |
| TD-006 | Media | `assets\author\miniatures` and `images\minitures` | Duplicate miniature images and misspelled folder | Medium | Confusing asset governance | Future rename with redirects; document source/final folders | Medium | P5 | High |
| TD-007 | Media naming | `images\Book Covers`, `images\book 1`, `images\Book 4` | Spaces and mixed case in folder names | Medium | Case-sensitive hosting and URL encoding risk | Future lowercase kebab-case migration with redirect map | Medium | P5 | High |
| TD-008 | Media naming | `images\characters` | Typo-prone filenames like `aurlius.png`, `asbourne.png` | Low | Searchability and automation risk | Normalize in future media migration | Low | P5 | Medium |
| TD-009 | Performance | `characters.html` | 40 images without native lazy loading | High | Poor page load and mobile performance | Add lazy loading, dimensions, thumbnails | Low | P1/P5 | High |
| TD-010 | Performance | `world.html` | 75 images without native lazy loading | High | Very heavy gallery load | Archive or rebuild as optimized data-driven gallery | Medium | P1/P5 | High |
| TD-011 | Performance | `novels.html` | 9 images without native lazy loading | Medium | Slower initial render | Lazy load below-fold images and set dimensions | Low | P1/P5 | Medium |
| TD-012 | SEO | `sitemap.xml` | URL format inconsistent with canonicals | High | Diluted crawl signals | Standardize extensionless URLs | Low | P1 | High |
| TD-013 | SEO | `sitemap.xml` | Omits `characters` and `world` | Medium | Important pages may be less discoverable | Add all canonical public pages or intentionally noindex/redirect | Low | P1 | High |
| TD-014 | SEO | `sitemap.xml` | `lastmod` stale | Low | Weak crawl freshness signal | Generate lastmod from release date or file data | Low | P1 | Medium |
| TD-015 | SEO | All pages | No `hreflang` | High | Weak multilingual SEO | Generate language-specific URLs and alternates | Medium | P3/P4 | Critical |
| TD-016 | SEO | `novels.html` | No Book schema detected | Medium | Missed rich entity context | Generate Book/CreativeWork schema from books data | Medium | P4 | High |
| TD-017 | SEO | `characters.html` | No structured data detected | Low | Missed entity clarity | Add ItemList/CreativeWork where appropriate | Low | P4 | Medium |
| TD-018 | SEO | `illustrations.html` | No ImageGallery/CreativeWork schema | Medium | Weak image/content discoverability | Add generated gallery schema | Low | P4 | High |
| TD-019 | SEO | `rights.html` | No ContactPage/Organization/Person schema | Medium | Rights contact less machine-readable | Add ContactPage schema | Low | P4 | High |
| TD-020 | SEO | `world.html` | Title overlaps with `illustrations.html` | Medium | Duplicate intent | Merge, redirect, or retitle with clear purpose | Low | P1/P4 | Medium |
| TD-021 | URL policy | HTML nav and live URLs | Local links use `.html`, live redirects to extensionless | Medium | Internal/external URL mismatch | Standardize source and public URL strategy | Medium | P1 | High |
| TD-022 | CSS | `styles.css` | 159 KB monolithic stylesheet | Medium | Hard to maintain safely | Split by tokens/base/components/pages in future architecture | Medium | P2/P7 | High |
| TD-023 | CSS | `layout-fix.css` | Separate fix stylesheet | Medium | Indicates patch layering | Fold into governed layout system after audit | Medium | P2 | High |
| TD-024 | CSS | `book-mobile-fix.css` | Mobile override file not linked from inspected root pages | Medium | Dead or stale code risk | Verify usage; archive if unused | Low | P1 | Medium |
| TD-025 | CSS | `styles.css`, `book-mobile-fix.css` | Heavy use of `!important` in RTL/mobile fixes | Medium | Fragile cascade and template reuse risk | Replace with logical properties and component states | High | P3/P7 | Critical |
| TD-026 | CSS | `author.html`, `characters.html`, `novels.html` | Inline style blocks | Medium | Page-specific drift | Move to components/tokens later | Medium | P2 | High |
| TD-027 | Layout | All pages | Shared header/footer repeated in HTML | Medium | Updates require multi-file edits | Convert to partial/component | Medium | P7 | Critical |
| TD-028 | Layout | Cards/grids | No documented standard sizes for cards/frames | Medium | Inconsistent future pages | Define grid/frame/card standards | Medium | P2 | High |
| TD-029 | Translation | `script.js` | Translation and Arabic localization embedded in JS | High | Hard to scale or QA | Move to translation files | High | P3/P7 | Critical |
| TD-030 | Translation | All pages | `html lang="en"` only | High | Arabic mode not first-class | Generate language-specific HTML with correct `lang`/`dir` | Medium | P3 | Critical |
| TD-031 | Translation | All pages | No translated metadata | High | Arabic SEO weak | Translate titles/descriptions/schema | Medium | P3/P4 | Critical |
| TD-032 | Translation | `styles.css` | Broad RTL selectors | Medium | RTL layout may regress unpredictably | Use logical CSS and component-level RTL tests | Medium | P3 | High |
| TD-033 | JS | `script.js` | 71 KB combined behavior file | Medium | Hard to test and reuse | Split into nav, counters, translation, lightbox, forms later | Medium | P7 | High |
| TD-034 | JS | `script.js` | Uses `innerHTML` for generated UI/translated content | Medium | Potential injection risk if future data becomes external | Use safe rendering or sanitize data | Medium | P7 | High |
| TD-035 | Privacy | `script.js`, `functions/counter.js` | Visitor counter uses storage and third-party API | Medium | Privacy disclosure needed | Add privacy policy and configurable analytics/counter module | Low | P2 | High |
| TD-036 | Privacy | `rights.html`, `script.js` | Contact form collects personal data without visible privacy policy | High | Professional/legal risk | Add privacy policy and form disclosure | Low | P1/P2 | High |
| TD-037 | Contact | `script.js` | Placeholder Formspree fallback logic | High | Rights inquiries may fail or open email client unexpectedly | Configure endpoint or simplify to explicit email/contact method | Low | P1 | High |
| TD-038 | Legal | `adaptation.html` | Visible adaptation disclaimer not prominent enough | Medium | Could imply commissioned adaptation if read quickly | Add visible "no adaptation commissioned" disclaimer | Low | P2 | High |
| TD-039 | Legal | Site-wide | No terms/privacy pages | Medium | Weak corporate professionalism | Add privacy and optional terms/legal pages | Medium | P2 | High |
| TD-040 | Accessibility | All pages | No skip link found in inventory | Low | Keyboard users need faster navigation | Add skip-to-content link | Low | P6 | Medium |
| TD-041 | Accessibility | Image galleries | Alt text often formulaic | Medium | Weak screen reader value | Use meaningful alt text strategy from data model | Medium | P6 | High |
| TD-042 | Accessibility | Lightbox | Needs full keyboard/focus trap verification | Medium | Modal accessibility risk | Add focus management and ARIA dialog behavior | Medium | P6 | High |
| TD-043 | Accessibility | Gold-on-dark UI | Contrast needs measured verification | Medium | Readability risk | Run contrast audit across tokens | Low | P6 | Medium |
| TD-044 | Deployment | Root screenshots | Browser screenshots stored in production root | Low | Unnecessary deploy weight | Move to audit/archive folder excluded from deploy | Low | P1 | Medium |
| TD-045 | Deployment | No `.gitignore` observed in root listing | Medium | Future artifacts may be committed | Add `.gitignore` in future change phase | Low | P0/P1 | Medium |
| TD-046 | Deployment | No release checklist | Medium | Future fixes could break live site | Add deployment checklist | Low | P8 | High |
| TD-047 | Testing | Repo | No automated link/image/accessibility tests | Medium | Regressions likely | Add static checks and visual QA workflow | Medium | P8 | High |
| TD-048 | Content model | All pages | Books, characters, galleries hardcoded | High | Scaling requires repeated manual edits | Create JSON/YAML data model | High | P7 | Critical |
| TD-049 | Content | Author name | Mixed `Mustafa EL Ahwal` and `Mustafa El Ahwal` in metadata/content | Medium | Brand consistency and search ambiguity | Define canonical display and alternate names | Low | P2/P4 | Medium |
| TD-050 | Content | Arabic name | Arabic display name handled in JS, not consistent metadata | Medium | Weak Arabic identity/SEO | Add Arabic author name in language content and schema alternateName | Low | P3/P4 | High |
| TD-051 | Documentation | `README.md` | README is outdated versus actual structure | Medium | Future maintainers misled | Update after cleanup with real folder rules | Low | P8 | High |
| TD-052 | Documentation | Media | No image naming/compression rules | High | Continued asset bloat | Document media workflow | Low | P8 | High |
| TD-053 | Documentation | Translation | No translation governance docs | Medium | Arabic regressions likely | Add i18n authoring/testing docs | Medium | P8 | High |
| TD-054 | Security | Headers | No CSP/security header config observed | Low | Static site has limited risk, but headers improve baseline | Add host headers after external script decisions | Low | P2 | Medium |
| TD-055 | Browser compatibility | CSS | Uses `:has`, backdrop-filter, viewport/layout tricks | Medium | Safari/older browser differences possible | Test Chrome, Edge, Safari, Firefox and provide fallbacks | Medium | P8 | Medium |
| TD-056 | Content governance | `world.html` vs `illustrations.html` | Two overlapping visual pages | Medium | Confuses users and SEO | Decide: merge, redirect, or differentiate | Medium | P1/P4 | High |
| TD-057 | Data governance | `book-illustrations.js` | Gallery image counts/data in JS | Medium | Hard to update large galleries | Move to gallery manifest | Medium | P7 | High |
| TD-058 | Performance | Google Fonts | External fonts render-blocking risk | Low | FCP/CLS risk | Self-host or optimize font loading later | Medium | P5 | Medium |
| TD-059 | Metadata | Favicon | `rel="icon" href="data:,"` placeholder | Low | Weak brand polish/social identity | Add real favicon/app icons | Low | P4 | Medium |
| TD-060 | Deployment | Live redirects | `.html` redirects work live but are not documented | Medium | Future host migration may break URLs | Document redirect rules and include config | Low | P8 | High |

