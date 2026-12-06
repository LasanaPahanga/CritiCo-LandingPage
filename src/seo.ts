// Per-page <head> tags, injected at build time by the prerenderer.
// Shared tags (robots, fonts, analytics, og:image) live in index.html.
import { SITE_URL, CONTACT, faqs } from "./content";

type HeadElement = { type: string; props: Record<string, string>; children?: string };

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  jsonLd: object[];
};

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "CritiCo",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/favicon.png`,
  image: `${SITE_URL}/assets/og-image.png`,
  email: CONTACT.email,
  telephone: CONTACT.phoneHref.replace("tel:", ""),
  address: { "@type": "PostalAddress", addressLocality: "Moratuwa", addressCountry: "LK" },
  sameAs: [CONTACT.linkedin],
  description:
    "CritiCo is a software engineering studio that builds custom software, AI systems and process automation for high-growth businesses.",
  areaServed: "Worldwide",
  knowsAbout: [
    "Custom Software Development",
    "AI Engineering",
    "AI Agent Development",
    "Process Automation",
    "Data Pipeline Architecture",
    "Technical Strategy",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software Engineering Services",
    itemListElement: [
      ["Custom Software Development", "Custom web and mobile applications engineered to your business requirements."],
      ["AI Agent Development", "Custom AI support agents using retrieval-augmented generation for 24/7 automated operations."],
      ["Process Automation", "Intelligent workflow automation and real-time system integration for business operations."],
      ["Data & Workflow Automation", "Cross-platform data pipelines, automated reporting and unified data ecosystems."],
      ["Technical Strategy & Consulting", "Digital transformation roadmaps, architecture audits and AI implementation planning."],
    ].map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })),
  },
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "CritiCo",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

const webPage = (path: string, name: string) => ({
  "@type": "WebPage",
  "@id": `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
});

const HOME_TITLE = "Custom Software Development & AI Engineering | CritiCo";
const PRIVACY_TITLE = "Privacy Policy | CritiCo";

export const pages: Record<string, PageMeta> = {
  "/": {
    path: "/",
    title: HOME_TITLE,
    description:
      "CritiCo builds custom software, AI agents and process automation for high-growth businesses. From prototype to production, you own 100% of the code.",
    jsonLd: [
      organization,
      website,
      { ...webPage("/", HOME_TITLE), primaryImageOfPage: `${SITE_URL}/assets/og-image.png` },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    title: PRIVACY_TITLE,
    description:
      "How CritiCo collects, uses and protects the information you share through critico.live, including the contact form, newsletter and analytics.",
    jsonLd: [organization, website, webPage("/privacy-policy", PRIVACY_TITLE)],
  },
};

export const getPage = (path: string): PageMeta => pages[path.replace(/\/$/, "") || "/"] ?? pages["/"];

/** Head elements for the prerenderer (vite-prerender-plugin format). */
export const headElements = (page: PageMeta): Set<HeadElement> => {
  const url = `${SITE_URL}${page.path === "/" ? "/" : page.path}`;
  return new Set<HeadElement>([
    { type: "meta", props: { name: "description", content: page.description } },
    { type: "link", props: { rel: "canonical", href: url } },
    { type: "meta", props: { property: "og:url", content: url } },
    { type: "meta", props: { property: "og:title", content: page.title } },
    { type: "meta", props: { property: "og:description", content: page.description } },
    { type: "meta", props: { name: "twitter:title", content: page.title } },
    { type: "meta", props: { name: "twitter:description", content: page.description } },
    {
      type: "script",
      props: { type: "application/ld+json" },
      children: JSON.stringify({ "@context": "https://schema.org", "@graph": page.jsonLd }),
    },
  ]);
};
