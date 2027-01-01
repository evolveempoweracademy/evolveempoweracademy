# SEO, AEO and GEO audit

Checked 1 January 2027. The changes below are in the local codebase; this audit did not publish a deployment or submit URLs to search engines.

## Findings and changes

| Area | Before | Implemented |
| --- | --- | --- |
| Preferred domain | Metadata and sitemap used the root domain even though Vercel redirects it to www | Production www origin shared by metadata, sitemap and structured data |
| Canonical URLs | No explicit page canonicals | Individual canonical URLs for all 15 public pages |
| Titles and descriptions | Basic metadata, several long descriptions and references to older offerings | Unique titles and descriptions for all pages, using current course data and Pune/online delivery accurately |
| Link previews | Mostly inherited homepage metadata; no explicit Twitter cards | Page-specific Open Graph URLs, titles, descriptions and images; large-image Twitter cards |
| Organization | Basic organization markup with a hard-coded rating | Organization and website identities with consistent address and contact details; removed aggregate rating markup |
| Courses | No course schema | Course data for all nine courses, provider, eligibility, subjects, listed fees and delivery mode; course-list schema on the listing page |
| Page structure | No page or breadcrumb schema | WebPage, AboutPage, ContactPage, CollectionPage and breadcrumb data where relevant |
| Answers | General homepage FAQs | Existing homepage FAQs encoded from the same data; four visible questions and answers per course, generated from its facts |
| Homepage context | Primarily promotional opening copy | Visible summary of what the academy teaches, where it operates and where to compare fees |
| Crawl discovery | Public robots file and sitemap existed | Public crawling retained, API path excluded, sitemap points to www; removed fixed last-modified timestamps rather than implying unverified freshness |

The online courses list two hours per week, not their total duration. The new answers preserve that distinction and ask visitors to confirm total programme length and batch dates with the academy.

## Validation

- `npm run build`: passed, including TypeScript and prerendering.
- `npm run lint`: no errors; three pre-existing image optimization warnings in hero components remain.
- `python scripts/verify-seo.py`: passed for all 15 pages and nine courses. Checks emitted HTML, unique metadata, matching canonical and Open Graph URLs, local social images, course listing/detail agreement, 41 FAQ answers against rendered content, sitemap, robots and noindex on the 404 page.
- Live HTTPS check: the root domain returned a 308 redirect to www; www returned 200 from Vercel. This verifies the domain resolution at the time of the check, not worldwide cache state.

These checks validate the local build. They do not constitute Google's Rich Results Test, an indexing report or a mobile performance measurement.

## Remaining launch work

1. Deploy this build, then check the production HTML, sitemap and robots file.
2. Verify the domain in Google Search Console and Bing Webmaster Tools; submit `https://www.evolveempoweracademy.com/sitemap.xml` and inspect the home, course-list and priority course URLs. Account access has not been supplied or verified in this task.
3. Validate live structured data using the Schema.org validator and Google's Rich Results Test. Schema validity does not guarantee a search feature.
4. Run a mobile PageSpeed/Core Web Vitals assessment on the deployed pages, particularly the video-heavy homepage. No performance score is claimed here.
5. Verify the Google Business Profile website, address, phone and opening hours match the academy; profile ownership and configuration were not checked.
6. Review old WordPress URLs and their redirect destinations against actual indexed pages/backlinks. In particular, legacy routes such as `/garbh-sanskar` currently map to a different course; that mapping needs a content/business decision. Existing redirects were preserved in this change.
7. Confirm published fees, eligibility, trainer qualifications, review provenance and statistics such as students counselled and satisfaction rate. Existing business claims were not independently substantiated in this audit; no new claims or reviews were invented.
8. Verify enquiries and advertising conversion tracking before launching paid campaigns. SEO metadata does not install analytics or ad tracking.

## What AEO and GEO mean here

The implementation makes useful answers available in server-rendered HTML and describes the academy and courses consistently. It does not promise AI citations or search rankings. Google's current guidance says ordinary SEO foundations remain relevant to its generative search features and that special AI files or markup are not required. An `llms.txt` file was therefore not added as a supposed ranking requirement. [Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

FAQ schema reflects visible content for semantic clarity; it is not a promise of Google FAQ rich results, which Google discontinued in 2026. [Google documentation updates](https://developers.google.com/search/updates)

Organization aggregate-rating markup was removed because Google excludes self-serving organization reviews from review-star eligibility. Existing visible testimonials were preserved. [Google review guidance](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)

The wildcard robots rule continues to allow public search crawling. Actual access can also depend on hosting firewall settings, which were not changed here.
