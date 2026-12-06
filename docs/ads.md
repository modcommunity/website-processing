# Ads (Google AdSense)

Default OFF. With `PUBLIC_ADSENSE_CLIENT` unset or not a real `ca-pub-<digits>` id,
nothing renders: no script, no consent banner, no slot markup, empty `/ads.txt`.
Built on `@modcommunity/shared/ads` (`^4.26.0`); recipe in tmc-global `docs/ads.md`.

## Wiring

| Piece | File |
|---|---|
| Env read, deny paths, slot presets | `src/lib/ads.ts` (tests: `src/lib/ads.test.ts`) |
| Config tag, `InitAds`, `ConsentBanner` island | `src/layouts/Layout.astro` |
| In-content slot (renders nothing when off or denied) | `src/components/helper/AdSlot.astro` |
| `/ads.txt` (empty when off) | `src/pages/ads.txt.ts` |
| Label, banner, privacy text in 9 locales | `src/i18n/sections/ads.ts` |
| Privacy section "Advertising & Consent", shown only when on | `src/components/PrivacyPolicy.astro` |

## Placements

Never above the fold, never beside a form, upload, submit or download control.
Slot names: `in-article` (fluid, 280px reserved) and `end-of-content` (autorelaxed, 300px).

| Page | Slots |
|---|---|
| Home | after Stats, after Blog |
| tmc-cli | after Commands, after Relations |
| Terms, Licenses | mid-document, before the last third |
| Privacy policy, 404, redirects | none (denied) |

## Env

`PUBLIC_ADSENSE_CLIENT`, `_SLOTS` (`name=id,...`), `_MAX_PER_PAGE`, `_LIST_EVERY`,
`_ROOT_MARGIN`, `_TEST`, `_WAIT_FOR_CONSENT`, `_DENY_PATHS`, `_COOKIE_DOMAIN`.
All are build-time (static site): change them, rebuild. See `.env.example`.

## Not here

- `/ads.txt` routing and any CSP header live in the nginx config in website-city (use `MergeAdsCsp`).
- The lock file still pins the old shared until 4.26.0 is published; then `npm install` and commit the lock.
- Before EU/UK/CH traffic is monetised the site needs a Google-certified CMP.
