import { useState } from "preact/hooks";
import { ArrowRight } from "lucide-react";
import { CONTACT } from "../content";
import { Logo } from "./Logo";
import { Container } from "./ui";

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
      const data = (await res.json()) as { success?: boolean; error?: string };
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
      <p className="flex h-11 items-center gap-2 text-sm text-ink-2" role="status">
        <span className="h-2 w-2 rounded-full bg-positive" aria-hidden="true" />
        You're on the list. Talk soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex max-w-[400px] gap-2">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          onInput={(e) => setEmail((e.target as HTMLInputElement).value)}
          required
          disabled={state === "loading"}
          placeholder="Email address"
          className="h-11 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-4 text-[15px] text-ink placeholder:text-ink-3 transition-colors duration-150 ease-out focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          aria-label="Subscribe"
          className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-ink text-white transition-colors duration-150 ease-out hover:bg-[#1f2937] disabled:opacity-60"
        >
          <ArrowRight size={18} strokeWidth={1.75} />
        </button>
      </div>
      {state === "error" && (
        <p className="text-sm text-negative" role="alert">
          {errorMsg}
        </p>
      )}
    </form>
  );
};

const FooterColumn = ({ title, children }: { title: string; children: preact.ComponentChildren }) => (
  <div className="flex flex-col gap-3">
    <h2 className="font-mono text-xs text-ink-3">{title}</h2>
    <div className="flex flex-col gap-2 text-[15px] text-ink-2">{children}</div>
  </div>
);

const link = "w-fit transition-colors duration-150 ease-out hover:text-ink";

export const Footer = () => (
  <footer className="border-t border-line bg-paper">
    <Container className="grid grid-cols-1 gap-12 py-16 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,0.6fr))] md:gap-8">
      <div className="flex flex-col gap-6">
        <Logo className="h-7 w-auto self-start text-ink" />
        <div className="flex flex-col gap-3">
          <p className="text-[15px] font-medium text-ink">Stay ahead of the curve</p>
          <NewsletterForm />
          <p className="text-xs text-ink-3">
            By subscribing you agree to our{" "}
            <a href="/privacy-policy" className="underline underline-offset-2 hover:text-ink">
              privacy policy
            </a>
          </p>
        </div>
      </div>

      <FooterColumn title="Contact">
        <a href={`mailto:${CONTACT.email}`} className={link}>
          {CONTACT.email}
        </a>
        <a href={CONTACT.phoneHref} className={`tabular ${link}`}>
          {CONTACT.phone}
        </a>
      </FooterColumn>

      <FooterColumn title="Address">
        <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className={link}>
          {CONTACT.address}
        </a>
      </FooterColumn>

      <FooterColumn title="Follow">
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
          LinkedIn
        </a>
      </FooterColumn>
    </Container>

    <div className="border-t border-line">
      <Container className="flex flex-col gap-2 py-6 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="tabular">© {new Date().getFullYear()} CritiCo</p>
        <a href="/privacy-policy" className={link}>
          Privacy policy
        </a>
      </Container>
    </div>
  </footer>
);
