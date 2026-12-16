import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import {
  submitFleetEnquiry,
  type FleetFrequencyOption,
  type FleetSizeOption,
} from '../lib/bookingService';
import {
  AUTONIVO_PHONE_DISPLAY,
  buildFleetWhatsAppUrl,
  triggerWhatsAppDispatch,
} from '../lib/whatsapp';

const FLEET_SIZES: FleetSizeOption[] = [
  '2-5 Vehicles',
  '6-15 Vehicles',
  '16-50 Vehicles',
  '50+ Vehicles',
];

const FLEET_FREQUENCIES: FleetFrequencyOption[] = [
  'Monthly Scheduled',
  'Quarterly Preventive',
  'On-Demand & Breakdown',
  'Annual Contract',
];

export function FleetConsultationForm() {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [fleetSize, setFleetSize] = useState<FleetSizeOption>('6-15 Vehicles');
  const [vehicleCategories, setVehicleCategories] = useState('');
  const [serviceFrequency, setServiceFrequency] =
    useState<FleetFrequencyOption>('Monthly Scheduled');
  const [message, setMessage] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    enquiryRef: string;
    whatsappUrl: string;
    persisted: boolean;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (companyName.trim().length < 2) {
      setError('Please enter your company or organization name.');
      return;
    }
    if (contactPerson.trim().length < 2) {
      setError('Please enter the primary contact person name.');
      return;
    }
    if (mobileNumber.replace(/[^0-9]/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (vehicleCategories.trim().length < 2) {
      setError('Please specify the types of vehicles in your fleet.');
      return;
    }

    setSubmitting(true);
    const input = {
      companyName: companyName.trim(),
      contactPerson: contactPerson.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      fleetSize,
      vehicleCategories: vehicleCategories.trim(),
      serviceFrequency,
      message: message.trim(),
    };

    try {
      const res = await submitFleetEnquiry(input);
      const whatsappUrl = buildFleetWhatsAppUrl({
        enquiryRef: res.enquiryRef,
        ...input,
      });
      setSubmittedResult({
        enquiryRef: res.enquiryRef,
        persisted: true,
        whatsappUrl,
      });
      triggerWhatsAppDispatch(whatsappUrl);
    } catch {
      const fallbackRef = `FLT-${Date.now().toString(36).slice(-5).toUpperCase()}`;
      const fallbackUrl = buildFleetWhatsAppUrl({
        enquiryRef: fallbackRef,
        ...input,
      });
      setSubmittedResult({
        enquiryRef: fallbackRef,
        persisted: false,
        whatsappUrl: fallbackUrl,
      });
      triggerWhatsAppDispatch(fallbackUrl);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedResult) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-lg font-bold text-[#101827]">
              {submittedResult.persisted
                ? 'Fleet Consultation Request Saved'
                : 'Ready to Send via WhatsApp'}
            </h3>
            <p className="text-sm text-[#4B5565] mt-1">
              Reference <span className="font-mono font-semibold">{submittedResult.enquiryRef}</span>{' '}
              for {companyName} ({fleetSize}).
            </p>
          </div>
        </div>
        <a
          href={submittedResult.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send Fleet Request on WhatsApp ({AUTONIVO_PHONE_DISPLAY})</span>
        </a>
        <button
          type="button"
          onClick={() => setSubmittedResult(null)}
          className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
        >
          Submit another fleet enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-display text-xl font-bold text-[#101827]">
          Request a Fleet Consultation
        </h3>
        <p className="text-sm text-[#4B5565] mt-1">
          Share your fleet profile for tailored maintenance scheduling and corporate support.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5">
            Company Name *
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Organization or business name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5">
            Contact Person *
          </label>
          <input
            type="text"
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder="Fleet manager or coordinator"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5">
            Mobile Number *
          </label>
          <input
            type="tel"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] tabular-nums focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5">
            Business Email *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="fleet@company.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5">
            Fleet Size *
          </label>
          <select
            value={fleetSize}
            onChange={(e) => setFleetSize(e.target.value as FleetSizeOption)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] bg-white focus:outline-none focus:border-[#2563EB]"
          >
            {FLEET_SIZES.map((sz) => (
              <option key={sz} value={sz}>
                {sz}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5">
            Service Cadence *
          </label>
          <select
            value={serviceFrequency}
            onChange={(e) =>
              setServiceFrequency(e.target.value as FleetFrequencyOption)
            }
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] bg-white focus:outline-none focus:border-[#2563EB]"
          >
            {FLEET_FREQUENCIES.map((freq) => (
              <option key={freq} value={freq}>
                {freq}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#172033] mb-1.5">
          Vehicle Categories *
        </label>
        <input
          type="text"
          value={vehicleCategories}
          onChange={(e) => setVehicleCategories(e.target.value)}
          placeholder="e.g., Executive Sedans, Compact SUVs, Light Commercial Vans"
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#172033] mb-1.5">
          Additional Fleet Requirements
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Operating locations, preferred turnaround windows, or inspection needs"
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Request...</span>
          </>
        ) : (
          <span>Request a Fleet Consultation</span>
        )}
      </button>
    </form>
  );
}
