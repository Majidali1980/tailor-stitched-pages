import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const DISMISS_KEY = 'design-banner-dismissed';

const gaEvent = (name: string, params?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
};

/**
 * Lead banner for the reels & social media content service, plus GA4
 * WhatsApp click tracking. Rendered once in App inside BrowserRouter.
 * The navbars are fixed (TopNavbar h-16, MainNavbar top-16 h-14 on lg),
 * so the banner is a slim fixed strip directly below them.
 */
const DesignLeadBanner = () => {
  const location = useLocation();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  // GA4: track every WhatsApp link click site-wide
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a') as HTMLAnchorElement | null;
      const href = anchor?.getAttribute('href')?.toLowerCase() ?? '';
      if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        gaEvent('whatsapp_click', { page_path: window.location.pathname });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const path = location.pathname;
  if (dismissed || path === '/social-media-content-creator' || path.startsWith('/admin')) {
    return null;
  }

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // sessionStorage unavailable — banner stays dismissed for this render only
    }
  };

  return (
    <div className="fixed top-16 lg:top-[7.5rem] left-0 right-0 z-40 bg-gold text-black">
      <div className="container mx-auto px-4 h-9 flex items-center justify-center gap-2">
        <Link
          to="/social-media-content-creator"
          onClick={() => gaEvent('design_banner_click', { page_path: path })}
          className="text-xs sm:text-sm font-semibold text-center truncate hover:underline"
        >
          Need reels & posts for your brand? We create social media content →
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss banner"
          className="shrink-0 p-1 rounded hover:bg-black/10"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default DesignLeadBanner;
