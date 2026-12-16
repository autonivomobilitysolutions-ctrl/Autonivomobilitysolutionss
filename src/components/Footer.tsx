import { Link } from 'react-router-dom';
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { AUTOMOTIVE_SERVICES } from '../data/services';
import {
  AUTONIVO_COMPANY_NAME,
  AUTONIVO_EMAIL,
  AUTONIVO_LOGO_PATH,
  AUTONIVO_PHONE_DISPLAY,
  AUTONIVO_SHORT_NAME,
  AUTONIVO_WHATSAPP_E164,
  buildDirectWhatsAppUrl,
} from '../lib/whatsapp';

interface FooterProps {
  onOpenServiceDesk: () => void;
  onSelectService?: (serviceTitle: string) => void;
}

export function Footer({ onOpenServiceDesk, onSelectService }: FooterProps) {
  const featuredServices = AUTOMOTIVE_SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#101827] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={AUTONIVO_LOGO_PATH}
                alt={AUTONIVO_COMPANY_NAME}
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-lg object-cover bg-black border border-white/15"
              />
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-white">
                  {AUTONIVO_SHORT_NAME}
                </div>
                <div className="text-xs text-slate-400">
                  Automotive Care &amp; Fleet Maintenance
                </div>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Autonivo Mobility Solutions delivers dependable automotive maintenance,
              multi-point vehicle diagnostics, and coordinated corporate fleet care with
              direct WhatsApp booking support.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Autonivo WhatsApp"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="text-slate-400 hover:text-white transition-colors">
                  Fleet Solutions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Automotive Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((srv) => (
                <li key={srv.id}>
                  {onSelectService ? (
                    <button
                      type="button"
                      onClick={() => onSelectService(srv.title)}
                      className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {srv.title}
                    </button>
                  ) : (
                    <Link
                      to="/services"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {srv.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Service Desk Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <a
                  href={`tel:+${AUTONIVO_WHATSAPP_E164}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {AUTONIVO_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href={buildDirectWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp Desk: {AUTONIVO_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${AUTONIVO_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {AUTONIVO_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Service Hub Address Placeholder (Update with facility address)</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={onOpenServiceDesk}
              className="mt-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 text-xs font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Customer &amp; Admin Service Desk</span>
            </button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {AUTONIVO_COMPANY_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
