import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  AUTONIVO_COMPANY_NAME,
  AUTONIVO_EMAIL,
  AUTONIVO_PHONE_DISPLAY,
} from '../lib/whatsapp';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-[#F6F6F8] py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white border border-zinc-200 rounded-2xl p-8 sm:p-10 space-y-6">
          <h1 className="font-display text-3xl font-bold text-[#111114]">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>

          {isPrivacy ? (
            <div className="space-y-4 text-sm text-zinc-600 leading-relaxed">
              <p>
                {AUTONIVO_COMPANY_NAME} respects your privacy and handles personal and
                vehicle details solely for scheduling automotive maintenance, inspection
                coordination, and customer support.
              </p>
              <h2 className="font-display text-base font-bold text-[#111114] pt-2">
                Information We Collect
              </h2>
              <p>
                When you submit a service booking, fleet consultation, or contact form, we
                collect your name, mobile number, email address, vehicle make/model,
                registration number, and selected service items.
              </p>
              <h2 className="font-display text-base font-bold text-[#111114] pt-2">
                How Information Is Used
              </h2>
              <p>
                Submitted details are stored securely in our Firebase service queue and
                formatted for direct WhatsApp dispatch ({AUTONIVO_PHONE_DISPLAY}) so our
                coordinators can confirm your appointment and service scope.
              </p>
              <h2 className="font-display text-base font-bold text-[#111114] pt-2">
                Contact Regarding Data
              </h2>
              <p>
                To request updates or deletion of your booking records, contact{' '}
                <a
                  href={`mailto:${AUTONIVO_EMAIL}`}
                  className="text-[#DC2626] hover:underline"
                >
                  {AUTONIVO_EMAIL}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-zinc-600 leading-relaxed">
              <p>
                These Terms and Conditions govern service enquiries, appointment requests,
                and fleet maintenance consultations submitted through the{' '}
                {AUTONIVO_COMPANY_NAME} website.
              </p>
              <h2 className="font-display text-base font-bold text-[#111114] pt-2">
                Pricing Basis &amp; GST
              </h2>
              <p>
                All prices listed on our website and Master Service Rate Card are
                indicative starting prices in INR, exclusive of applicable GST. Final
                pricing depends on vehicle make, model, variant, age, condition, and
                location.
              </p>
              <h2 className="font-display text-base font-bold text-[#111114] pt-2">
                Parts, Inspections &amp; Approvals
              </h2>
              <p>
                Unless included in a confirmed package, spare parts, oils, filters, and
                consumables are billed additionally. Services marked &ldquo;On
                inspection&rdquo; require vehicle assessment prior to final quotation, and
                any additional work requires customer approval before execution.
              </p>
              <h2 className="font-display text-base font-bold text-[#111114] pt-2">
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
