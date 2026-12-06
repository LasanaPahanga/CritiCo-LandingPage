import { ArrowUp, Compass, Paperclip, Plug, Rocket, Users } from "lucide-react";
import { Card, Container, SectionHeader } from "./ui";

const features = [
  {
    icon: Compass,
    title: "Custom strategies",
    desc: "Plans built around your goals, not one-size-fits-all templates.",
  },
  {
    icon: Plug,
    title: "Fits your stack",
    desc: "We connect AI to the tools, data and workflows you already use, so your team adopts it quickly.",
  },
  {
    icon: Users,
    title: "Human and AI together",
    desc: "Automation where it helps, with real people overseeing the decisions that matter.",
  },
  {
    icon: Rocket,
    title: "End-to-end delivery",
    desc: "From idea to deployment, we handle strategy, development and optimisation.",
  },
];

// Logos of tools the prompt plugs into (self-hosted Simple Icons).
const stackLogos = [
  { name: "OpenAI", slug: "openai" },
  { name: "Gmail", slug: "gmail" },
  { name: "Notion", slug: "notion" },
  { name: "HubSpot", slug: "hubspot" },
];

/** A project brief typed into a prompt box, and the tools it connects to. */
const BriefMock = () => (
  <div className="mx-auto flex w-full max-w-[720px] flex-col gap-3" aria-hidden="true">
    <Card className="flex flex-col gap-6 p-5 shadow-float">
      <p className="text-[17px] leading-7 text-ink">
        How can we build a scalable platform that handles our own business logic and automates follow-ups?
      </p>
      <div className="flex items-center justify-between">
        <span className="inline-flex h-8 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink-2">
          <Paperclip size={16} strokeWidth={1.5} />
          Attach
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-white">
          <ArrowUp size={16} strokeWidth={1.75} />
        </span>
      </div>
    </Card>
    <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-raised px-5 py-3">
      <span className="text-sm text-ink-2">We plug into your stack</span>
      <span className="flex items-center gap-4">
        {stackLogos.map((l) => (
          <img
            key={l.slug}
            src={`/assets/stack/${l.slug}.svg`}
            alt={l.name}
            width={18}
            height={18}
            loading="lazy"
            className="h-[18px] w-[18px] opacity-60"
          />
        ))}
      </span>
    </div>
  </div>
);

export const WhyChoose = () => (
  <section id="why-choose" className="border-y border-line bg-surface py-24 md:py-32">
    <Container className="flex flex-col gap-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
        <SectionHeader
          index="02"
          label="Why CritiCo"
          title="High-performance software and intelligent systems"
          intro="We're a team of software architects, engineers and AI strategists building the digital infrastructure that moves modern companies forward."
        />
        <BriefMock />
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex flex-col gap-3">
            <Icon size={20} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
            <h3 className="text-[17px] font-medium text-ink">{title}</h3>
            <p className="text-[15px] leading-6 text-ink-2">{desc}</p>
          </div>
        ))}
      </div>
    </Container>
  </section>
);
