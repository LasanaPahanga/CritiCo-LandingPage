import { useState } from "preact/hooks";
import { ArrowRight } from "lucide-react";

type SubscribeState = "idle" | "loading" | "success" | "error";

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubscribeState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json() as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setState("error");
      } else {
        setState("success");
        setEmail("");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className="flex items-center gap-3 py-4 px-6 rounded-xl bg-white border border-line max-w-sm">
        <div className="w-2 h-2 rounded-full bg-ok shrink-0" />
        <span className="text-sm text-ink-2">You're on the list</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor="newsletter-email" className="block text-[12px] font-medium text-ink-2">Email address</label>
      <div className="form-subscribe-wrap relative max-w-sm">
        <div className="relative flex items-center">
          <input
            id="newsletter-email"
            name="email"
            autoComplete="email"
            type="email"
            value={email}
            onInput={(e) => setEmail((e.target as HTMLInputElement).value)}
            required
            disabled={state === "loading"}
            placeholder="you@company.com"
            className="w-full bg-white border border-line rounded-xl py-[1.05rem] pl-6 pr-16 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10 transition disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={state === "loading"}
            aria-label="Subscribe"
            className="absolute right-1.5 top-1.5 bottom-1.5 w-12 bg-accent hover:bg-[#1a5fae] active:scale-95 rounded-lg flex items-center justify-center transition-[transform,background-color] group disabled:opacity-60 text-white"
          >
            {state === "loading" ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            )}
          </button>
        </div>
      </div>
      <p role="status" className={state === "error" ? "text-[12px] text-signal pl-1" : "sr-only"}>
        {state === "loading" ? "Subscribing…" : state === "error" ? errorMsg : ""}
      </p>
    </form>
  );
};

export const Footer = () => {
  return (
    <footer className="footer bg-white relative border-t border-line pt-20">
      <div className="max-width footer-spacing relative px-6 md:px-0 mx-auto max-w-[1260px]">
        {/* Main Footer Info */}
        <div className="footer-info">
          <div className="container mx-auto">
            <div className="footer-info-wrap">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 pb-20">

                {/* Brand & Newsletter Column */}
                <div className="footer-about-info flex flex-col gap-10">
                  <img src="/assets/critico-mark.svg" width="42" height="51" className="w-[42px] h-auto" alt="CritiCo" />
                  <div className="subscribe-wrap flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <h2 className="subscribe-title text-2xl font-medium text-ink tracking-tight">Notes from the studio</h2>
                      <p className="text-[14px] text-muted max-w-sm">Occasional emails on automation and software for small businesses. Unsubscribe any time.</p>
                    </div>
                    <NewsletterForm />
                    <div className="subscribe-text text-[12px] text-muted font-medium">
                      By submitting, you agree to <a href="/privacy-policy" className="text-ink-2 hover:text-accent underline underline-offset-4 decoration-line-strong">our privacy policy</a>.
                    </div>
                  </div>
                </div>

                {/* Contact Info Column */}
                <div className="footer-contact-info flex flex-col gap-10">
                  <div className="contact-info-inner flex flex-col gap-4">
                    <div className="footer-title text-[14px] font-medium text-muted">Contact</div>
                    <div className="contact-links-wrap flex flex-col gap-1">
                      <a href="tel:+94740224877" className="contact-link inline-flex items-center min-h-[44px] text-xl text-ink-2 hover:text-accent transition-colors">+94 74 022 4877</a>
                      <a href="mailto:hello@critico.live" className="contact-link inline-flex items-center min-h-[44px] text-xl text-ink-2 hover:text-accent transition-colors">hello@critico.live</a>
                    </div>
                  </div>
                  <div className="contact-info-inner flex flex-col gap-4">
                    <div className="footer-title text-[14px] font-medium text-muted">Address</div>
                    <a href="https://www.google.com/maps/search/?api=1&query=Moratuwa%2C%20Sri%20Lanka" target="_blank" rel="noopener noreferrer" className="footer-contact-address inline-flex items-center min-h-[44px] text-xl text-ink-2 hover:text-accent transition-colors leading-tight">
                      Moratuwa, Sri Lanka
                    </a>
                  </div>
                  <div className="contact-info-inner flex flex-col gap-4">
                    <div className="footer-title text-[14px] font-medium text-muted">Follow us</div>
                    <a href="https://www.linkedin.com/company/criti-co" target="_blank" rel="noopener noreferrer" className="contact-link inline-flex items-center min-h-[44px] text-xl text-ink-2 hover:text-accent transition-colors">LinkedIn</a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="max-w-[1260px] mx-auto px-6 flex flex-col sm:flex-row gap-3 justify-between text-[12px] text-muted border-t border-line pt-6">
        <span>© {new Date().getFullYear()} CritiCo. Moratuwa, Sri Lanka.</span>
        <span>Product names and logos are trademarks of their owners. <a href="/privacy-policy" className="text-ink-2 hover:text-accent underline underline-offset-4 decoration-line-strong">Privacy policy</a></span>
      </div>
      <div className="w-full pt-6 pb-28" aria-hidden="true">
        <svg
          viewBox="0 0 1209 257"
          className="w-full h-auto select-none pointer-events-none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
            fontSize="180"
            fill="#0d1424" fillOpacity="0.05"
          >
            Critico
          </text>
        </svg>
      </div>
    </footer>
  );
};
