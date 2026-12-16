import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MapPin,
  MessageCircle,
  Plus,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { VEHICLE_BRANDS } from '../data/brandContent';
import { AUTOMOTIVE_SERVICES } from '../data/services';
import {
  submitServiceBooking,
  type FuelType,
  type ServiceMode,
  type TimeSlot,
  type UrgencyLevel,
} from '../lib/bookingService';
import {
  AUTONIVO_PHONE_DISPLAY,
  buildBookingWhatsAppUrl,
  triggerWhatsAppDispatch,
} from '../lib/whatsapp';

interface ServiceBookingFormProps {
  preselectedService?: string;
  preselectedMode?: ServiceMode;
  onOpenServiceDesk?: () => void;
}

interface FormErrors {
  customerName?: string;
  mobileNumber?: string;
  email?: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  registrationNumber?: string;
  requiredService?: string;
  preferredDate?: string;
  pickupAddress?: string;
  additionalMessage?: string;
}

const FUEL_TYPES: FuelType[] = [
  'Petrol',
  'Diesel',
  'CNG',
  'Hybrid',
  'Electric (EV)',
];

const SERVICE_MODES: ServiceMode[] = [
  'Workshop Drop-Off',
  'Doorstep Pickup & Drop',
  'On-Site Inspection',
];

const TIME_SLOTS: TimeSlot[] = [
  '09:00 AM - 11:00 AM',
  '11:00 AM - 01:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
];

const URGENCY_LEVELS: UrgencyLevel[] = [
  'Standard Scheduled',
  'Priority Same-Day',
  'Breakdown Assistance',
];

const QUICK_ADDONS = [
  'AC Gas & Cooling Check',
  '3D Wheel Alignment',
  'Battery Load Test',
  'Interior Sanitization',
  'Brake Pad Inspection',
];

