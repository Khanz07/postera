/**
 * Lightweight analytics helper. Fires custom events and, when configured,
 * can send to Plausible (VITE_PLAUSIBLE_DOMAIN) or gtag (VITE_GA_MEASUREMENT_ID).
 * No PII is sent; only event names and non-identifying props.
 */

const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID

function send(name, props = {}) {
  if (typeof window === 'undefined') return
  try {
    window.dispatchEvent(new CustomEvent('postera:analytics', { detail: { name, props } }))
    if (PLAUSIBLE_DOMAIN && window.plausible) {
      window.plausible(name, { props })
    }
    if (GA_ID && window.gtag) {
      window.gtag('event', name, props)
    }
  } catch (_) {}
}

export const analytics = {
  generateClicked: () => send('generate_clicked'),
  generateSuccess: () => send('generate_success'),
  generateError: () => send('generate_error'),
  copyClicked: () => send('copy_clicked'),
  copySuccess: () => send('copy_success'),
  copyFailed: () => send('copy_failed'),
  platformSelected: (platform) => send('platform_selected', { platform }),
}
