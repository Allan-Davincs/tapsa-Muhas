/** Cookie-free analytics integration placeholder. Disabled until a provider is approved. */
export const ANALYTICS_ENABLED = false;

export function trackPageView(_pathname: string): void {
  if (!ANALYTICS_ENABLED) return;
  // Add an approved privacy-preserving provider here; this placeholder sends no requests.
}
