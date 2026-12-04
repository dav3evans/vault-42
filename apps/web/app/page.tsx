import Image from "next/image";
import {
  Hero,
  Marquee,
  TileGrid,
  TileGridPanel,
  StoryTeaser,
  CtaCard,
  PriceCard,
  Panel,
  ActionRow,
  ContactItem,
  FaqAccordion,
  Heading,
  Accent,
  heroBackground,
} from "@vault42/ui";
import { bookingHref, siteContact, openingHours } from "@/lib/site-nav";

const faqs = [
  {
    question: "Do I need any experience?",
    answer: "None at all. Your Vault Custodian runs a safety briefing and shows you the technique before you throw.",
  },
  {
    question: "Is there a minimum age?",
    answer: "Yes. Axe throwing is for over 14s only.",
  },
  {
    question: "What should I wear?",
    answer: "Closed-toe shoes are a must on the lanes, so no sandals, sliders or flip-flops. Wear something comfortable you can move in.",
  },
  {
    question: "How many people can throw on one lane?",
    answer: "Between two and six. Bigger groups can take more than one lane. Get in touch and we'll sort it.",
  },
  {
    question: "Do you serve food and drink?",
    answer: "We keep drinks and snacks on hand. There's no hot food on site, so eat before you come or plan a meal out after.",
  },
  {
    question: "Can I have a drink before I throw?",
    answer: "Please don't. Anyone who appears to be under the influence of alcohol or drugs won't be allowed on the lanes, and the booking can't be refunded.",
  },
  {
    question: "Is there parking?",
    answer: "Yes, there's free parking right outside the venue at Closers Business Centre.",
  },
  {
    question: "What if I need to change or cancel?",
    answer: `Bookings are made through Wanna Book, our booking partner, and the cancellation terms are shown when you book. If your plans change, call us on ${siteContact.phone}.`,
  },
];

