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
    q: "Why should I build custom software instead of using a subscription tool?",
    a: "Subscription tools are great for starting, but they often become a feature prison as you grow. Bespoke software removes monthly per-user fees and gives you full control over the roadmap, so the software fits your business, not the other way around.",
  },
  {
    q: "What if I only have a rough idea and no technical specs?",
    a: "That's where most of our best projects start. We help with product strategy as well as code: together we turn your idea into a clickable prototype, then a technical roadmap, before any production code is written.",
  },
  {
    q: "Can you integrate with my existing data and systems?",
    a: "Yes. Whether it's a legacy SQL database, a tangle of spreadsheets or a set of third-party APIs, we build the connections that make separate systems work together.",
  },
  {
    q: "How do you handle changes during development?",
    a: "We work in two-week sprints, so you see progress every two weeks. If we find a better approach mid-build, we change course. You're never locked into a rigid plan made before the work started.",
  },
  {
    q: "Who owns the source code when the project ends?",
    a: "You own 100% of the IP and source code. We offer ongoing support, but we build with industry-standard tools so any competent engineering team could take over if you move in-house.",
  },
];
