// Copy shared between components and the structured data in seo.ts, so the
// FAQ answers Google reads always match the ones on the page.

export const SITE_URL = "https://www.critico.live";

export const CONTACT = {
  email: "hello@critico.live",
  phone: "+94 74 022 4877",
  phoneHref: "tel:+94740224877",
  address: "Moratuwa, Sri Lanka",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Moratuwa%2C%20Sri%20Lanka",
  linkedin: "https://www.linkedin.com/company/criti-co",
};

export const faqs = [
  {
    q: "Why build custom software instead of subscribing?",
    a: "Subscription tools are a good start but get in the way as you grow. Custom software has no per-user fees, and you decide what it does next.",
  },
  {
    q: "What if I only have a rough idea for the software?",
    a: "Most of our projects start that way. We turn the idea into a clickable prototype and a technical plan before any production code is written.",
  },
  {
    q: "Can you connect our existing software?",
    a: "Yes. A legacy SQL database, a tangle of spreadsheets or third-party APIs: we build the connections so they work as one system.",
  },
  {
    q: "What happens if plans change mid-build?",
    a: "We work in two-week sprints, so the plan can change at every review. You are never locked into decisions made before the work started.",
  },
  {
    q: "Who owns the software when the project ends?",
    a: "You own all of the code and IP. We build with standard tools, so any capable team can take it over if you move in-house.",
  },
];
