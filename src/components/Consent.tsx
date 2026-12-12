import { Analytics, ConsentBanner } from '@chirag127/consent';
import { PRIVACY_URL } from '@/lib/site';

/** Consent banner plus analytics. Cloudflare Web Analytics is cookieless; GA4, Clarity, PostHog only after consent. */
export default function Consent() {
  const env = import.meta.env;
  const posthogKey = env.PUBLIC_POSTHOG_KEY;
  const posthogHost = env.PUBLIC_POSTHOG_HOST;
  return (
    <>
      <ConsentBanner privacyHref={PRIVACY_URL} />
      <Analytics
        cloudflareToken={env.PUBLIC_CF_BEACON_TOKEN}
        ga4Id={env.PUBLIC_GA4_ID}
        clarityId={env.PUBLIC_CLARITY_ID}
        posthog={posthogKey && posthogHost ? { key: posthogKey, host: posthogHost } : undefined}
      />
    </>
  );
}
