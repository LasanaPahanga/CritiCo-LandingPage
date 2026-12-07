import { PrimaryLink, SectionLabel } from "./ui";

const stack1 = [
  { name: "LangChain", icon: "/assets/tools/langchain.svg" },
  { name: "TensorFlow", icon: "/assets/tools/tensorflow.svg" },
  { name: "PyTorch", icon: "/assets/tools/pytorch.svg" },
  { name: "OpenAI", icon: "/assets/tools/openai.svg" },
  { name: "Anthropic", icon: "/assets/tools/anthropic.svg" },
  { name: "Zapier", icon: "/assets/tools/si-zapier.svg" },
  { name: "Make", icon: "/assets/tools/make.svg" },
  { name: "n8n", icon: "/assets/tools/n8n.svg" },
  { name: "Python", icon: "/assets/tools/python.svg" },
  { name: "Docker", icon: "/assets/tools/docker.svg" },
];

const stack2 = [
  { name: "Google Sheets", icon: "/assets/tools/google-sheets.svg" },
  { name: "Airtable", icon: "/assets/tools/airtable.svg" },
  { name: "Notion", icon: "/assets/tools/notion.svg" },
  { name: "PostgreSQL", icon: "/assets/tools/postgres.svg" },
  { name: "BigQuery", icon: "/assets/tools/googlebigquery.svg" },
  { name: "MongoDB", icon: "/assets/tools/mongodb.svg" },
  { name: "HubSpot", icon: "/assets/tools/si-hubspot.svg" },
  { name: "Salesforce", icon: "/assets/tools/salesforce.svg" },
  { name: "Stripe", icon: "/assets/tools/si-stripe.svg" },
  { name: "Shopify", icon: "/assets/tools/shopify.svg" },
  { name: "JavaScript", icon: "/assets/tools/javascript.svg" },
];

const stack3 = [
  { name: "Cloudflare", icon: "/assets/tools/cloudflare.svg" },
  { name: "Datadog", icon: "/assets/tools/datadog.svg" },
  { name: "Vercel", icon: "/assets/tools/vercel.svg" },
  { name: "AWS", icon: "/assets/tools/aws.svg" },
  { name: "Google Cloud", icon: "/assets/tools/google-cloud.svg" },
  { name: "Azure", icon: "/assets/tools/azure.svg" },
  { name: "GitHub", icon: "/assets/tools/github.svg" },
  { name: "Twilio", icon: "/assets/tools/twilio.svg" },
  { name: "Slack", icon: "/assets/tools/slack.svg" },
  { name: "Intercom", icon: "/assets/tools/intercom.svg" },
  { name: "Figma", icon: "/assets/tools/figma.svg" },
];

// Two copies of the list scroll by half their width, so the loop has no seam.
// The reduced-motion rule in index.css stops it.
const MarqueeRow = ({ items, direction = "left", duration = 40 }: { items: typeof stack1, direction?: "left" | "right", duration?: number }) => {
  return (
    <div className="tech-stack-info">
      <div className="tech-stack-marquee-list">
        <div
          className={`marquee ${direction === "right" ? "right" : ""} flex w-max gap-[30px] pr-[30px] whitespace-nowrap`}
          style={{ ["--marquee-duration" as string]: `${duration}s` }}
        >
          {[...items, ...items].map((item, i) => (
            <div key={`${item.name}-${i}`} className="tech-stack-item" aria-hidden={i >= items.length ? "true" : undefined}>
              <img src={item.icon} className="tech-stack-icon" alt="" width="22" height="22" loading="lazy" />
              <div className="tech-stack-text">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const TechStack = () => {
  return (
    <section id="tech" className="tech-stack-section section-spacing-top">
      <div className="tech-stack-main section-title-spacing one">
        <div className="container">
          <div className="section-title-wrap mb-12">
            <div className="opacity-100 flex flex-col items-center">
              <SectionLabel>Platforms</SectionLabel>
              <h2 className="tech-stack-title heading-ink text-4xl md:text-5xl font-medium mt-8 text-center tracking-tight">
                Tools we build with
              </h2>
            </div>
          </div>
        </div>
        
        <div className="tech-stack-content-main w-full">
          <div className="tech-stack-content mx-auto overflow-hidden">
            <div className="flex flex-col gap-[40px] w-full">
              <MarqueeRow items={stack1} direction="left" duration={40} />
              <MarqueeRow items={stack2} direction="right" duration={45} />
              <MarqueeRow items={stack3} direction="left" duration={50} />
            </div>
            
            <div className="tech-stack-content-overlay"></div>
            
            <div className="tech-stack-cta">
              <div className="relative">
                <PrimaryLink href="#ready-to-start">Start a project</PrimaryLink>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="tech-stack-info-text mt-16">
            We pick tools your team can keep running after we hand over.
          </div>
        </div>
      </div>
    </section>
  );
};