function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function ServiceBookingForm({
  preselectedService,
  preselectedMode,
  onOpenServiceDesk,
}: ServiceBookingFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleBrand, setVehicleBrand] = useState('Hyundai');
  const [customBrand, setCustomBrand] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [fuelType, setFuelType] = useState<FuelType>('Petrol');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [requiredService, setRequiredService] = useState(
    preselectedService || AUTOMOTIVE_SERVICES[0].title,
  );
  const [additionalServices, setAdditionalServices] = useState<string[]>([]);
  const [serviceMode, setServiceMode] = useState<ServiceMode>('Workshop Drop-Off');
  const [pickupAddress, setPickupAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayDateString());
  const [preferredSlot, setPreferredSlot] = useState<TimeSlot>('11:00 AM - 01:00 PM');
  const [urgency, setUrgency] = useState<UrgencyLevel>('Standard Scheduled');
  const [additionalMessage, setAdditionalMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const [confirmedState, setConfirmedState] = useState<{
    bookingRef: string;
    persistedToFirebase: boolean;
    whatsappUrl: string;
    summaryText: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setRequiredService(preselectedService);
      setConfirmedState(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedMode) {
      setServiceMode(preselectedMode);
    }
  }, [preselectedMode]);

  const effectiveBrand =
    vehicleBrand === 'Other' ? customBrand.trim() : vehicleBrand;

  const toggleAddon = (addon: string) => {
    setAdditionalServices((prev) =>
      prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon],
    );
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }
    const cleanPhone = mobileNumber.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (effectiveBrand.length < 2) {
      nextErrors.vehicleBrand = 'Select or enter your vehicle brand.';
    }
    if (vehicleModel.trim().length < 1) {
      nextErrors.vehicleModel = 'Enter your vehicle model (e.g., Creta, Swift, City).';
    }
    const cleanReg = registrationNumber.trim().toUpperCase();
    if (!/^[A-Z0-9\-\s]{4,20}$/.test(cleanReg)) {
      nextErrors.registrationNumber = 'Enter a valid registration plate (e.g., TS09AB1234).';
    }
    if (!requiredService) {
      nextErrors.requiredService = 'Please select a required automotive service.';
    }
    if (!preferredDate || preferredDate < getTodayDateString()) {
      nextErrors.preferredDate = 'Select today or an upcoming preferred date.';
    }
    if (serviceMode === 'Doorstep Pickup & Drop' && pickupAddress.trim().length < 8) {
      nextErrors.pickupAddress = 'Please enter your pickup address for doorstep collection.';
    }
    if (additionalMessage.trim().length > 1000) {
      nextErrors.additionalMessage = 'Message must stay under 1,000 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const payload = {
      customerName: customerName.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      vehicleBrand: effectiveBrand,
      vehicleModel: vehicleModel.trim(),
      fuelType,
      registrationNumber: registrationNumber.trim().toUpperCase(),
      requiredService,
      additionalServices,
      serviceMode,
      pickupAddress:
        serviceMode === 'Doorstep Pickup & Drop' ? pickupAddress.trim() : '',
      preferredDate,
      preferredSlot,
      urgency,
      additionalMessage: additionalMessage.trim(),
    };

    try {
      const result = await submitServiceBooking(payload);
      const whatsappUrl = buildBookingWhatsAppUrl({
        bookingRef: result.bookingRef,
        ...payload,
      });

      const summaryText = `Booking Ref: ${result.bookingRef} | ${payload.vehicleBrand} ${payload.vehicleModel} (${payload.registrationNumber}) | ${payload.requiredService} on ${payload.preferredDate} (${payload.preferredSlot})`;

      setConfirmedState({
        bookingRef: result.bookingRef,
        persistedToFirebase: result.persistedToFirebase,
        whatsappUrl,
        summaryText,
      });
      triggerWhatsAppDispatch(whatsappUrl);
    } catch (err) {
      const fallbackRef = `ANV-${Date.now().toString(36).slice(-5).toUpperCase()}`;
      const fallbackUrl = buildBookingWhatsAppUrl({
        bookingRef: fallbackRef,
        ...payload,
      });
      setSubmitError(
        err instanceof Error && err.message.includes('offline')
          ? 'Database connection is currently offline, so your booking was not stored in Firebase. Opening WhatsApp so your booking reaches our desk directly.'
          : 'Could not store your booking in the Firebase database right now. Your details were NOT falsely saved—opening WhatsApp so your booking reaches our desk directly.',
      );
      setConfirmedState({
        bookingRef: fallbackRef,
        persistedToFirebase: false,
        whatsappUrl: fallbackUrl,
        summaryText: `${payload.vehicleBrand} ${payload.vehicleModel} (${payload.registrationNumber}) — ${payload.requiredService}`,
      });
      triggerWhatsAppDispatch(fallbackUrl);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!confirmedState) return;
    try {
      await navigator.clipboard.writeText(
        decodeURIComponent(confirmedState.whatsappUrl.split('text=')[1] || ''),
      );
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleReset = () => {
    setConfirmedState(null);
    setSubmitError(null);
    setErrors({});
    setAdditionalServices([]);
    setAdditionalMessage('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left 8 Columns: Interactive Advanced Booking Form or Confirmation */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        {confirmedState ? (
          <div className="space-y-6">
            <div
              className={`p-5 rounded-xl border ${
                confirmedState.persistedToFirebase
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {confirmedState.persistedToFirebase ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-lg font-bold text-[#101827]">
                      {confirmedState.persistedToFirebase
                        ? 'Service Booking Recorded'
                        : 'Database Sync Unavailable — Ready for WhatsApp'}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                      REF: {confirmedState.bookingRef}
                    </span>
                  </div>
                  <p className="text-sm text-[#4B5565]">
                    {confirmedState.persistedToFirebase
                      ? 'Your booking details have been stored in Autonivo Mobility’s Firebase service queue. Click below to send your pre-filled booking card directly to our WhatsApp desk for immediate slot confirmation.'
                      : submitError}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-3">
              <div className="text-xs font-semibold text-[#4B5565]">
                Booking Dispatch Summary
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-[#4B5565]">Customer: </span>
                  <span className="font-semibold text-[#101827]">{customerName}</span>
                </div>
                <div>
                  <span className="text-[#4B5565]">Mobile: </span>
                  <span className="font-semibold text-[#101827] tabular-nums">
                    {mobileNumber}
                  </span>
                </div>
                <div>
                  <span className="text-[#4B5565]">Vehicle: </span>
                  <span className="font-semibold text-[#101827]">
                    {effectiveBrand} {vehicleModel} ({fuelType})
                  </span>
                </div>
                <div>
                  <span className="text-[#4B5565]">Plate: </span>
                  <span className="font-mono font-semibold text-[#101827]">
                    {registrationNumber.toUpperCase()}
                  </span>
                </div>
                <div>
                  <span className="text-[#4B5565]">Service: </span>
                  <span className="font-semibold text-[#101827]">
                    {requiredService}
                  </span>
                </div>
                <div>
                  <span className="text-[#4B5565]">Schedule: </span>
                  <span className="font-semibold text-[#101827] tabular-nums">
                    {preferredDate} · {preferredSlot}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={confirmedState.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Booking to WhatsApp ({AUTONIVO_PHONE_DISPLAY})</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg border border-slate-300 text-sm font-medium text-[#101827] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copiedMsg ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
              >
                Book Another Vehicle
              </button>
              {onOpenServiceDesk && (
                <button
                  type="button"
                  onClick={onOpenServiceDesk}
                  className="text-sm font-medium text-[#4B5565] hover:text-[#101827] cursor-pointer"
                >
                  View My Bookings
                </button>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-7">
            {/* Step 1: Service Mode & Priority */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-[#101827]">
                  01. Service Mode &amp; Priority
                </h3>
                <span className="text-xs text-[#4B5565]">
                  Direct WhatsApp dispatch enabled
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SERVICE_MODES.map((mode) => {
                  const active = serviceMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setServiceMode(mode)}
                      className={`px-3.5 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#101827] border-[#101827] text-white'
                          : 'bg-[#F5F7FA] border-slate-200 text-[#172033] hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-semibold">{mode}</div>
                    </button>
                  );
                })}
              </div>

              {serviceMode === 'Doorstep Pickup & Drop' && (
                <div>
                  <label
                    htmlFor="pickupAddress"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Doorstep Pickup Address *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      id="pickupAddress"
                      type="text"
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      placeholder="Apartment, street, landmark, and area"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  {errors.pickupAddress && (
                    <p className="mt-1 text-xs text-red-600">{errors.pickupAddress}</p>
                  )}
                </div>
              )}
            </div>

            {/* Step 2: Customer Information */}
            <div className="space-y-4 pt-5 border-t border-slate-200">
              <h3 className="font-display text-base font-bold text-[#101827]">
                02. Customer Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-red-600">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] tabular-nums focus:outline-none focus:border-[#2563EB]"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1 text-xs text-red-600">{errors.mobileNumber}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bookingEmail"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="bookingEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Step 3: Vehicle Information */}
            <div className="space-y-4 pt-5 border-t border-slate-200">
              <h3 className="font-display text-base font-bold text-[#101827]">
                03. Vehicle Profile
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="vehicleBrand"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Vehicle Brand *
                  </label>
                  <select
                    id="vehicleBrand"
                    value={vehicleBrand}
                    onChange={(e) => setVehicleBrand(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] bg-white focus:outline-none focus:border-[#2563EB]"
                  >
                    {VEHICLE_BRANDS.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                  {vehicleBrand === 'Other' && (
                    <input
                      type="text"
                      value={customBrand}
                      onChange={(e) => setCustomBrand(e.target.value)}
                      placeholder="Enter vehicle make"
                      className="mt-2 w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
                    />
                  )}
                  {errors.vehicleBrand && (
                    <p className="mt-1 text-xs text-red-600">{errors.vehicleBrand}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vehicleModel"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Vehicle Model *
                  </label>
                  <input
                    id="vehicleModel"
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="e.g., Creta SX, City, Harrier"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
                  />
                  {errors.vehicleModel && (
                    <p className="mt-1 text-xs text-red-600">{errors.vehicleModel}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="registrationNumber"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Registration Number *
                  </label>
                  <input
                    id="registrationNumber"
                    type="text"
                    value={registrationNumber}
                    onChange={(e) =>
                      setRegistrationNumber(e.target.value.toUpperCase())
                    }
                    placeholder="TS09AB1234"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm uppercase text-[#101827] focus:outline-none focus:border-[#2563EB]"
                  />
                  {errors.registrationNumber && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.registrationNumber}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#172033] mb-2">
                  Fuel / Powertrain Type
                </span>
                <div className="flex flex-wrap gap-2">
                  {FUEL_TYPES.map((fuel) => (
                    <button
                      key={fuel}
                      type="button"
                      onClick={() => setFuelType(fuel)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        fuelType === fuel
                          ? 'bg-[#2563EB] border-[#2563EB] text-white'
                          : 'bg-white border-slate-200 text-[#4B5565] hover:border-slate-300 hover:text-[#101827]'
                      }`}
                    >
                      {fuel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Service Selection & Scheduling */}
            <div className="space-y-4 pt-5 border-t border-slate-200">
              <h3 className="font-display text-base font-bold text-[#101827]">
                04. Service Selection &amp; Schedule
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="requiredService"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Required Service *
                  </label>
                  <select
                    id="requiredService"
                    value={requiredService}
                    onChange={(e) => setRequiredService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] bg-white focus:outline-none focus:border-[#2563EB]"
                  >
                    {AUTOMOTIVE_SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.index}. {srv.title}
                      </option>
                    ))}
                  </select>
                  {errors.requiredService && (
                    <p className="mt-1 text-xs text-red-600">{errors.requiredService}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="urgencyLevel"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Urgency / Priority
                  </label>
                  <select
                    id="urgencyLevel"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] bg-white focus:outline-none focus:border-[#2563EB]"
                  >
                    {URGENCY_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#172033] mb-2">
                  Optional Add-On Checks
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_ADDONS.map((addon) => {
                    const selected = additionalServices.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        onClick={() => toggleAddon(addon)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#101827] border-[#101827] text-white'
                            : 'bg-[#F5F7FA] border-slate-200 text-[#4B5565] hover:border-slate-300'
                        }`}
                      >
                        {selected ? (
                          <Check className="w-3.5 h-3.5 text-[#60A5FA]" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                        <span>{addon}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={getTodayDateString()}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] tabular-nums focus:outline-none focus:border-[#2563EB]"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredSlot"
                    className="block text-xs font-semibold text-[#172033] mb-1.5"
                  >
                    Preferred Time Slot *
                  </label>
                  <select
                    id="preferredSlot"
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value as TimeSlot)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] bg-white tabular-nums focus:outline-none focus:border-[#2563EB]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="additionalMessage"
                  className="block text-xs font-semibold text-[#172033] mb-1.5"
                >
                  Additional Message or Vehicle Symptoms
                </label>
                <textarea
                  id="additionalMessage"
                  rows={3}
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  placeholder="Describe any noise, warning lights, mileage, or specific request..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
                />
                {errors.additionalMessage && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.additionalMessage}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#4B5565]">
                Submitting stores your booking in Firebase and prepares an instant WhatsApp
                message to {AUTONIVO_PHONE_DISPLAY}.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Confirming Booking...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Booking &amp; Send via WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Right 4 Columns: Live Booking Summary & WhatsApp Desk */}
      <aside className="lg:col-span-4 space-y-5">
        <div className="bg-[#101827] text-white rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-400">
              Live Booking Summary
            </div>
            <h3 className="font-display text-lg font-bold">
              Autonivo Service Dispatch
            </h3>
          </div>

          <div className="space-y-3.5 pt-3 border-t border-white/10 text-sm">
            <div className="flex items-start gap-3">
              <Car className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-400">Vehicle</div>
                <div className="font-medium text-white">
                  {effectiveBrand || 'Brand'}{' '}
                  {vehicleModel.trim() || 'Model'} · {fuelType}
                </div>
                {registrationNumber && (
                  <div className="font-mono text-xs text-slate-300 mt-0.5">
                    {registrationNumber}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Wrench className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-400">Primary Service</div>
                <div className="font-medium text-white">{requiredService}</div>
                {additionalServices.length > 0 && (
                  <div className="text-xs text-slate-300 mt-1">
                    + {additionalServices.join(', ')}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-400">Appointment Window</div>
                <div className="font-medium text-white tabular-nums">
                  {preferredDate || 'Select date'}
                </div>
                <div className="text-xs text-slate-300 tabular-nums">
                  {preferredSlot}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-400">Mode &amp; Priority</div>
                <div className="font-medium text-white">{serviceMode}</div>
                <div className="text-xs text-slate-300">{urgency}</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-xs text-emerald-300 font-medium">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Receiver: {AUTONIVO_PHONE_DISPLAY}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Once confirmed, your booking details can be transmitted immediately to our
              official WhatsApp service desk for faster bay assignment.
            </p>
          </div>
        </div>

        {onOpenServiceDesk && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#101827]">
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>Track Existing Bookings</span>
            </div>
            <p className="text-xs text-[#4B5565] leading-relaxed">
              Signed-in customers can view booking status updates directly from our
              Firebase Service Desk.
            </p>
            <button
              type="button"
              onClick={onOpenServiceDesk}
              className="w-full py-2.5 px-4 rounded-lg border border-slate-300 text-xs font-semibold text-[#101827] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Open Customer &amp; Admin Desk
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
