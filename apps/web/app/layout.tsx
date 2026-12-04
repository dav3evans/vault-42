import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bebas_Neue, Barlow, Barlow_Condensed, Share_Tech_Mono } from "next/font/google";
import { Header, Footer, StickyMobileBar, Overgrowth } from "@vault42/ui";
import { primaryNav, footerColumns, bookingHref, socialLinks, siteContact } from "@/lib/site-nav";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const barlow = Barlow({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
});

const shareTechMono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-share-tech-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Vault 42 | Axe Throwing in Nuneaton",
    template: "%s | Vault 42",
  },
  description:
    "Digital axe throwing in Nuneaton. Moving targets, live scoring and 16 game modes, from £20 per player. Book a lane online at Vault 42.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${barlow.variable} ${barlowCondensed.variable} ${shareTechMono.variable}`}
    >
      <body className="bg-bg font-sans text-text">
        <Header
          brandTitle="VAULT 42"
          brandSubtitle="A Division of Hex Corp"
          links={primaryNav}
          bookHref={bookingHref}
          logo={<Image src="/brand/logo.webp" alt="Vault 42 logo" fill sizes="56px" className="object-contain" priority />}
        />
        {children}
        <div className="pointer-events-none fixed inset-x-0 top-(--header-height) bottom-0 z-[15]">
          <Overgrowth />
        </div>
        <Footer
          eyebrow="Vault 42"
          blurb={`Digital axe throwing in Nuneaton. ${siteContact.address}.`}
          columns={footerColumns}
          social={socialLinks}
          copyright={
            <div className="flex flex-wrap justify-between gap-x-6 gap-y-2">
              <span>Vault 42® is a registered trade mark of Hex Box Limited</span>
              <Link href="/privacy" className="text-text/36 no-underline hover:text-gold">
                Privacy Notice
              </Link>
            </div>
          }
        />
        <StickyMobileBar primary={{ label: "Book Now", href: bookingHref }} secondary={{ label: "Call Us", href: siteContact.phoneHref }} />
      </body>
    </html>
  );
}
