import { useEffect } from 'react';
import { usePublicSettings } from '../../services/api/usePublicSettings.js';

const ENV_ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT || '';
const ENV_PLACEMENT_SLOTS = {
  banner: import.meta.env.VITE_ADSENSE_SLOT_BANNER || '',
  'in-article': import.meta.env.VITE_ADSENSE_SLOT_IN_ARTICLE || '',
  sidebar: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR || '',
  footer: import.meta.env.VITE_ADSENSE_SLOT_FOOTER || '',
  result: import.meta.env.VITE_ADSENSE_SLOT_RESULT || '',
};

const PLACEMENT_META = {
  banner: {
    hint: 'Google AdSense (Responsive 970 × 250)',
    tabletHint: 'Google AdSense (728 × 90)',
    mobileHint: 'Google AdSense (320 × 100)',
    height: 'min-h-[76px] md:min-h-[84px] lg:min-h-[92px]',
  },
  'in-article': {
    hint: 'In-Article Native Ad · Fluid responsive',
    height: 'min-h-[100px]',
  },
  sidebar: {
    hint: 'Sticky Sidebar Ad · 300×250 / 300×600',
    height: 'min-h-[120px] md:min-h-[250px]',
  },
  footer: {
    hint: 'Footer Leaderboard · 728×90 / 320×50 mobile',
    height: 'min-h-[90px]',
  },
  result: {
    hint: 'Post-Result Ad · High-viewability slot',
    height: 'min-h-[100px]',
  },
};

export default function AdSlot({ placement = 'banner', className = '' }) {
  const { data: publicSettings } = usePublicSettings();
  const remoteAds = publicSettings?.ads;
  const rawClient =
    remoteAds?.enabled && remoteAds?.publisherId ? remoteAds.publisherId : ENV_ADSENSE_CLIENT;
  const clientId = rawClient
    ? rawClient.startsWith('ca-')
      ? rawClient
      : `ca-${rawClient}`
    : '';

  const placementKey = placement === 'in-article' ? 'inArticle' : placement;
  const slotId =
    (remoteAds?.enabled && remoteAds?.placements?.[placementKey]) ||
    ENV_PLACEMENT_SLOTS[placement] ||
    '';

  const live = Boolean(clientId && slotId && (remoteAds ? remoteAds.enabled : true));
  const meta = PLACEMENT_META[placement] || PLACEMENT_META.banner;

  useEffect(() => {
    if (!clientId) return;
    if (!document.querySelector('script[data-dt-adsense="true"]')) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
      script.crossOrigin = 'anonymous';
      script.dataset.dtAdsense = 'true';
      document.head.appendChild(script);
    }
    if (!live) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script blocked or not yet loaded
    }
  }, [live, clientId, slotId]);

  if (live) {
    return (
      <aside
        className={`flex w-full flex-col items-center justify-center overflow-hidden rounded-xl ${meta.height} ${className}`.trim()}
        aria-label="Advertisement"
      >
        <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.9px] text-slate-500 dark:text-slate-400">
          Advertisement
        </span>
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format={placement === 'in-article' ? 'fluid' : 'auto'}
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`dt-ad-bg relative grid w-full place-items-center overflow-hidden rounded-[14px] border border-[#d5e4fa] p-4 text-center dark:border-[#1e3a5f] ${meta.height} ${className}`.trim()}
    >
      <div className="relative flex flex-col gap-0.5">
        <b className="text-[13px] font-extrabold tracking-[0.9px] text-[#1450c8] dark:text-blue-400">
          ADVERTISEMENT
        </b>
        <span className="text-[12px] text-slate-500 sm:text-[13px] dark:text-slate-400">
          {meta.mobileHint ? (
            <>
              <span className="md:hidden">{meta.mobileHint}</span>
              <span className="hidden md:inline lg:hidden">{meta.tabletHint || meta.hint}</span>
              <span className="hidden lg:inline">{meta.hint}</span>
            </>
          ) : (
            meta.hint
          )}
        </span>
      </div>
    </aside>
  );
}

export const AdBanner = () => <AdSlot placement="banner" />;
export const AdInArticle = () => <AdSlot placement="in-article" />;
export const AdSidebar = () => <AdSlot placement="sidebar" />;
export const AdFooter = () => <AdSlot placement="footer" />;
export const AdResult = () => <AdSlot placement="result" />;
