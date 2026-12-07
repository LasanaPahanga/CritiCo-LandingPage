import { PrimaryLink, SectionLabel } from "./ui";

export const Hero = () => (
  <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-10 pb-36 md:pt-20 md:pb-28 overflow-hidden bg-paper">
    {/* A faint engineering grid, fading out toward the edges */}
    <div
      className="absolute inset-0 z-0 [background-image:linear-gradient(#e6eaf0_1px,transparent_1px),linear-gradient(90deg,#e6eaf0_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_30%,transparent_80%)] opacity-60"
      aria-hidden="true"
    />

    <div className="relative z-10 container max-w-[1260px] mx-auto px-6 flex flex-col items-center text-center">
      <img
        src="/assets/critico-logo.svg"
        alt="CritiCo"
        width="180"
        height="51"
        fetchpriority="high"
        className="rise-in w-[150px] md:w-[180px] h-auto mb-10 md:mb-16 md:-mt-[5vh]"
      />

      <SectionLabel className="rise-in mb-6 md:mb-8 [animation-delay:60ms]">Software development company in Sri Lanka</SectionLabel>

      <h1 className="rise-in [animation-delay:120ms] text-[34px] md:text-[60px] font-medium leading-[1.12] tracking-[-0.02em] text-ink max-w-[880px] mb-6 md:mb-8 [text-wrap:balance]">
        Custom software and <span className="text-accent">AI automation</span> for growing businesses
      </h1>

      <p className="rise-in [animation-delay:180ms] text-muted text-[17px] md:text-xl leading-[1.5] max-w-[640px] mb-8 md:mb-12">
        We build web apps, websites, AI chatbots and workflow automation for businesses in Sri Lanka, the UK and Australia. A written scope, payments tied to milestones, and the code in your name.
      </p>

      <div className="rise-in [animation-delay:240ms] flex flex-col sm:flex-row items-center gap-4">
        <PrimaryLink href="#ready-to-start">Start a project</PrimaryLink>
        <a href="#case" className="btn-link">See our work</a>
      </div>
    </div>
  </section>
);
