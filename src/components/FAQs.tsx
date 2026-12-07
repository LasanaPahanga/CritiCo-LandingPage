import { useState } from "preact/hooks";
import { Plus } from "lucide-react";
import { faqs } from "../content";

export const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="faqs-section pb-[9.375rem] bg-paper relative">
      <div className="container max-w-[1260px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(200px,0.65fr)_minmax(200px,1fr)] gap-16 items-start">

          <div className="flex flex-col gap-6 lg:sticky lg:top-32">
            <h2 className="heading-ink text-[2.75rem] md:text-[3.5rem] leading-[1.1] font-medium m-0 tracking-tight">
              Questions, answered
            </h2>
            <p className="text-[1.125rem] leading-[1.5] text-muted m-0 max-w-[360px]">
              What clients ask before we start: how projects run, how you pay and who owns the result.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const open = activeIndex === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-[12px] bg-white border shadow-[0_0_0_6px_#eef1f5] overflow-hidden transition-colors ${open ? "border-[#c7d7ec]" : "border-line hover:border-[#d3dbe7]"}`}
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={`faq-q-${idx}`}
                      aria-expanded={open}
                      aria-controls={`faq-a-${idx}`}
                      onClick={() => setActiveIndex(open ? null : idx)}
                      className="w-full text-left cursor-pointer flex items-center justify-between p-5 gap-5 group"
                    >
                      <span className={`text-[1.125rem] leading-[1.3] font-medium flex-1 transition-colors ${open ? "text-ink" : "text-ink-2 group-hover:text-ink"}`}>
                        {faq.q}
                      </span>
                      <span className={`w-8 h-8 flex-none rounded-full flex items-center justify-center transition-colors ${open ? "bg-accent text-white" : "bg-[#eef2f7] text-ink-2"}`} aria-hidden="true">
                        <Plus size={16} strokeWidth={1.75} className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
                      </span>
                    </button>
                  </h3>

                  {/* The answer stays in the HTML when closed, so search engines and in-page search find it */}
                  <div id={`faq-a-${idx}`} role="region" aria-labelledby={`faq-q-${idx}`} hidden={!open} className={open ? "fade-in" : ""}>
                    <p className="px-5 pb-5 text-[1rem] leading-[1.6] text-muted m-0">{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
