import type { ComponentChildren } from "preact";
import { CONTACT } from "../content";
import { Container, SectionLabel } from "./ui";

const UPDATED = "6 December 2026";

const sections: { id: string; title: string; body: ComponentChildren }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          CritiCo ("we", "us") is a software engineering studio based in {CONTACT.address}. This policy explains what
          personal information we collect through www.critico.live, why we collect it and what choices you have.
        </p>
        <p>
          For any privacy question or request, email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect information you give us, plus basic technical data needed to run and improve the site.</p>
        <ul>
          <li>
            <strong>Contact form.</strong> Your name, email address and the message you write about your project.
          </li>
          <li>
            <strong>Newsletter.</strong> Your email address, if you subscribe.
          </li>
          <li>
            <strong>Emails you send us.</strong> Your email address and anything you include in the message.
          </li>
          <li>
            <strong>Analytics.</strong> Pages viewed, referring site, approximate location, device and browser type,
            collected through Google Analytics using cookies.
          </li>
          <li>
            <strong>Server logs.</strong> Our hosting provider records IP addresses and request details to deliver the
            site and protect it from abuse.
          </li>
        </ul>
        <p>We don't ask for, and you shouldn't send us, sensitive information such as health or financial details.</p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <ul>
        <li>To reply to your enquiry, send a confirmation that we received it and discuss your project.</li>
        <li>To send our newsletter, if you subscribed. Every email lets you unsubscribe.</li>
        <li>To understand how the site is used so we can improve it.</li>
        <li>To keep the site secure and meet our legal obligations.</li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Legal basis",
    body: (
      <p>
        Where data protection laws such as the GDPR, the UK GDPR or Sri Lanka's Personal Data Protection Act apply, we
        rely on your consent for the newsletter and analytics cookies, on steps you ask us to take before entering a
        contract when you contact us about a project, and on our legitimate interest in running and securing the site.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We don't sell your personal information or share it for advertising. We use a small number of service
          providers who process it on our behalf:
        </p>
        <ul>
          <li>
            <strong>Vercel</strong> hosts the website and runs the contact and newsletter forms.
          </li>
          <li>
            <strong>Resend</strong> delivers the emails sent from those forms.
          </li>
          <li>
            <strong>Cloudflare</strong> provides our DNS and routes email sent to our domain.
          </li>
          <li>
            <strong>Google</strong> provides analytics (Google Analytics) and the fonts used on the site (Google Fonts).
          </li>
        </ul>
        <p>
          Some images and logos on the site are loaded from public content networks, which receive your IP address
          when your browser requests them. We may also disclose information if the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <p>
        Our providers may process data outside your country, including in the United States and the European Union.
        Where required, these transfers are covered by appropriate safeguards such as standard contractual clauses.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        The site uses Google Analytics cookies (such as <code>_ga</code>) to measure visits. They don't identify you by
        name. You can block or delete cookies in your browser settings, or use Google's opt-out browser add-on, and the
        site will still work.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiries and related emails for as long as we need them to discuss or deliver a project, and to meet
        legal and accounting requirements. Newsletter addresses are kept until you unsubscribe. Analytics data is kept
        according to our Google Analytics retention setting.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live, you can ask to access, correct or delete your personal information, object to or
          restrict how we use it, receive a copy of it, or withdraw your consent at any time.
        </p>
        <p>
          Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> and we'll respond within 30 days. You also have
          the right to complain to your local data protection authority.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The site is served over HTTPS, and we limit access to personal information to the people who need it. No
        method of transmission or storage is completely secure, but we work to protect your information.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The date at the top shows when it last changed. If we make
        significant changes, we'll make that clear on this page.
      </p>
    ),
  },
];

export const PrivacyPolicy = () => (
  <article className="py-16 md:py-24">
    <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
      <aside className="hidden lg:block">
        <nav aria-label="On this page" className="sticky top-28 flex flex-col gap-1">
          <p className="mb-2 px-2 font-mono text-xs text-ink-3">On this page</p>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-md px-2 py-1.5 text-sm text-ink-2 transition-colors duration-150 ease-out hover:bg-raised hover:text-ink"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </aside>

      <div className="flex max-w-[680px] flex-col gap-12">
        <header className="flex flex-col gap-4 border-b border-line pb-10">
          <SectionLabel index="§">Legal</SectionLabel>
          <h1 className="text-[40px] font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[48px]">
            Privacy policy
          </h1>
          <p className="text-sm text-ink-3">Last updated {UPDATED}</p>
        </header>

        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="flex flex-col gap-4 text-[16px] leading-7 text-ink-2 [&_a]:text-accent [&_a]:underline [&_a]:decoration-accent/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-accent [&_code]:rounded [&_code]:bg-raised [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[14px] [&_strong]:font-medium [&_strong]:text-ink [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 marker:[&_li]:text-ink-3"
          >
            <h2 className="text-xl font-medium tracking-[-0.01em] text-ink">{s.title}</h2>
            {s.body}
          </section>
        ))}
      </div>
    </Container>
  </article>
);
