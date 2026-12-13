// One in-page ad slot below the article. Sensitive pages never mount this island, so the AdSense script is
// never requested there. Ads also need the PUBLIC_ADS_* env vars; none are set today, so nothing shows.
import { AdSlot, AdsProvider } from '@chirag127/ads';

export default function PageAds() {
  const env = import.meta.env;
  return (
    <AdsProvider enabled={env.PUBLIC_ADS_ENABLED} client={env.PUBLIC_ADSENSE_CLIENT}>
      <AdSlot slot={env.PUBLIC_ADSENSE_SLOT_INPAGE ?? ''} />
    </AdsProvider>
  );
}
