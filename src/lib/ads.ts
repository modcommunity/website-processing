/**
 * Google AdSense wiring for this site, on top of `@modcommunity/shared/ads/core`.
 *
 * Default OFF: with `PUBLIC_ADSENSE_CLIENT` unset (or not a real `ca-pub-<digits>`
 * id) `SITE_ADS` is `null`, `adsForPage` returns `null`, and nothing renders: no
 * script, no banner, no slot markup, no config tag. The publisher id and slot
 * ids are never written into the source; they come from the environment.
 * Everything here ships to the browser, so nothing in it may be a secret (an
 * AdSense publisher id is public by design).
 *
 * Read docs/ads.md before changing a placement.
 */
import {
    ReadAdsEnv,
    ExplainAds,
    type AdsConfig,
    type AdSlotOptions,
    type AdsDecision,
} from '@modcommunity/shared/ads/core'

/**
 * Paths this site never advertises on, whatever the shared policy says.
 *
 * `/privacy-policy` documents the advertising cookies and where to change the
 * choice: no ad belongs on the page a visitor reads to decide about ads.
 */
export const SITE_DENY_PATHS = ['/privacy-policy']

/** Vite inlines `import.meta.env.PUBLIC_*` only for literal reads: name each one. */
export function readSiteAds(env: Record<string, string | undefined>): AdsConfig | null {
    const cfg = ReadAdsEnv({
        PUBLIC_ADSENSE_CLIENT: env.PUBLIC_ADSENSE_CLIENT,
        PUBLIC_ADSENSE_SLOTS: env.PUBLIC_ADSENSE_SLOTS,
        PUBLIC_ADSENSE_MAX_PER_PAGE: env.PUBLIC_ADSENSE_MAX_PER_PAGE,
        PUBLIC_ADSENSE_LIST_EVERY: env.PUBLIC_ADSENSE_LIST_EVERY,
        PUBLIC_ADSENSE_ROOT_MARGIN: env.PUBLIC_ADSENSE_ROOT_MARGIN,
        PUBLIC_ADSENSE_TEST: env.PUBLIC_ADSENSE_TEST,
        PUBLIC_ADSENSE_WAIT_FOR_CONSENT: env.PUBLIC_ADSENSE_WAIT_FOR_CONSENT,
        PUBLIC_ADSENSE_DENY_PATHS: env.PUBLIC_ADSENSE_DENY_PATHS,
        PUBLIC_ADSENSE_COOKIE_DOMAIN: env.PUBLIC_ADSENSE_COOKIE_DOMAIN,
    })
    if (!cfg) return null
    return { ...cfg, denyPaths: [...new Set([...SITE_DENY_PATHS, ...cfg.denyPaths])] }
}

export const SITE_ADS: AdsConfig | null = readSiteAds({
    PUBLIC_ADSENSE_CLIENT: import.meta.env.PUBLIC_ADSENSE_CLIENT,
    PUBLIC_ADSENSE_SLOTS: import.meta.env.PUBLIC_ADSENSE_SLOTS,
    PUBLIC_ADSENSE_MAX_PER_PAGE: import.meta.env.PUBLIC_ADSENSE_MAX_PER_PAGE,
    PUBLIC_ADSENSE_LIST_EVERY: import.meta.env.PUBLIC_ADSENSE_LIST_EVERY,
    PUBLIC_ADSENSE_ROOT_MARGIN: import.meta.env.PUBLIC_ADSENSE_ROOT_MARGIN,
    PUBLIC_ADSENSE_TEST: import.meta.env.PUBLIC_ADSENSE_TEST,
    PUBLIC_ADSENSE_WAIT_FOR_CONSENT: import.meta.env.PUBLIC_ADSENSE_WAIT_FOR_CONSENT,
    PUBLIC_ADSENSE_DENY_PATHS: import.meta.env.PUBLIC_ADSENSE_DENY_PATHS,
    PUBLIC_ADSENSE_COOKIE_DOMAIN: import.meta.env.PUBLIC_ADSENSE_COOKIE_DOMAIN,
})

/** Allow/deny verdict for one page; `show` is false whenever ads are off. */
export function explainPageAds(config: AdsConfig | null, pathname: string): AdsDecision {
    if (!config) return { show: false, reason: 'off' }
    return ExplainAds({ path: pathname, denyPaths: config.denyPaths })
}

/**
 * The config a page renders with, or `null` (render nothing) when ads are off
 * or the policy denies the page. `label` is the page locale's "Advertisement".
 */
export function adsForPage(
    config: AdsConfig | null,
    pathname: string,
    label?: string
): AdsConfig | null {
    if (!explainPageAds(config, pathname).show || !config) return null
    return label ? { ...config, label } : config
}

/**
 * Slot shapes by name. A slot only renders when `PUBLIC_ADSENSE_SLOTS` carries
 * an id for that name; every one reserves its height and sits below the first
 * screen (the runtime also collapses any slot that would land in it).
 */
export const SLOT_OPTIONS = {
    'in-article': { format: 'fluid', layout: 'in-article', minHeight: 280 },
    'end-of-content': { format: 'autorelaxed', minHeight: 300 },
} as const satisfies Record<string, AdSlotOptions>

export type SiteSlot = keyof typeof SLOT_OPTIONS
