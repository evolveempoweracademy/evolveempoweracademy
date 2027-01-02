import type { Metadata } from "next";
import { COURSES, PROGRAMME_PHOTOS, SITE, type Course } from "@/data/site-data";

export const absoluteUrl = (path = "/") => new URL(path, `${SITE.url}/`).href;
export const ORGANIZATION_ID = `${SITE.url}/#academy`;

export function pageMetadata({ title, description, path, image = PROGRAMME_PHOTOS.aviation.image, imageAlt = image === PROGRAMME_PHOTOS.aviation.image ? PROGRAMME_PHOTOS.aviation.imageAlt : SITE.name }: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE.name,
      url: absoluteUrl(path),
      title,
      description,
      images: [{ url: absoluteUrl(image), alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: absoluteUrl(image), alt: imageAlt }],
    },
  };
}

export const HOME_SEO = {
  title: "Aviation & Personality Training Pune | Evolve & Empower",
  description: "Explore aviation, hospitality, personality development and career training in Viman Nagar, Pune, plus online wellbeing courses. Book a free consultation.",
  path: "/",
};

const COURSE_TITLES: Record<string, string> = {
  "aviation-professional-excellence": "Aviation & Cabin Crew Training Pune | Evolve & Empower",
  "hospitality-professional-excellence": "Hospitality Training in Pune | Evolve & Empower",
  "corporate-professional-excellence": "Corporate Skills Training Pune | Evolve & Empower",
  "professional-readiness-programme-prp": "Career Readiness Programme Pune | Evolve & Empower",
  "personality-excellence-mastery": "Personality Development Pune | Evolve & Empower",
  "digital-wellbeing-for-teens": "Digital Wellbeing for Teens Online | Evolve & Empower",
  "mindfulness-mental-resilience": "Online Mindfulness & Resilience | Evolve & Empower",
  "mental-resilience-wellbeing-skills": "Online Resilience & Wellbeing Skills | Evolve & Empower",
  "adolescent-self-care-toolkit": "Online Adolescent Self-Care Course | Evolve & Empower",
};

export function courseMetadata(course: Course): Metadata {
  const online = course.format === "Online";
  return pageMetadata({
    title: COURSE_TITLES[course.slug] ?? `${course.shortTitle} | ${SITE.shortName}`,
    description: `${course.title}: ${course.duration.toLowerCase()}, ${online ? "online" : "Viman Nagar, Pune"}${course.fee ? `, ${course.fee}` : ""}. Explore eligibility and course details. Book a free consultation.`,
    path: `/courses/${course.slug}`,
    image: course.image,
    imageAlt: course.imageAlt,
  });
}

export type QuestionAnswer = { q: string; a: string };

export function courseQuestions(course: Course): QuestionAnswer[] {
  return [
    { q: `Who can join ${course.title}?`, a: course.level.replace(/^Eligibility:\s*/, "") + "." },
    {
      q: "How long is the course and where are classes held?",
      a: course.format === "Online"
        ? `Classes are online, with ${course.duration.toLowerCase()} of scheduled learning. Contact the academy for the total programme length and upcoming batch dates.`
        : `The course lasts ${course.duration.toLowerCase()}. Classes are held at ${SITE.address}. Contact the academy for upcoming batch dates.`,
    },
    ...(course.fee ? [{ q: "What is the programme fee?", a: `The listed programme fee is ${course.fee}. Contact the academy for payment details before enrolling.` }] : []),
    { q: "How do I enquire or book a consultation?", a: `Use the enquiry form on this page, call ${SITE.phoneDisplay}, or message the academy on WhatsApp to book a free consultation.` },
  ];
}

export function faqSchema(questions: QuestionAnswer[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": ORGANIZATION_ID,
      name: SITE.name,
      url: absoluteUrl(),
      description: HOME_SEO.description,
      logo: absoluteUrl("/images/logo.png"),
      email: SITE.email,
      telephone: SITE.phoneRaw,
      founder: { "@type": "Person", "@id": `${SITE.url}/about#nabanita-dey`, name: "Dr. Nabanita Dey", jobTitle: "Founder & Lead Aviation Trainer" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "11th Floor, Tower 2, Phoenix Fountainhead, Plot No. 207, Nagar Road, Viman Nagar",
        addressLocality: "Pune", addressRegion: "Maharashtra", postalCode: "411014", addressCountry: "IN",
      },
      contactPoint: { "@type": "ContactPoint", telephone: SITE.phoneRaw, contactType: "admissions", email: SITE.email },
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: absoluteUrl(), name: SITE.name, publisher: { "@id": ORGANIZATION_ID }, inLanguage: "en-IN" },
  ],
};

export function courseSchema(course: Course) {
  const url = absoluteUrl(`/courses/${course.slug}`);
  const months = course.duration.match(/^(\d+) Months$/);
  const price = course.fee?.replace(/[^0-9.]/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    url,
    name: course.title,
    description: course.description,
    image: absoluteUrl(course.image),
    provider: { "@type": "EducationalOrganization", "@id": ORGANIZATION_ID, name: SITE.name, url: absoluteUrl() },
    educationalPrerequisites: course.level,
    teaches: course.highlights.map((item) => item.replace(/^\d+\.\s*/, "")),
    ...(months ? { timeRequired: `P${months[1]}M` } : {}),
    ...(price ? { offers: { "@type": "Offer", price, priceCurrency: "INR", url, category: "Paid" } } : {}),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: course.format === "Online" ? "online" : "onsite",
      ...(course.format === "Online" ? {} : { location: { "@type": "Place", name: SITE.name, address: organizationSchema["@graph"][0].address } }),
    },
  };
}

export const courseListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE.url}/courses#list`,
  numberOfItems: COURSES.length,
  itemListElement: COURSES.map((course, index) => ({
    "@type": "ListItem", position: index + 1, url: absoluteUrl(`/courses/${course.slug}`), name: course.title,
  })),
};
