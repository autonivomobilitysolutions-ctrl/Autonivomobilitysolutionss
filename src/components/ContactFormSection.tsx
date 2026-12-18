import { useState, type FormEvent } from 'react';
import {
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { submitContactMessage } from '../lib/bookingService';
import {
  AUTONIVO_ADDRESS,
  AUTONIVO_COMPANY_NAME,
  AUTONIVO_EMAIL,
  AUTONIVO_PHONE_DISPLAY,
  AUTONIVO_WHATSAPP_E164,
  buildContactWhatsAppUrl,
  buildDirectWhatsAppUrl,
  triggerWhatsAppDispatch,
} from '../lib/whatsapp';

export function ContactFormSection() {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [persisted, setPersisted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (mobileNumber.replace(/[^0-9]/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 2) {
      setError('Please enter a subject.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please enter your enquiry message.');
      return;
    }

    const cleanInput = {
      name: name.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };
    const nextWaUrl = buildContactWhatsAppUrl(cleanInput);
    setWhatsappUrl(nextWaUrl);
    triggerWhatsAppDispatch(nextWaUrl);

    setSubmitting(true);
    try {
      await submitContactMessage(cleanInput);
      setPersisted(true);
      setSubmitted(true);
    } catch {
      setPersisted(false);
      setSubmitted(true);
      setError(
        'Could not deliver to Firebase right now. WhatsApp was opened directly so our team receives your message.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left 5 Columns: Business Info & Map Placeholder */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-display text-xl font-bold text-[#111114]">
              {AUTONIVO_COMPANY_NAME}
            </h3>
            <p className="text-sm text-[#52525B] mt-1">
              Direct automotive service coordination, booking support, and fleet enquiries.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Building2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#52525B]">Business Name</div>
                <div className="font-semibold text-[#111114]">
                  {AUTONIVO_COMPANY_NAME}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#52525B]">
                  Direct Service &amp; WhatsApp Line
                </div>
                <a
                  href={`tel:+${AUTONIVO_WHATSAPP_E164}`}
                  className="font-semibold text-[#111114] hover:text-[#DC2626] tabular-nums"
                >
                  {AUTONIVO_PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#52525B]">Email Address</div>
                <a
                  href={`mailto:${AUTONIVO_EMAIL}`}
                  className="font-semibold text-[#111114] hover:text-[#DC2626] break-all"
                >
                  {AUTONIVO_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#52525B]">Service Hub Address</div>
                <div className="font-medium text-[#111114] leading-relaxed">
                  {AUTONIVO_ADDRESS}
                </div>
              </div>
            </div>
          </div>

          <a
            href={buildDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp ({AUTONIVO_PHONE_DISPLAY})</span>
          </a>
        </div>

        {/* Clean Obsidian Location Card */}
        <div className="flex-1 min-h-[210px] bg-[#0B0B0D] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.22) 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400">
              HYDERABAD · UPPAL HUB
            </span>
            <MapPin className="w-4 h-4 text-[#DC2626]" />
          </div>
          <div className="relative z-10 space-y-3">
            <div className="space-y-1">
              <div className="font-display text-base font-semibold">
                Autonivo Mobility Service Location
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {AUTONIVO_ADDRESS}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(AUTONIVO_ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
              <a
                href={buildDirectWhatsAppUrl(
                  'Hello Autonivo Mobility, please share your workshop location pin on WhatsApp.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp Location Pin</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right 7 Columns: Contact Form */}
      <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
        {submitted ? (
          <div className="space-y-4 py-6">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#111114]">
              {persisted
                ? 'Message Received & Ready on WhatsApp'
                : 'Ready to Send via WhatsApp'}
            </h3>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {persisted
                ? 'Thank you for contacting Autonivo Mobility Solutions. Your enquiry has been stored in our service desk queue and formatted for WhatsApp.'
                : error}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={
                  whatsappUrl ||
                  buildDirectWhatsAppUrl(
                    `Hello Autonivo Mobility, I just sent an enquiry (${subject}) from ${name}.`,
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send on WhatsApp ({AUTONIVO_PHONE_DISPLAY})</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setSubject('');
                  setMessage('');
                }}
                className="px-4 py-2.5 rounded-lg border border-zinc-300 text-sm font-medium text-[#111114] hover:bg-zinc-50 cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <h3 className="font-display text-xl font-bold text-[#111114]">
                Send an Enquiry
              </h3>
              <p className="text-sm text-[#52525B] mt-1">
                Have a question about rate card pricing, spare parts, or fleet
                partnerships? Write to our team.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#111114] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111114] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="10-digit mobile"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] tabular-nums focus:outline-none focus:border-[#DC2626]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#111114] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111114] mb-1.5">
                  Subject *
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Service question, quote, or feedback"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111114] mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can Autonivo Mobility help you?"
                className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B0B0D] hover:bg-[#1F1F24] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <span>Send Enquiry</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
