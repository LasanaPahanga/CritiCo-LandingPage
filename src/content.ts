// Copy shared by the page and its structured data. Every fact here comes from
// the client: the live sites in `cases`, and the studio's own terms in `faqs`.
// The FAQ is also written into the page's FAQPage JSON-LD at build time
// (vite.config.ts), so the two never drift apart.

export const faqs = [
  {
    q: "What kinds of projects do you take on?",
    a: "Custom software and web apps, websites, AI chatbots and workflow automation, CRM set-up and integration, and the data work that connects them. If it runs your business and it is built on the web, we can usually help.",
  },
  {
    q: "Do you work with clients outside Sri Lanka?",
    a: "Yes. We are a software development company in Moratuwa, Sri Lanka, and we work with businesses at home and abroad, including the two UK legal-services platforms in our work. We support clients in UK hours; Colombo is 4.5 to 5.5 hours ahead of London.",
  },
  {
    q: "How does a project start?",
    a: "With a short call to understand the problem, then a written scope and a fixed price. If you would rather start small, we can begin with a paid pilot, such as a prototype or a single workflow, and credit it against the full project.",
  },
  {
    q: "How do payments work?",
    a: "Payments are tied to milestones you can click through, not to promises. Anything outside the written scope is quoted in writing before work starts, so there are no surprise fees.",
  },
  {
    q: "Who owns the code and the accounts?",
    a: "You do. The code, domain, hosting and every vendor login are in your name from day one, and we build with standard tools so another team could take over if you ever want to move in-house.",
  },
  {
    q: "How do you build AI chatbots and automation safely?",
    a: "We set the assistant up on your real documents and customer questions, test it on them, and keep a person in the loop: it drafts or answers routine questions, and hands anything unusual to your team.",
  },
];

export type Case = {
  name: string;
  sector: string;
  title: string;
  summary: string;
  host: string;
  url: string;
  points: string[];
  tags: string[];
  cover: { src: string; alt: string };
  detail: { src: string; alt: string };
};

export const cases: Case[] = [
  {
    name: "Expat Money",
    sector: "Document legalisation, UK",
    title: "An online ordering platform for UK document legalisation",
    summary:
      "People living abroad often need a UK document legalised before an employer, a bank or a government will accept it. Expat Money, in partnership with Temple Gate Solicitors, turns that errand into one order: choose a service, choose the documents, give a delivery address, confirm.",
    host: "legalisation.expatmoney.com",
    url: "https://legalisation.expatmoney.com/",
    points: [
      "Apostilles, embassy and solicitor attestation, and replacement UK certificates from one starting page",
      "A four-step order with a running fee summary beside every step",
      "Documents grouped as personal, academic and business, each with a quantity control",
    ],
    tags: ["Custom web app", "Online ordering", "Website"],
    cover: {
      src: "/assets/work/expat-order",
      alt: "The Expat Money order screen: four steps across the top, documents grouped as personal, academic and business, and the order summary on the right",
    },
    detail: {
      src: "/assets/work/expat-home",
      alt: "The Expat Money legalisation home page: Secure your documents abroad, with what you can order and a start-your-order button",
    },
  },
  {
    name: "Prime Apostille",
    sector: "Apostille and certification, UK",
    title: "A website that explains apostilles and takes the order",
    summary:
      "Prime Apostille legalises UK documents for use abroad. The site answers a visitor's first questions, what an apostille is and whether their country needs one, then takes the order online.",
    host: "primeapostille.co.uk",
    url: "https://primeapostille.co.uk/",
    points: [
      "Five services, each with its own page: apostille, embassy attestation, solicitor certification, translation and UK document orders",
      "A page for each document type, and embassy attestation pages by country",
      "Reference pages on the Hague Convention, with an A to Z of member countries",
    ],
    tags: ["Website", "Online ordering", "Service pages"],
    cover: {
      src: "/assets/work/prime-home",
      alt: "The Prime Apostille home page: the UK apostille service and its five services",
    },
    detail: {
      src: "/assets/work/prime-service",
      alt: "The Prime Apostille service page: what an apostille is and what the service includes",
    },
  },
];
