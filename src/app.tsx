import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Expertise } from "./components/Expertise";
import { WhyChoose } from "./components/WhyChoose";
import { Process } from "./components/Process";
import { TechStack } from "./components/TechStack";
import { CaseStudies } from "./components/CaseStudies";
import { FAQs } from "./components/FAQs";
import { CTAReady } from "./components/CTAReady";
import { Footer } from "./components/Footer";
import { PrivacyPolicy } from "./components/PrivacyPolicy";

// Two pages, each prerendered to its own HTML file. Links between them are
// plain <a> tags, so there is no client-side router to keep in sync.
export function App({ path }: { path: string }) {
  const isPrivacy = path.replace(/\/$/, "") === "/privacy-policy";
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <Navbar onHome={!isPrivacy} />
      <main id="main">
        {isPrivacy ? (
          <PrivacyPolicy />
        ) : (
          <>
            <Hero />
            <Expertise />
            <WhyChoose />
            <Process />
            <TechStack />
            <CaseStudies />
            <FAQs />
            <CTAReady />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
