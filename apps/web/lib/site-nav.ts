export const primaryNav = [
  { label: "Axe Throwing", href: "/#axe-throwing" },
  { label: "Groups", href: "/#groups" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: "/#book" },
];

/** All bookings and payment go through Wanna Book — nothing is processed on vault42.uk itself. */
export const bookingHref = "https://wannabook.online/booking/vault42";

const addressLines = ["Unit 1 - 2, Closers Business Centre", "Avenue Road", "Nuneaton", "CV11 4ND"];

export const siteContact = {
  phone: "02476 954242",
  phoneHref: "tel:02476954242",
  email: "hello@vault42.uk",
  emailHref: "mailto:hello@vault42.uk",
  address: addressLines.join(", "),
  addressLines,
  directionsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLines.join(", "))}`,
};

export const openingHours = [
  { days: "Monday – Friday", hours: "4:00pm – 9:00pm" },
  { days: "Saturday – Sunday", hours: "10:00am – 9:00pm" },
];

export const footerColumns = [
  {
    title: "On this page",
    links: primaryNav,
  },
  {
    title: "Get in touch",
    links: [
      { label: siteContact.phone, href: siteContact.phoneHref },
      { label: siteContact.email, href: siteContact.emailHref },
      { label: "Book online", href: bookingHref },
    ],
  },
];

/**
 * Footer social row. Instagram has no `href` yet — it's a placeholder (dimmed, unclickable)
 * until there's a real account to link to.
 */
export const socialLinks = [
  { label: "Facebook", platform: "facebook" as const, href: "https://www.facebook.com/Vault42" },
  { label: "Instagram", platform: "instagram" as const },
];
