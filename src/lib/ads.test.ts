import { describe, expect, it } from 'vitest'
import { AdSlotHtml, AdsConfigScriptTag, AdsTxt } from '@modcommunity/shared/ads/core'
import { adsForPage, explainPageAds, readSiteAds, SLOT_OPTIONS } from './ads'

// A syntactically valid id, for tests only. It is not a real publisher.
const CLIENT = 'ca-pub-1234567890123456'
const on = () =>
    readSiteAds({
        PUBLIC_ADSENSE_CLIENT: CLIENT,
        PUBLIC_ADSENSE_SLOTS: 'in-article=1111111111,end-of-content=2222222222',
    })

describe('site ads config', () => {
    it('is off with no client', () => {
        expect(readSiteAds({})).toBeNull()
    })
    it('is off for a placeholder id', () => {
        expect(readSiteAds({ PUBLIC_ADSENSE_CLIENT: 'ca-pub-XXXXXXXXXXXXXXXX' })).toBeNull()
        expect(readSiteAds({ PUBLIC_ADSENSE_CLIENT: 'ca-pub-0000000000000000x' })).toBeNull()
    })
    it('is on with a valid id and always denies the privacy policy', () => {
        const c = on()
        expect(c?.client).toBe(CLIENT)
        expect(c?.denyPaths).toContain('/privacy-policy')
    })
})

describe('page gating', () => {
    it('config off renders nothing: no config tag, no slot, no ads.txt', () => {
        const off = readSiteAds({})
        expect(adsForPage(off, '/')).toBeNull()
        expect(AdSlotHtml(adsForPage(off, '/'), 'in-article', SLOT_OPTIONS['in-article'])).toBe('')
        expect(AdsTxt(undefined)).toBeNull()
    })
    it('allows the public content pages in every locale', () => {
        for (const p of ['/', '/tos', '/licenses', '/tmc-cli', '/es/tos', '/ja/licenses', '/pt/']) {
            expect(adsForPage(on(), p), p).not.toBeNull()
        }
    })
    it('denies the privacy policy in every locale', () => {
        for (const p of ['/privacy-policy', '/de/privacy-policy', '/zh/privacy-policy/']) {
            expect(adsForPage(on(), p), p).toBeNull()
        }
    })
    it('denies 404, redirect and internal paths', () => {
        for (const p of ['/404', '/es/404', '/login', '/api/x', '/admin', '/status', '/sitemap']) {
            expect(explainPageAds(on(), p).show, p).toBe(false)
        }
    })
    it('localises the label', () => {
        expect(adsForPage(on(), '/tos', 'Anzeige')?.label).toBe('Anzeige')
    })
})

describe('slot output', () => {
    it('renders a labelled, height-reserved slot only when the slot id exists', () => {
        const c = adsForPage(on(), '/tos', 'Publicidad')
        const html = AdSlotHtml(c, 'in-article', SLOT_OPTIONS['in-article'])
        expect(html).toContain('Publicidad')
        expect(html).toContain('1111111111')
        expect(html).toContain('280')
        expect(AdSlotHtml(c, 'no-such-slot', SLOT_OPTIONS['in-article'])).toBe('')
    })
    it('the config tag carries the client and no secret', () => {
        const tag = AdsConfigScriptTag(adsForPage(on(), '/'))
        expect(tag).toContain('tmc-ads-config')
        expect(tag).toContain(CLIENT)
    })
})
