"""Check the actual prerendered HTML after npm run build (Python 3, no packages)."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / ".next/server/app"
ORIGIN = "https://www.evolveempoweracademy.com"


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.canonicals = []
        self.title = ""
        self.h1_count = 0
        self.schemas = []
        self.text = []
        self.tag = ""
        self.schema_buffer = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tag = tag
        if tag == "h1":
            self.h1_count += 1
        if tag == "meta":
            key = attrs.get("name", attrs.get("property", ""))
            self.meta.setdefault(key, []).append(attrs.get("content", ""))
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href", ""))
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.schema_buffer = ""

    def handle_endtag(self, tag):
        if tag == "script" and self.schema_buffer is not None:
            self.schemas.append(json.loads(self.schema_buffer))
            self.schema_buffer = None
        self.tag = ""

    def handle_data(self, text):
        if self.tag == "title":
            self.title += text
        if self.schema_buffer is not None:
            self.schema_buffer += text
        elif self.tag not in ("script", "style"):
            self.text.append(text)


def normalize(url):
    return url.rstrip("/")


def check(condition, message):
    if not condition:
        raise AssertionError(message)


sitemap = ET.fromstring((BUILD / "sitemap.xml.body").read_text(encoding="utf-8"))
urls = [node.text for node in sitemap.findall("{*}url/{*}loc")]
check(len(urls) == len(set(urls)), "Duplicate sitemap URLs")
titles, descriptions, course_urls = set(), set(), set()
list_urls = set()
faq_count = 0

for url in urls:
    check(url.startswith(ORIGIN + "/"), f"Wrong sitemap domain: {url}")
    route = urlparse(url).path.strip("/")
    file = BUILD / (f"{route}.html" if route else "index.html")
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    check(page.h1_count == 1, f"{url}: expected one H1")
    check(len(page.canonicals) == 1 and normalize(page.canonicals[0]) == normalize(url), f"{url}: canonical mismatch")
    check(page.title and page.title not in titles, f"{url}: missing/duplicate title")
    titles.add(page.title)
    desc = page.meta.get("description", [])
    check(len(desc) == 1 and desc[0] and desc[0] not in descriptions, f"{url}: missing/duplicate description")
    descriptions.add(desc[0])
    check("noindex" not in ",".join(page.meta.get("robots", [])), f"{url}: accidentally noindex")
    check(page.meta.get("og:title") == [page.title], f"{url}: OG title mismatch")
    check(page.meta.get("og:description") == desc, f"{url}: OG description mismatch")
    check(normalize(page.meta["og:url"][0]) == normalize(url), f"{url}: OG URL mismatch")
    check(page.meta.get("twitter:card") == ["summary_large_image"], f"{url}: missing social card")
    image_path = urlparse(page.meta["og:image"][0]).path.lstrip("/")
    check((ROOT / "public" / image_path).is_file(), f"{url}: broken social image")
    nodes = [node for data in page.schemas for node in data.get("@graph", [data])]
    check(any(node.get("@type") == "EducationalOrganization" for node in nodes), f"{url}: missing organization")
    text = " ".join(" ".join(page.text).split())
    for node in nodes:
        if node.get("@type") == "FAQPage":
            for question in node["mainEntity"]:
                for value in (question["name"], question["acceptedAnswer"]["text"]):
                    check(" ".join(value.split()) in text, f"{url}: FAQ schema differs from rendered content")
                faq_count += 1
        if node.get("@type") == "Course":
            course_urls.add(node["url"])
            check(node["name"] in text, f"{url}: course name absent from content")
            check(node["url"] == normalize(url), f"{url}: course URL mismatch")
            check(node["provider"]["@id"] == ORIGIN + "/#academy", f"{url}: provider mismatch")
        if node.get("@type") == "ItemList":
            list_urls.update(item["url"] for item in node["itemListElement"])
        if node.get("@type") == "BreadcrumbList":
            check(node["itemListElement"][-1]["item"] == url, f"{url}: breadcrumb mismatch")

check(course_urls == list_urls, "Course listing and detail schema disagree")
robots = (BUILD / "robots.txt.body").read_text(encoding="utf-8")
check("Allow: /" in robots and "Disallow: /api/" in robots, "Incorrect crawler rules")
check(f"Sitemap: {ORIGIN}/sitemap.xml" in robots, "Wrong robots sitemap URL")
missing = Page()
missing.feed((BUILD / "_not-found.html").read_text(encoding="utf-8"))
check("noindex" in ",".join(missing.meta.get("robots", [])), "404 must not be indexed")
print(f"PASS: {len(urls)} pages; unique metadata and canonicals; {len(course_urls)} courses; {faq_count} FAQ answers match rendered HTML; sitemap, robots, social images and 404 checked.")
