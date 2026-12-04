import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHeader, Accent, Panel, Heading } from "@vault42/ui";
import { siteContact } from "@/lib/site-nav";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "What personal data Vault 42 handles, why, and your rights under UK GDPR.",
};

const linkClass = "text-gold no-underline";

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <>
        Vault 42 is run by Hex Box Limited, {siteContact.address}. If you have any questions about this notice
        or your data, email{" "}
        <a href={siteContact.emailHref} className={linkClass}>
          {siteContact.email}
        </a>{" "}
        or call{" "}
        <a href={siteContact.phoneHref} className={linkClass}>
          {siteContact.phone}
        </a>
        .
      </>
    ),
  },
  {
    title: "This website",
    body: (
      <>
        This site has no forms, no accounts, no analytics and no tracking or advertising cookies. Like any
        website, our hosting provider automatically records basic technical information when you visit, such as
        your IP address, browser type and the pages requested. This is used only to keep the site running and
        secure, and is kept for a short time by the host. The &ldquo;Get directions&rdquo; link opens Google
        Maps, where Google&apos;s own privacy policy applies.
      </>
    ),
  },
  {
    title: "Bookings",
    body: (
      <>
        Bookings and payments are made through Wanna Book, our booking partner, and their privacy policy
        applies to the details you give them. Wanna Book passes us the booking details we need to run your
        session, such as your name, contact details, date and group size. We never see or store your payment
        details.
      </>
    ),
  },
  {
    title: "Calls and emails",
    body: (
      <>
        If you call or email us, we use your name, contact details and anything you tell us to reply and to
        arrange your visit. We don&apos;t sell your details or pass them to anyone else unless the law requires
        it, and we don&apos;t keep them longer than we need to.
      </>
    ),
  },
  {
    title: "Your rights",
    body: (
      <>
        Under UK GDPR you can ask to see, correct or delete the personal data we hold about you. Contact us
        using the details above. If you&apos;re unhappy with how we&apos;ve handled your data, you can complain
        to the Information Commissioner&apos;s Office at{" "}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className={linkClass}>
          ico.org.uk
        </a>
        .
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy Notice"
        heading={
          <>
            How we handle <Accent>your data</Accent>
          </>
        }
        description="The short version: this website doesn't collect anything from you. Here's what we do handle, and why."
      />

      <section className="mx-auto grid max-w-(--container-max) grid-cols-1 gap-5 px-3.5 py-16">
        {sections.map((section) => (
          <Panel key={section.title}>
            <Heading as="h2" size="card" className="mb-3">
              {section.title}
            </Heading>
            <p className="max-w-3xl text-base leading-[1.75] text-text/72">{section.body}</p>
          </Panel>
        ))}
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-text/40">Last updated December 2026</p>
      </section>
    </>
  );
}
