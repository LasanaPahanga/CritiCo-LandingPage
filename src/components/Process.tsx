import { Check, ChevronRight } from "lucide-react";
import { Button, Card, Container, SectionHeader } from "./ui";

type Step = {
  title: string;
  desc: string;
  listTitle: string;
  items: string[];
  style: "chain" | "checks" | "text";
};

const steps: Step[] = [
  {
    title: "Discovery and consultation",
    desc: "We start by understanding your goals, your challenges and where software or AI can make a measurable difference.",
    listTitle: "Identify automation opportunities",
    items: ["Discovery", "Planning", "Development", "Optimisation", "Review"],
    style: "chain",
  },
  {
    title: "Strategy and blueprint",
    desc: "We write a detailed roadmap covering the software architecture, the AI components and every integration point.",
    listTitle: "Build your strategy blueprint",
    items: ["Outline project scope and success metrics", "Map the AI workflow architecture", "Approve the final implementation plan"],
    style: "checks",
  },
  {
    title: "Development and implementation",
    desc: "Our engineers build and deploy your custom solution, engineered for scale and performance.",
    listTitle: "Design, build and test your solution",
    items: [
      "We build your custom AI agents, automation pipelines and chat systems, and integrate each one with your internal tools.",
    ],
    style: "text",
  },
  {
    title: "Optimisation and support",
    desc: "After launch we monitor performance, refine workflows and provide ongoing support.",
    listTitle: "What we keep improving",
    items: ["Task success rate", "Response accuracy", "Processing speed"],
    style: "checks",
  },
];

const StepDetail = ({ step }: { step: Step }) => {
  if (step.style === "chain") {
    return (
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-2">
        {step.items.map((item, i) => (
          <li key={item} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />}
            <span className="rounded-md bg-surface px-2 py-1 text-sm text-ink-2">{item}</span>
          </li>
        ))}
      </ol>
    );
  }
  if (step.style === "text") return <p className="text-sm leading-6 text-ink-2">{step.items[0]}</p>;
  return (
    <ul className="flex flex-col gap-2">
      {step.items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-sm text-ink-2">
          <Check size={16} strokeWidth={1.75} className="flex-none text-positive" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
};

export const Process = () => (
  <section id="process" className="py-24 md:py-32">
    <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex flex-col gap-8">
          <SectionHeader
            index="03"
            label="Process"
            title="From strategy to scalable solutions"
            intro="A framework that combines human judgement with automation, so every stage moves the project forward."
          />
          <div>
            <Button href="#ready-to-start" arrow>
              Start a project
            </Button>
          </div>
        </div>
      </div>

      <ol className="flex flex-col gap-4">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Card className="flex flex-col gap-6 p-6 md:p-8">
              <div className="flex flex-col gap-3">
                <p className="tabular font-mono text-xs text-accent">Step 0{i + 1}</p>
                <h3 className="text-xl font-medium tracking-[-0.01em] text-ink">{step.title}</h3>
                <p className="text-[15px] leading-6 text-ink-2">{step.desc}</p>
              </div>
              <div className="flex flex-col gap-3 rounded-xl bg-raised p-4">
                <p className="text-sm font-medium text-ink">{step.listTitle}</p>
                <StepDetail step={step} />
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);
