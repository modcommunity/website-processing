import type { APIRoute } from 'astro'
import { AdsTxt } from '@modcommunity/shared/ads/core'

/**
 * `/ads.txt`: the authorised-sellers file Google asks for. With no valid
 * `PUBLIC_ADSENSE_CLIENT` the body is empty (a valid, empty ads.txt) rather
 * than a 404 body: this is a static build, which writes the body to
 * `dist/ads.txt` whatever status the handler returns.
 */
export const GET: APIRoute = () => {
    const body = AdsTxt(import.meta.env.PUBLIC_ADSENSE_CLIENT) ?? ''
    return new Response(body, {
        headers: { 'content-type': 'text/plain; charset=utf-8' },
    })
}
