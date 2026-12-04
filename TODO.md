# Vault 42 — open items

Living list of what's still outstanding. Update this alongside the code — when something below gets
resolved, move it to "Resolved" with a one-line note on how.

The site is now a single page (`apps/web/app/page.tsx`), built on the original homepage layout and
focused on axe throwing only. Every old route redirects into the matching section of that page (see `apps/web/next.config.ts`).

## Needs an answer from the business

- [ ] **Lane photos** — the "How it works" image is still the vine-lights brand shot. Swap in a
      real photo of the lanes in `apps/web/app/page.tsx` when one's available.
- [ ] **Instagram** — placeholder only (dimmed icon, not a live link) in the footer. Add the real
      `href` in `apps/web/lib/site-nav.ts` (`socialLinks`) once there's an account.

## Keep in mind

- **Privacy notice** (`apps/web/app/privacy/page.tsx`) says the site has no forms, analytics,
  tracking cookies or embedded maps. Adding any of those means updating the notice, and analytics or a
  map embed also needs a cookie consent banner.

---

## Resolved

- [x] Booking & payment — everything routes through Wanna Book (`https://wannabook.online/booking/vault42`)
      via the shared `bookingHref` constant.
- [x] Cut down to one page: removed Parties (and its four sub-pages), Events, Food & Drink, Laser Tag,
      Escape Rooms, Attractions, Membership, Story, News, Careers, Contact, Policies, Safety, Terms,
      Privacy and Pricing. No "coming soon" content, no lore, no food or party-room promises (there's
      no kitchen; the page only says drinks and snacks are on hand).
- [x] Digital waiver provider and Special Events pricing — no longer referenced anywhere on the site.
- [x] Axe Throwing minimum age — over 14s only, stated in the FAQ.
- [x] Cancellation terms — confirmed the live Wanna Book listing shows them at checkout, as the FAQ says.
- [x] Terms & Privacy — no terms page needed (booking terms live on Wanna Book). Added a short privacy
      notice at `/privacy`, linked from the footer, covering host logs, Wanna Book bookings and calls/emails.