export default function Home() {
  return (
    <>
      <div
        className="flex min-h-[calc(100svh-var(--header-height))] flex-col bg-bg"
        style={heroBackground("url('/brand/hero-wasteland.webp')")}
      >
        <Hero
          height="fill"
          headingLead="WELCOME TO"
          headingAccent={"VAULT\u00A042"}
          headingOutline="NUNEATON"
          lead="Digital axe throwing lanes with moving targets, live scoring and 16 game modes."
          sub="A Vault Custodian gets you started, the screen keeps score, and you settle the argument. Great for friends, families, birthdays and team days."
          actions={[]}
          card={{
            statusLabel: "System Status",
            statusNote: "Phase One Complete",
            statusTone: "active",
            logo: (
              <div className="relative mx-auto aspect-4/3 w-full max-w-[220px] lg:max-w-[min(220px,21svh)]">
                <Image
                  src="/brand/logo.webp"
                  alt="Vault 42 logo with reclaimed vines"
                  fill
                  sizes="220px"
                  className="object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.42)]"
                />
              </div>
            ),
            actions: [
              { label: "Book Axe Throwing", href: bookingHref },
              { label: "Pricing", href: "#axe-throwing", variant: "secondary" },
              { label: "Get in Touch", href: "#book", variant: "secondary" },
            ],
          }}
        />

        <div className="mx-auto -mt-7 w-full max-w-(--container-max) px-3.5">
          <TileGrid
            variant="quick"
            columns={3}
            items={[
              {
                title: "Book Online",
                description: "Pick a time and your group size on Wanna Book. It takes a couple of minutes.",
                action: { label: "Book now", href: bookingHref },
              },
              {
                title: "Call Us",
                description: "For bigger groups, birthdays or any questions, give us a call.",
                action: { label: "Call us", href: siteContact.phoneHref },
              },
              {
                title: "Find Us",
                description: siteContact.address,
                action: { label: "Get directions", href: siteContact.directionsHref, external: true },
              },
            ]}
          />
        </div>

        <Marquee
          className="mt-9 lg:[@media(max-height:820px)]:mt-6"
          items={["DIGITAL AXE THROWING", "LIVE SCORING", "16 GAME MODES", "BIRTHDAYS", "TEAM DAYS"]}
        />
      </div>

      <StoryTeaser
        eyebrow="How it works"
        heading={
          <>
            Augmented <Accent>Targeting System</Accent>
          </>
        }
        description="Our lanes run on a digital Champ Throw system. The target is on screen, sensors track every throw, and the score lands the moment your axe does. It's quick to pick up and properly competitive, whether it's your first throw or your fiftieth."
        steps={[
          { number: "01", text: "Book your lane online. Groups of two to six per lane." },
          { number: "02", text: "Arrive 10 minutes early in closed-toe shoes. Your Vault Custodian runs a safety briefing and shows you the technique." },
          { number: "03", text: "Pick from 16 game modes, from precision challenges to head-to-head knockouts, and let the scoreboard decide." },
        ]}
        media={
          <Image
            src="/brand/axe-lane.webp"
            alt="One of Vault 42's caged axe throwing lanes, with a digital target projected on the end wall"
            fill
            sizes="(min-width: 1024px) 430px, 100vw"
            className="object-cover"
          />
        }
      />

      <section className="mx-auto max-w-(--container-max) px-3.5 py-[86px]" id="axe-throwing">
        <Heading as="h2" size="section" className="mb-8">
          The bigger the group, <Accent>the more you save</Accent>
        </Heading>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
          <CtaCard
            tag="Lanes Open"
            title="Moving targets, live scoring, 16 game modes"
            description="Vault 42's digital Champ Throw system keeps every round different, and a Vault Custodian is on hand from first throw to last."
            bullets={[
              "Your own lane, axes and a full safety briefing included.",
              "Perfect for all skill levels, from first-timers to seasoned throwers.",
              "Bigger group? We'll spread you across lanes so nobody's left waiting.",
            ]}
            actions={[
              { label: "Book Axe Throwing", href: bookingHref },
              { label: `Call ${siteContact.phone}`, href: siteContact.phoneHref, variant: "secondary" },
            ]}
          />
          <PriceCard
            title="Pricing"
            description="Digital Champ Throw pricing by group size."
            rows={[
              { label: "2 Players", value: "£24 pp" },
              { label: "3 Players", value: "£23 pp" },
              { label: "4 Players", value: "£22 pp" },
              { label: "5 Players", value: "£21 pp" },
              { label: "6 Players", value: "£20 pp" },
            ]}
            note="No hidden fees — the price per player drops automatically as your group grows."
          />
        </div>
      </section>

      <section className="mx-auto max-w-(--container-max) scroll-mt-[calc(var(--header-height)+2.5rem)] px-3.5 pb-[86px]" id="groups">
        <Heading as="h2" size="section" className="mb-8">
          Built for <Accent>birthdays, groups and team days</Accent>
        </Heading>
        <TileGridPanel
          title="Perfect for"
          variant="muted"
          columns={4}
          items={[
            { title: "Birthdays", description: "Something better than another meal out. Tell us the date and how many are coming." },
            { title: "Team Days", description: "Competitive, quick to pick up and a proper break from routine. Call us to set it up." },
            { title: "Big Groups", description: "More than six of you? We'll put you across multiple lanes. Call or email with your numbers." },
            { title: "Drinks & Snacks", description: "Drinks and snacks are on hand between rounds. We don't serve meals, so plan food around your visit." },
          ]}
        />
      </section>

      <section className="border-y border-gold/8 bg-bg-2/40 py-[86px]" id="faqs">
        <div className="mx-auto grid max-w-(--container-max) grid-cols-1 gap-8 px-3.5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Heading as="h2" size="section">
              Good <Accent>to know</Accent>
            </Heading>
            <p className="mt-4 max-w-[420px] text-[1.03rem] leading-[1.82] text-text/74">
              Can&apos;t find the answer you&apos;re looking for?{" "}
              <a href="#book" className="text-gold no-underline">
                Get in touch
              </a>{" "}
              and we&apos;ll be happy to help.
            </p>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="mx-auto max-w-(--container-max) px-3.5 py-[86px]" id="book">
        <Heading as="h2" size="section" className="mb-8">
          Ready to <Accent>enter the vault?</Accent>
        </Heading>
        <div className="grid grid-cols-1 gap-5.5 lg:grid-cols-2">
          <Panel className="h-full" innerClassName="flex h-full flex-col">
            <Heading as="h3" size="card" className="mb-5 text-[#f4e8af]">
              Location
            </Heading>
            <div className="grid flex-1 auto-rows-fr gap-3.5">
              <ContactItem label="Address" className="flex flex-col justify-center">
                <address className="not-italic">{siteContact.address}</address>
                <a
                  href={siteContact.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold no-underline"
                >
                  Get directions →
                </a>
              </ContactItem>
              <ContactItem label="Opening Hours" className="flex flex-col justify-center">
                <div className="grid gap-3 sm:gap-2">
                  {openingHours.map((row) => (
                    <div key={row.days} className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                      <span className="text-text/72">{row.days}</span>
                      <span className="whitespace-nowrap">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </ContactItem>
            </div>
          </Panel>
          <Panel className="h-full" innerClassName="flex h-full flex-col">
            <Heading as="h3" size="card" className="mb-5 text-[#f4e8af]">
              Questions? Get in touch
            </Heading>
            <div className="grid flex-1 auto-rows-fr gap-3.5">
              <ActionRow title="Call now" description="Bigger groups, birthdays or any questions" actionLabel="Call Us" href={siteContact.phoneHref} variant="secondary" />
              <ActionRow title="Email us" description="Send your date and numbers and we'll get back to you" actionLabel="Email" href={siteContact.emailHref} variant="secondary" />
            </div>
          </Panel>
        </div>
      </section>
    </>
  );
}
