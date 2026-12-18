/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import { type ServiceOptionId } from './data/landingData';
import { TICINO_CITIES } from './data/localPagesData';
import { SITE_URL } from './config';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { ServicesBand } from './components/ServicesBand';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TrustAndZonesSection } from './components/TrustAndZonesSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { PrivacyModal } from './components/PrivacyModal';
import {
  CookieBanner,
  readStoredCookieConsent,
  type CookieConsentPreferences,
} from './components/CookieBanner';

const SubPageView = lazy(() =>
  import('./components/SubPageView').then((m) => ({ default: m.SubPageView }))
);
const InstallerPage = lazy(() =>
  import('./components/InstallerPage').then((m) => ({ default: m.InstallerPage }))
);

const SUB_ROUTES = new Set([
  '/chi-siamo',
  '/contatti',
  '/termini-di-servizio',
  '/per-installatori',
  '/lugano',
  '/bellinzona',
  '/locarno',
  '/mendrisio',
  '/chiasso',
]);

function normalizePath(rawPath: string): string {
  const clean = rawPath.replace(/\/+$/, '') || '/';
  return SUB_ROUTES.has(clean) ? clean : '/';
}

const DEFAULT_TITLE = 'Finestre, Serramenti, Persiane, Tende e Pergole Ticino';
const DEFAULT_DESCRIPTION =
  'Preventivi gratuiti per finestre, serramenti, persiane, tende da sole e pergole in Canton Ticino: Lugano, Bellinzona, Locarno, Mendrisio e Chiasso.';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [selectedService, setSelectedService] = useState<ServiceOptionId>(
    'Serramenti e finestre'
  );
  const [prefillCity, setPrefillCity] = useState<string>('');
  const [cityTrigger, setCityTrigger] = useState(0);
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [phoneFocusTrigger, setPhoneFocusTrigger] = useState(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<CookieConsentPreferences | null>(() =>
    readStoredCookieConsent()
  );
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(
    () => readStoredCookieConsent() === null
  );
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const city = TICINO_CITIES.find((c) => `/${c.slug}` === currentPath);
    let nextTitle = DEFAULT_TITLE;
    let nextDescription = DEFAULT_DESCRIPTION;

    if (city) {
      nextTitle = city.metaTitle;
      nextDescription = city.metaDescription;
    } else if (currentPath === '/chi-siamo') {
      nextTitle = 'Chi siamo | Preventivi Casa Ticino';
      nextDescription =
        'Scopri come operiamo con installatori partner selezionati in Canton Ticino per finestre, serramenti, tende e pergole.';
    } else if (currentPath === '/contatti') {
      nextTitle = 'Contatti e sede in Ticino | Preventivi Casa Ticino';
      nextDescription =
        'Recapiti ufficiali di Connect & Create (Morbio Inferiore, TI) per richieste di preventivo e partnership installatori in Ticino.';
    } else if (currentPath === '/termini-di-servizio') {
      nextTitle = 'Termini di servizio e politica editoriale | Preventivi Casa Ticino';
      nextDescription =
        'Condizioni d’uso del servizio gratuito di intermediazione, fonti SIA/cantonali e protezione dati LPD.';
    } else if (currentPath === '/per-installatori') {
      nextTitle = 'Per installatori in Ticino | Preventivi Casa Ticino';
      nextDescription =
        'Collabora con Preventivi Casa Ticino: ricevi richieste di preventivo qualificate per finestre, serramenti, persiane, tende da sole e pergole in Canton Ticino.';
    }

    const pageUrl = `${SITE_URL}${currentPath === '/' ? '/' : currentPath}`;
    document.title = nextTitle;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMetaContent('meta[name="description"]', nextDescription);
    setMetaContent('meta[property="og:title"]', nextTitle);
    setMetaContent('meta[property="og:description"]', nextDescription);
    setMetaContent('meta[property="og:url"]', pageUrl);
    setMetaContent('meta[name="twitter:title"]', nextTitle);
    setMetaContent('meta[name="twitter:description"]', nextDescription);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', pageUrl);
    }

    const scriptId = 'local-city-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (city) {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: city.heroTitle,
            description: city.metaDescription,
            url: pageUrl,
            serviceType: city.gbpConfig.primaryCategory,
            provider: {
              '@id': `${SITE_URL}/#business`,
            },
            areaServed: {
              '@type': 'City',
              name: city.name,
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: city.localFaq.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${SITE_URL}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: city.name,
                item: pageUrl,
              },
            ],
          },
        ],
      };

      const scriptEl = existingScript ?? document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.textContent = JSON.stringify(jsonLd);
      if (!existingScript) {
        document.head.appendChild(scriptEl);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
    } else {
      document.getElementById('contenuto-principale')?.focus({ preventScroll: true });
    }
  }, [currentPath]);

  const navigate = (path: string, scrollTop = true) => {
    const next = normalizePath(path);
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setCurrentPath(next);
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToForm = (focusPhone = false, cityHint?: string) => {
    if (cityHint) {
      setPrefillCity(cityHint);
      setCityTrigger((n) => n + 1);
    }
    if (currentPath !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
    }
    window.setTimeout(() => {
      const el = document.getElementById('modulo-preventivo');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.setTimeout(() => {
        if (focusPhone) {
          setPhoneFocusTrigger((n) => n + 1);
        } else {
          setFocusTrigger((n) => n + 1);
        }
      }, 320);
    }, currentPath !== '/' ? 100 : 0);
  };

  const handleSelectServiceAndJump = (service: ServiceOptionId) => {
    setSelectedService(service);
    scrollToForm(false);
  };

  const isSubPage = currentPath !== '/';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fefdfc] text-[#1a190e]">
        <a
          href="#contenuto-principale"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[4px] focus:bg-[#ffde3c] focus:px-4 focus:py-2 focus:text-[14px] focus:font-bold focus:text-[#1a190e] focus:shadow-md"
        >
          Vai al contenuto principale
        </a>

        <TopBar
          currentPath={currentPath}
          onNavigate={navigate}
          onJumpToForm={() => scrollToForm(false)}
        />

        <main id="contenuto-principale" tabIndex={-1}>
          {currentPath === '/per-installatori' ? (
            <Suspense fallback={null}>
              <InstallerPage
                onNavigate={navigate}
                onOpenPrivacy={() => setPrivacyOpen(true)}
              />
            </Suspense>
          ) : isSubPage ? (
            <Suspense fallback={null}>
              <SubPageView
                path={currentPath}
                onNavigate={navigate}
                onJumpToFormFromSubpage={(city) => scrollToForm(false, city)}
              />
            </Suspense>
          ) : (
            <>
              <HeroSection
                selectedService={selectedService}
                onServiceChange={setSelectedService}
                prefillCity={prefillCity}
                cityTrigger={cityTrigger}
                focusTrigger={focusTrigger}
                phoneFocusTrigger={phoneFocusTrigger}
                onOpenPrivacy={() => setPrivacyOpen(true)}
              />
              <TrustStrip />
              <ServicesBand
                selectedService={selectedService}
                onSelectServiceAndJump={handleSelectServiceAndJump}
                onJumpToPhone={() => scrollToForm(true)}
              />
              <HowItWorksSection onJumpToForm={() => scrollToForm(false)} />
              <TrustAndZonesSection
                onNavigate={navigate}
                onJumpToForm={() => scrollToForm(false)}
              />
              <FaqSection onJumpToForm={() => scrollToForm(false)} />
            </>
          )}
        </main>

        <FooterSection
          selectedService={selectedService}
          onNavigate={navigate}
          onJumpToForm={() => scrollToForm(false)}
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onOpenCookieSettings={() => setCookieBannerOpen(true)}
        />

        <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
        <CookieBanner
          open={cookieBannerOpen}
          initialPreferences={cookieConsent}
          canCloseWithoutSaving={cookieConsent !== null}
          onSave={(prefs) => {
            setCookieConsent(prefs);
            setCookieBannerOpen(false);
          }}
          onClose={() => setCookieBannerOpen(false)}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
