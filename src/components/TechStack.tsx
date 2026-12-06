import { CONTACT } from "../content";
import { Button, Container, SectionHeader } from "./ui";

type Tool = { name: string; icon: string };

const groups: { title: string; tools: Tool[] }[] = [
  {
    title: "AI and automation",
    tools: [
      { name: "OpenAI", icon: "/assets/stack/openai.svg" },
      { name: "Anthropic", icon: "/assets/stack/anthropic.svg" },
      { name: "LangChain", icon: "/assets/stack/langchain.svg" },
      { name: "TensorFlow", icon: "/assets/stack/tensorflow.svg" },
      { name: "PyTorch", icon: "/assets/stack/pytorch.svg" },
      { name: "Python", icon: "/assets/stack/python.svg" },
      { name: "n8n", icon: "/assets/stack/n8n.svg" },
      { name: "Zapier", icon: "/assets/stack/zapier.svg" },
      { name: "Make", icon: "/assets/stack/make.svg" },
      { name: "Docker", icon: "/assets/stack/docker.svg" },
    ],
  },
  {
    title: "Data and business apps",
    tools: [
      { name: "PostgreSQL", icon: "/assets/stack/postgresql.svg" },
      { name: "MongoDB", icon: "/assets/stack/mongodb.svg" },
      { name: "BigQuery", icon: "/assets/stack/googlebigquery.svg" },
      { name: "Airtable", icon: "/assets/stack/airtable.svg" },
      { name: "Google Sheets", icon: "/assets/stack/googlesheets.svg" },
      { name: "Notion", icon: "/assets/stack/notion.svg" },
      { name: "HubSpot", icon: "/assets/stack/hubspot.svg" },
      { name: "Salesforce", icon: "/assets/stack/salesforce.svg" },
      { name: "Stripe", icon: "/assets/stack/stripe.svg" },
      { name: "Shopify", icon: "/assets/stack/shopify.svg" },
      { name: "JavaScript", icon: "/assets/stack/javascript.svg" },
    ],
  },
  {
    title: "Cloud and delivery",
    tools: [
      { name: "AWS", icon: "/assets/stack/aws.svg" },
      { name: "Google Cloud", icon: "/assets/stack/googlecloud.svg" },
      { name: "Azure", icon: "/assets/stack/azure.svg" },
      { name: "Cloudflare", icon: "/assets/stack/cloudflare.svg" },
      { name: "Vercel", icon: "/assets/stack/vercel.svg" },
      { name: "GitHub", icon: "/assets/stack/github.svg" },
      { name: "Datadog", icon: "/assets/stack/datadog.svg" },
      { name: "Twilio", icon: "/assets/stack/twilio.svg" },
      { name: "Slack", icon: "/assets/stack/slack.svg" },
      { name: "Intercom", icon: "/assets/stack/intercom.svg" },
      { name: "Figma", icon: "/assets/stack/figma.svg" },
    ],
  },
];

export const TechStack = () => (
  <section id="tech" className="border-y border-line bg-surface py-24 md:py-32">
    <Container className="flex flex-col gap-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          index="04"
          label="Stack"
          title="Proven tools we build with"
          intro="We use this stack to engineer production systems, not experiments."
        />
        <Button href={`mailto:${CONTACT.email}?subject=New%20project%20inquiry`} variant="secondary" arrow className="self-start md:self-auto">
          Talk about your stack
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title} className="flex flex-col gap-4">
            <h3 className="font-mono text-xs text-ink-3">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.tools.map((t) => (
                <li
                  key={t.name}
                  className="flex h-9 items-center gap-2 rounded-lg border border-line bg-paper px-3 text-sm text-ink-2 transition-colors duration-150 ease-out hover:text-ink"
                >
                  <img
                    src={t.icon}
                    alt=""
                    width={16}
                    height={16}
                    loading="lazy"
                    className="h-4 w-4 object-contain opacity-70 grayscale"
                  />
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  </section>
);
