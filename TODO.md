# Vault 42 — open items

Living list of what's still outstanding. Update this alongside the code — when something below gets
resolved, move it to "Resolved" with a one-line note on how.

The site is now a single page (`apps/web/app/page.tsx`), built on the original homepage layout and
focused on axe throwing only. Every old route redirects into the matching section of that page (see `apps/web/next.config.ts`).

## Needs an answer from the business

- [ ] **Lane photos** — the "How it works" image is still the vine-lights brand shot. Swap in a
      real photo of the lanes in `apps/web/app/page.tsx` when one's available.
- [ ] **Axe Throwing minimum age** — still no number. The FAQ asks people to call before booking for
      younger throwers.
- [ ] **Cancellation terms** — the FAQ says Wanna Book shows the cancellation terms at checkout.
      Confirm that's true of the live Wanna Book listing.
- [ ] **Instagram** — placeholder only (dimmed icon, not a live link) in the footer. Add the real
      `href` in `apps/web/lib/site-nav.ts` (`socialLinks`) once there's an account.

## Needs a decision

- [ ] **Terms & Privacy pages** — removed with everything else. The site currently collects no data
      (no forms, no analytics; booking happens on Wanna Book), but a privacy policy is needed again
      the moment a form, analytics or embedded map is added. The old pages are in git history.

---

## Resolved

- [x] Booking & payment — everything routes through Wanna Book (`https://wannabook.online/booking/vault42`)
      via the shared `bookingHref` constant.
- [x] Cut down to one page: removed Parties (and its four sub-pages), Events, Food & Drink, Laser Tag,
      Escape Rooms, Attractions, Membership, Story, News, Careers, Contact, Policies, Safety, Terms,
      Privacy and Pricing. No "coming soon" content, no lore, no food or party-room promises (there's
      no kitchen; the page only says drinks and snacks are on hand).
- [x] Digital waiver provider and Special Events pricing — no longer referenced anywhere on the site.
