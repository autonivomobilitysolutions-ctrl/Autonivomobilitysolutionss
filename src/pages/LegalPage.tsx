import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AUTONIVO_COMPANY_NAME, AUTONIVO_EMAIL, AUTONIVO_PHONE_DISPLAY } from '../lib/whatsapp';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-[#F5F7FA] py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-6">
          <h1 className="font-display text-3xl font-bold text-[#101827]">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>

          {isPrivacy ? (
            <div className="space-y-4 text-sm text-[#4B5565] leading-relaxed">
              <p>
                {AUTONIVO_COMPANY_NAME} respects your privacy and handles personal and
                vehicle details solely for scheduling automotive maintenance, inspection
                coordination, and customer support.
              </p>
              <h2 className="font-display text-base font-bold text-[#101827] pt-2">
                Information We Collect
              </h2>
              <p>
                When you submit a service booking, fleet consultation, or contact form, we
                collect your name, mobile number, email address, vehicle make/model,
                registration number, and service preferences.
              </p>
              <h2 className="font-display text-base font-bold text-[#101827] pt-2">
                How Information Is Used
              </h2>
              <p>
                Submitted details are stored securely in our Firebase service queue and
                formatted for optional WhatsApp dispatch ({AUTONIVO_PHONE_DISPLAY}) so our
                coordinators can confirm your appointment and service scope.
              </p>
              <h2 className="font-display text-base font-bold text-[#101827] pt-2">
                Contact Regarding Data
              </h2>
              <p>
                To request updates or deletion of your booking records, contact{' '}
                <a
                  href={`mailto:${AUTONIVO_EMAIL}`}
                  className="text-[#2563EB] hover:underline"
                >
                  {AUTONIVO_EMAIL}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-[#4B5565] leading-relaxed">
              <p>
                These Terms and Conditions govern service enquiries, appointment requests,
                and fleet maintenance consultations submitted through the{' '}
                {AUTONIVO_COMPANY_NAME} website.
              </p>
              <h2 className="font-display text-base font-bold text-[#101827] pt-2">
                Service Bookings &amp; Inspection Scope
              </h2>
              <p>
                Online booking submissions represent an appointment request. Final service
                scope, parts availability, and turnaround timelines are confirmed after
                vehicle inspection and mutual approval with the customer.
              </p>
              <h2 className="font-display text-base font-bold text-[#101827] pt-2">
                Customer Responsibilities
              </h2>
              <p>
                Please ensure accurate vehicle registration details, contact numbers, and
                removal of personal valuables prior to workshop drop-off or doorstep
                pickup.
              </p>
              <h2 className="font-display text-base font-bold text-[#101827] pt-2">
                Support &amp; Inquiries
              </h2>
              <p>
                For booking modifications or cancellations, reach us at{' '}
                {AUTONIVO_PHONE_DISPLAY} or {AUTONIVO_EMAIL}.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
