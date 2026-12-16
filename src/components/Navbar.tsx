import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import {
  AUTONIVO_LOGO_PATH,
  AUTONIVO_PHONE_DISPLAY,
  AUTONIVO_SHORT_NAME,
  AUTONIVO_WHATSAPP_E164,
  buildDirectWhatsAppUrl,
} from '../lib/whatsapp';

interface NavbarProps {
  onBookServiceClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Fleet Solutions', to: '/fleet' },
  { label: 'Why Autonivo', to: '/#why-autonivo' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onBookServiceClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to === '/#why-autonivo') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById('why-autonivo')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById('why-autonivo')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(to);
  };

  const isLinkActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to === '/#why-autonivo') return location.pathname === '/' && location.hash === '#why-autonivo';
    return location.pathname === to;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#101827]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#101827] border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Lockup (single line, clean logo emblem + wordmark) */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-md"
        >
          <img
            src={AUTONIVO_LOGO_PATH}
            alt={AUTONIVO_SHORT_NAME}
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-md object-cover bg-black border border-white/15 shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            AUTONIVO MOBILITY
          </span>
        </Link>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.to);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.to)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm ${
                  active
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#2563EB] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Direct Contact & Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={buildDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Autonivo Mobility on WhatsApp"
            title="WhatsApp: 9014558576"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-emerald-400 hover:bg-white/10 hover:text-emerald-300 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          <a
            href={`tel:+${AUTONIVO_WHATSAPP_E164}`}
            className="hidden xl:inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={onBookServiceClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book a Service
          </button>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#101827] border-t border-white/10 px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.to)}
              className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                isLinkActive(item.to)
                  ? 'bg-white/10 text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:+${AUTONIVO_WHATSAPP_E164}`}
              className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-lg border border-white/15 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#2563EB]" />
              <span>{AUTONIVO_PHONE_DISPLAY}</span>
            </a>
            <a
              href={buildDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookServiceClick();
            }}
            className="w-full mt-2 px-4 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Book a Service
          </button>
        </div>
      )}
    </header>
  );
}
