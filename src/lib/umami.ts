export function trackEvent(
  name: string,
  data?: Record<string, string | number | boolean>
) {
  window.umami?.track(name, data)
}

declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        data?: Record<string, string | number | boolean>
      ) => void
    }
  }
}
