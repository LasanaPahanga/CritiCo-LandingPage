import { useState } from "preact/hooks";
import { Plus } from "lucide-react";
import { CONTACT, faqs } from "../content";
import { Container, SectionHeader } from "./ui";

export const FAQs = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-line py-24 md:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            index="06"
            label="FAQ"
            title="Your questions, answered"
            intro="Answers to the questions we hear most about our projects, pricing and process."
          />
          <p className="text-sm text-ink-2">
            Something else?{" "}
            <a href={`mailto:${CONTACT.email}`} className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
              {CONTACT.email}
            </a>
          </p>
        </div>

        <ul className="flex flex-col border-t border-line">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <li key={faq.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-medium text-ink transition-colors duration-150 ease-out hover:text-accent"
                  >
                    {faq.q}
                    <Plus
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={`flex-none text-ink-3 transition-transform duration-200 ease-out ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                {/* Kept in the DOM (hidden) so the answers are always in the HTML. */}
                <div id={`faq-${i}`} hidden={!isOpen} className="animate-fade pb-6 pr-10">
                  <p className="text-[15px] leading-7 text-ink-2">{faq.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
};
