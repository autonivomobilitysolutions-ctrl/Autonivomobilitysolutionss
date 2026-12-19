import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import {
  AUTONIVO_ADDRESS,
  AUTONIVO_COMPANY_NAME,
  AUTONIVO_EMAIL,
  AUTONIVO_LOGO_PATH,
  AUTONIVO_PHONE_DISPLAY,
  AUTONIVO_SHORT_NAME,
  AUTONIVO_SLOGAN,
  AUTONIVO_WEBSITE,
  AUTONIVO_WHATSAPP_E164,
  buildDirectWhatsAppUrl,
} from '../lib/whatsapp';

interface FooterProps {
  onOpenServiceDesk: () => void;
  onSelectCategory?: (categoryId: string) => void;
}

export function Footer({ onOpenServiceDesk, onSelectCategory }: FooterProps) {
  const featuredCategories = SERVICE_CATEGORIES.slice(0, 6);

  return (
    <footer className="bg-[#0B0B0D] text-zinc-300 border-t-2 border-[#DC2626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={AUTONIVO_LOGO_PATH}
                alt={AUTONIVO_COMPANY_NAME}
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-lg object-cover bg-black border border-[#DC2626]/40"
              />
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-white">
                  {AUTONIVO_SHORT_NAME}
                </div>
                <div className="text-xs text-[#DC2626] font-semibold">
                  {AUTONIVO_SLOGAN}
                </div>
              </div>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Autonivo Mobility Solutions provides transparent automotive servicing, PDI
              inspections, detailing, roadside assistance, and commercial fleet care—{AUTONIVO_WEBSITE}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Autonivo WhatsApp"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#DC2626] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/autonivo?hvrq=c2ZuamYwdmIxOHA="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#DC2626] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/18ucCjsyxC/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#DC2626] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/144277036/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#DC2626] transition-colors"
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
                <Link to="/" className="text-zinc-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-zinc-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-zinc-400 hover:text-white transition-colors">
                  Master Rate Card
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="text-zinc-400 hover:text-white transition-colors">
                  Fleet Solutions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Service Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Service Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredCategories.map((cat) => (
                <li key={cat.id}>
                  {onSelectCategory ? (
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat.id)}
                      className="text-left text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {cat.index}. {cat.title}
                    </button>
                  ) : (
                    <Link
                      to="/services"
                      className="text-zinc-400 hover:text-white transition-colors"
                    >
                      {cat.index}. {cat.title}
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
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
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
                <Mail className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${AUTONIVO_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {AUTONIVO_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                <span>{AUTONIVO_ADDRESS}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={onOpenServiceDesk}
              className="mt-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 text-xs font-medium text-zinc-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Customer &amp; Admin Service Desk</span>
            </button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>
            © {new Date().getFullYear()} {AUTONIVO_COMPANY_NAME}. {AUTONIVO_SLOGAN}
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
