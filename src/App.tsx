/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { type ServiceOptionId } from './data/landingData';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { ServicesBand } from './components/ServicesBand';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { PrivacyModal } from './components/PrivacyModal';
import {
  CookieBanner,
  readStoredCookieConsent,
  type CookieConsentPreferences,
} from './components/CookieBanner';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOptionId>(
    'Serramenti e finestre'
  );
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [phoneFocusTrigger, setPhoneFocusTrigger] = useState(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<CookieConsentPreferences | null>(() =>
    readStoredCookieConsent()
  );
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(
    () => readStoredCookieConsent() === null
  );

  const scrollToForm = (focusPhone = false) => {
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
  };

  const handleSelectServiceAndJump = (service: ServiceOptionId) => {
    setSelectedService(service);
    scrollToForm(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fefdfc] text-[#1a190e]">
        <TopBar onJumpToForm={() => scrollToForm(false)} />
        <main>
          <HeroSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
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
          <FaqSection onJumpToForm={() => scrollToForm(false)} />
        </main>
        <FooterSection
          selectedService={selectedService}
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
