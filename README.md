# Quillbrook Bakehouse: landing page with order-ahead

[![tests](https://github.com/jdcreativestudiodesign-ux/quillbrook-bakehouse/actions/workflows/test.yml/badge.svg)](https://github.com/jdcreativestudiodesign-ux/quillbrook-bakehouse/actions/workflows/test.yml)

**Portfolio sample by jdcreative.studiodesign.** The bakery, its prices and its details are invented. The page, the order form and the tests are real.

A mobile-first one-page site for a small bakery, in its own brand (plum, oat and rye gold, with a stamp logo): today's bakes with prices, the bakery's story, the bakers, how ordering works, opening hours, and an order-ahead form that checks each order before it is accepted.

![The bakery page on a laptop](docs/screenshot-desktop.png)

## Run it

You need Node.js 22 or newer.

```
npm ci
npm run dev
```

Then open http://localhost:3000.

## What it does

- **One clear page:** a hero with two calls to action, today's bakes with prices, the bakery's story, the bakers, three ordering steps, an order-ahead form, and visiting details. A sticky Order ahead button on phones.
- **Orders that make sense:** the form refuses days the bakery is closed (Monday and Tuesday), past days, and days more than 14 days ahead. It also checks that the order says what the customer wants, within 500 characters. Each problem is shown in plain English next to its field, and nothing the customer typed is lost.
- **The bakery's own calendar:** "today" is worked out in the bakery's time zone, not the server's, so a late-evening order for the same day still works.
- **Works without JavaScript:** the form is a standard HTML form backed by a Next.js Server Action, so it works before scripts load, or if they fail.
- **Simple spam protection:** a hidden field that people never see but simple bots fill in. Bots get a polite reply and nothing is processed.
- **Accessible:** real labels on every field, errors linked to their fields for screen readers, a skip link, visible keyboard focus on every background, 44 px or larger tap targets, and text colours that pass WCAG AA contrast (checked by the tests).
- **Self-hosted fonts:** Zilla Slab and Inter are bundled with the site, so no visitor data goes to a font service. No trackers.
- **Strict security headers:** a Content-Security-Policy with a fresh nonce on every visit (no inline or outside scripts can run), a Permissions-Policy that switches off every browser feature the site doesn't use, and the standard protections against framing and content sniffing.
- **Kept out of search results**, because the business is invented.

This is a demo, so orders are checked and confirmed on screen but not stored or sent anywhere. In a real project, the order would go to the bakery's email or order system at the marked spot in `src/app/actions.ts`.

![The bakery page on a phone](docs/screenshot-phone.png)

## Tests

```
npm test                  # 142 tests (Vitest and Testing Library)
./negative-controls.sh    # plants 31 bugs, one at a time; the tests must catch all 31
npm run lint
npm run typecheck
npm run build
```

The tests cover every order rule, including the edges: today, yesterday, the last day of the 14-day window, the 500-character limit, impossible dates such as 30 February, and the bakery's time zone. They also cover the form's error messages, the page's structure, every photo and logo file, colour contrast, and the security headers. GitHub Actions runs all of the checks above on every push.

## How it's built

| Part | Where |
| --- | --- |
| Page sections | `src/app/page.tsx` |
| Security policy (per visit) | `src/proxy.ts` |
| Headers on every response | `src/lib/security-headers.ts`, `next.config.ts` |
| Logo files | `src/lib/logos.ts`, `public/images/brand/` |
| Business details, bakes, bakers, hours | `src/lib/bakery.ts` |
| Order rules (pure functions) | `src/lib/order.ts` |
| Server Action for the form | `src/app/actions.ts` |
| Form with field-by-field errors | `src/components/OrderForm.tsx` |
| Photos and their descriptions | `src/lib/photos.ts`, `public/images/` |
| Colours, type and layout | `src/app/globals.css` |

**Stack:** Next.js 16 (App Router), React 19, TypeScript, plain CSS, Vitest, Testing Library.

Tool versions follow what the official Next.js lint setup supports today: TypeScript 6.0 (TypeScript 7 is not supported by it yet) and ESLint 9.39, the last ESLint 9 release (its React, accessibility and import plugins don't support ESLint 10 yet). ESLint 9 prints an end-of-support notice on install; the move to 10 happens once those plugins support it.

**Photos:** generated art, shipped as stripped web copies: rebuilt from pixels only, with no EXIF, XMP, ICC profile, comments, account details or prompts. Tests pin each image by its SHA-256 hash, check that its structure holds no metadata section, and check its size and screen-reader description. Next.js serves them as resized WebP files, and only the `public/images` folder can be resized. The logos are plain vector SVGs; tests refuse any script, text, link or metadata inside them.

**Rendering:** pages are rendered on each visit, because a prebuilt page cannot carry a fresh security nonce.

## Licence

All rights reserved. Shared for portfolio viewing only. See [LICENSE](LICENSE).
