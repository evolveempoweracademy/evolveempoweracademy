import { absoluteUrl, ORGANIZATION_ID } from "@/lib/seo";
import { SITE } from "@/data/site-data";

export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PageSchema({ name, path, type = "WebPage", course = false }: {
  name: string; path: string; type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage"; course?: boolean;
}) {
  const url = absoluteUrl(path);
  const crumbs = [
    { name: "Home", item: absoluteUrl() },
    ...(course ? [{ name: "Courses", item: absoluteUrl("/courses") }] : []),
    ...(path !== "/" ? [{ name, item: url }] : []),
  ];
  return <StructuredData data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type, "@id": `${url}#webpage`, url, name, inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE.url}/#website` },
        about: { "@id": course ? `${url}#course` : ORGANIZATION_ID },
        ...(crumbs.length > 1 ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      },
      ...(crumbs.length > 1 ? [{
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
      }] : []),
    ],
  }} />;
}
