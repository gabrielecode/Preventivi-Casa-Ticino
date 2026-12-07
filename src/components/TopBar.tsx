import { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface TopBarProps {
  currentPath: string;
  onNavigate: (path: string, scrollTop?: boolean) => void;
  onJumpToForm: () => void;
}

const NAV_LINKS = [
  { href: '/#servizi', path: '/', hash: '#servizi', label: 'Servizi' },
  { href: '/#normative-e-zone', path: '/', hash: '#normative-e-zone', label: 'Zone e SIA' },
  { href: '/#domande', path: '/', hash: '#domande', label: 'Domande' },
  { href: '/chi-siamo', path: '/chi-siamo', label: 'Chi siamo' },
  { href: '/contatti', path: '/contatti', label: 'Contatti' },
];

export function TopBar({ currentPath, onNavigate, onJumpToForm }: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof NAV_LINKS)[number]
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (link.hash) {
      if (currentPath !== '/') {
        onNavigate('/', false);
        window.setTimeout(() => {
          document.querySelector(link.hash!)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onNavigate(link.path);
  };

  return (
    <header
      className={`sticky top-0 z-40 h-[68px] bg-[#fefdfc] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_1px_0_rgba(26,25,14,0.1)]' : 'border-b border-[#ccc094]/40'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="text-[19px] sm:text-[21px] font-extrabold tracking-[-0.02em] text-[#1a190e] whitespace-nowrap shrink-0"
        >
          Preventivi Casa Ticino
        </a>

        {/* Zone 2: Clean single-line navigation */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-5 lg:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="group relative py-1 text-[15px] font-semibold text-[#1a190e] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#6a6961]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#ffde3c] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            onClick={onJumpToForm}
            whileHover={prefersReduced ? undefined : { y: -1 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
            className="inline-flex h-[44px] items-center gap-2 rounded-[4px] bg-[#ffde3c] px-4 sm:px-5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.12)] transition-colors duration-200 hover:bg-[#f2cf2a] hover:shadow-[0_4px_12px_rgba(26,25,14,0.16)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Preventivo gratis in 24h</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            className="inline-flex md:hidden h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[#ccc094]/60 text-[#1a190e] hover:bg-[#f5f5f5] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="md:hidden border-b border-[#ccc094]/60 bg-[#fefdfc] px-4 py-4 shadow-[0_8px_20px_rgba(26,25,14,0.1)]"
          >
            <nav aria-label="Menu mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="rounded-[4px] px-3 py-3 text-[16px] font-semibold text-[#1a190e] hover:bg-[#f5f5f5]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
