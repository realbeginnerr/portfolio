// Amplitude, with explicit events only: no element autocapture, no session replay, no IP address.
// Tracking is off without VITE_AMPLITUDE_API_KEY and on local hosts, and failures never break the site.
type Properties = Record<string, string>
type Sdk = Pick<typeof import('@amplitude/analytics-browser'), 'init' | 'track'>

const localHosts = ['localhost', '127.0.0.1', '[::1]', '']

export function createAnalytics({ key, hostname, load }: { key: string | undefined; hostname: string; load: () => Promise<Sdk> }) {
  const enabled = Boolean(key) && !localHosts.includes(hostname)
  let ready: Promise<Sdk | null> | undefined

  const start = () => ready ??= load().then(sdk => {
    sdk.init(key!, {
      autocapture: { attribution: true, sessions: true, pageViews: false, formInteractions: false, fileDownloads: false, elementInteractions: false },
      fetchRemoteConfig: false,
      identityStorage: 'localStorage',
      trackingOptions: { ipAddress: false },
    })
    return sdk
  }).catch(() => null)

  return {
    track(name: string, properties: Properties) {
      if (!enabled) return Promise.resolve()
      return start().then(sdk => { sdk?.track(name, properties) }).catch(() => {})
    },
  }
}

const key = import.meta.env.VITE_AMPLITUDE_API_KEY as string | undefined

const analytics = createAnalytics({
  key,
  hostname: globalThis.location?.hostname ?? '',
  load: () => import('@amplitude/analytics-browser'),
})
export const track = (name: string, properties: Properties) => { void analytics.track(name, properties) }
