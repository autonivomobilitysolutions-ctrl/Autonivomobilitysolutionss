import { useEffect, useMemo, useState, type FormEvent } from 'react';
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
  ShieldCheck,
  Trash2,
  Wrench,
} from 'lucide-react';
import { VEHICLE_BRANDS } from '../data/brandContent';
import {
  ALL_RATE_CARD_SERVICES,
  SERVICE_CATEGORIES,
  VEHICLE_SEGMENTS,
  formatInr,
  getServicePriceForSegment,
  type VehicleSegment,
} from '../data/services';
import {
  generateReference,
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
  activeCategoryId: string;
  onChangeActiveCategoryId: (catId: string) => void;
  vehicleSegment: VehicleSegment;
  onChangeVehicleSegment: (seg: VehicleSegment) => void;
  selectedServiceIds: string[];
  onToggleServiceId: (serviceId: string) => void;
  onClearSelectedServices: () => void;
  preselectedMode?: ServiceMode;
  onOpenServiceDesk?: () => void;
}

interface FormErrors {
  selectedServices?: string;
  customerName?: string;
  mobileNumber?: string;
  email?: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  registrationNumber?: string;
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

function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function ServiceBookingForm({
  activeCategoryId,
  onChangeActiveCategoryId,
  vehicleSegment,
  onChangeVehicleSegment,
  selectedServiceIds,
  onToggleServiceId,
  onClearSelectedServices,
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
    selectedCount: number;
    estimatedTotalLabel: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedMode) {
      setServiceMode(preselectedMode);
    }
  }, [preselectedMode]);

  const activeCategory = useMemo(
    () =>
      SERVICE_CATEGORIES.find((c) => c.id === activeCategoryId) ||
      SERVICE_CATEGORIES[0],
    [activeCategoryId],
  );

  const selectedItems = useMemo(() => {
    return selectedServiceIds
      .map((id) => ALL_RATE_CARD_SERVICES.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((srv) => {
        const price = getServicePriceForSegment(srv, vehicleSegment);
        return {
          ...srv,
          computedPriceLabel: price.label,
          numericInr: price.numericInr,
        };
      });
  }, [selectedServiceIds, vehicleSegment]);

  const estimateSummary = useMemo(() => {
    if (selectedItems.length === 0) {
      return { label: 'Select at least 1 service', numericSum: 0, hasInspectionItem: false };
    }
    let sum = 0;
    let hasInspection = false;
    for (const item of selectedItems) {
      if (typeof item.numericInr === 'number') {
        sum += item.numericInr;
      } else {
        hasInspection = true;
      }
    }
    if (sum > 0 && hasInspection) {
      return {
        label: `${formatInr(sum)} + inspection items`,
        numericSum: sum,
        hasInspectionItem: true,
      };
    }
    if (sum > 0) {
      return {
        label: formatInr(sum),
        numericSum: sum,
        hasInspectionItem: false,
      };
    }
    return {
      label: 'On inspection / Quote',
      numericSum: 0,
      hasInspectionItem: true,
    };
  }, [selectedItems]);

  const effectiveBrand =
    vehicleBrand === 'Other' ? customBrand.trim() : vehicleBrand;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (selectedItems.length === 0) {
      nextErrors.selectedServices =
        'Please tick at least one service from the categories above.';
    }
    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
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
      nextErrors.vehicleModel = 'Enter your vehicle model (e.g., Swift, Creta, City).';
    }
    const cleanReg = registrationNumber.trim().toUpperCase();
    if (!/^[A-Z0-9\-\s]{4,20}$/.test(cleanReg)) {
      nextErrors.registrationNumber = 'Enter a valid plate number (e.g., TS09AB1234).';
    }
    if (!preferredDate || preferredDate < getTodayDateString()) {
      nextErrors.preferredDate = 'Select today or an upcoming date.';
    }
    if (serviceMode === 'Doorstep Pickup & Drop' && pickupAddress.trim().length < 8) {
      nextErrors.pickupAddress = 'Please enter your pickup address.';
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

    const bookingRef = generateReference('ANV');
    const selectedServiceLines = selectedItems.map((item) => ({
      categoryTitle: item.categoryTitle,
      name: item.name,
      priceLabel: item.computedPriceLabel,
    }));

    const primarySummary =
      selectedItems.length === 1
        ? selectedItems[0].name
        : `${selectedItems[0].name} (+${selectedItems.length - 1} more)`;

    const firestorePayload = {
      customerName: customerName.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      vehicleSegment,
      vehicleBrand: effectiveBrand,
      vehicleModel: vehicleModel.trim(),
      fuelType,
      registrationNumber: registrationNumber.trim().toUpperCase(),
      requiredService: primarySummary.slice(0, 120),
      additionalServices: selectedItems
        .slice(0, 30)
        .map((s) => `${s.categoryTitle}: ${s.name} (${s.computedPriceLabel})`.slice(0, 120)),
      estimatedTotalLabel: estimateSummary.label,
      serviceMode,
      pickupAddress:
        serviceMode === 'Doorstep Pickup & Drop' ? pickupAddress.trim() : '',
      preferredDate,
      preferredSlot,
      urgency,
      additionalMessage: additionalMessage.trim(),
    };

    const whatsappUrl = buildBookingWhatsAppUrl({
      bookingRef,
      customerName: firestorePayload.customerName,
      mobileNumber: firestorePayload.mobileNumber,
      email: firestorePayload.email,
      vehicleSegment,
      vehicleBrand: firestorePayload.vehicleBrand,
      vehicleModel: firestorePayload.vehicleModel,
      fuelType,
      registrationNumber: firestorePayload.registrationNumber,
      selectedServices: selectedServiceLines,
      estimatedTotalLabel: estimateSummary.label,
      serviceMode,
      pickupAddress: firestorePayload.pickupAddress,
      preferredDate,
      preferredSlot,
      urgency,
      additionalMessage: firestorePayload.additionalMessage,
    });

    // Trigger synchronously inside submit gesture so browsers do not block WhatsApp
    triggerWhatsAppDispatch(whatsappUrl);

    try {
      const result = await submitServiceBooking(firestorePayload, bookingRef);
      setConfirmedState({
        bookingRef: result.bookingRef,
        persistedToFirebase: result.persistedToFirebase,
        whatsappUrl,
        selectedCount: selectedItems.length,
        estimatedTotalLabel: estimateSummary.label,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message.includes('offline')
          ? 'Database is currently offline, so your booking was not stored in Firebase. WhatsApp was opened with all your selected services—tap below to send again if needed.'
          : 'Could not save to Firebase right now. Your details were NOT falsely marked saved—WhatsApp was opened directly so our desk receives your booking.',
      );
      setConfirmedState({
        bookingRef,
        persistedToFirebase: false,
        whatsappUrl,
        selectedCount: selectedItems.length,
        estimatedTotalLabel: estimateSummary.label,
      });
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
      // Clipboard ignored
    }
  };

  const handleBookAnother = () => {
    setConfirmedState(null);
    setSubmitError(null);
    setErrors({});
    onClearSelectedServices();
    setAdditionalMessage('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left 8 Columns: Simple Guided 3-Step Booking Builder */}
      <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-2xl p-5 sm:p-8">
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
                    <h3 className="font-display text-lg font-bold text-[#111114]">
                      {confirmedState.persistedToFirebase
                        ? 'Booking Confirmed & Ready on WhatsApp'
                        : 'WhatsApp Ready — Database Sync Unavailable'}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums">
                      REF: {confirmedState.bookingRef}
                    </span>
                  </div>
                  <p className="text-sm text-[#52525B]">
                    {confirmedState.persistedToFirebase
                      ? `Your ${confirmedState.selectedCount} selected service(s) have been saved to Autonivo Mobility. WhatsApp (+91 9014558576) was opened with your complete booking card—tap below if you need to re-open it.`
                      : submitError}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F6F6F8] border border-zinc-200 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#52525B]">
                <span>Selected Services ({selectedItems.length})</span>
                <span className="font-mono text-[#111114] tabular-nums">
                  Indicative Total: {confirmedState.estimatedTotalLabel}
                </span>
              </div>
              <ul className="space-y-1.5 text-sm">
                {selectedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 text-[#111114]"
                  >
                    <span>
                      <span className="text-[#52525B]">[{item.categoryTitle}]</span>{' '}
                      {item.name}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums shrink-0">
                      {item.computedPriceLabel}
                    </span>
                  </li>
                ))}
              </ul>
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
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg border border-zinc-300 text-sm font-medium text-[#111114] hover:bg-zinc-50 transition-colors cursor-pointer"
              >
                {copiedMsg ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Details</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-zinc-200 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBookAnother}
                className="text-sm font-semibold text-[#DC2626] hover:text-[#B91C1C] cursor-pointer"
              >
                Book Another Vehicle
              </button>
              {onOpenServiceDesk && (
                <button
                  type="button"
                  onClick={onOpenServiceDesk}
                  className="text-sm font-medium text-[#52525B] hover:text-[#111114] cursor-pointer"
                >
                  View My Bookings
                </button>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {/* STEP 1: VEHICLE TYPE */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#111114]">
                  Step 1. Select Your Vehicle Type
                </h3>
                <span className="text-xs text-[#52525B]">
                  Updates exact INR rates automatically
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {VEHICLE_SEGMENTS.map((seg) => {
                  const active = vehicleSegment === seg;
                  return (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => onChangeVehicleSegment(seg)}
                      className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B0B0D] border-[#0B0B0D] text-white'
                          : 'bg-[#F6F6F8] border-zinc-200 text-[#111114] hover:border-zinc-300'
                      }`}
                    >
                      {seg}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: TICK SERVICES ACROSS THE 10 CATEGORIES */}
            <div className="space-y-4 pt-6 border-t border-zinc-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[#111114]">
                    Step 2. Tick the Services You Need
                  </h3>
                  <p className="text-xs text-[#52525B] mt-0.5">
                    Pick any category below and tick one or multiple services.
                  </p>
                </div>
                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearSelectedServices}
                    className="text-xs font-semibold text-[#DC2626] hover:underline cursor-pointer"
                  >
                    Clear All ({selectedItems.length})
                  </button>
                )}
              </div>

              {errors.selectedServices && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                  {errors.selectedServices}
                </div>
              )}

              {/* Category Tabs + Tick Checklist */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* 10 Category Selector List */}
                <div className="md:col-span-5 space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const isActive = cat.id === activeCategory.id;
                    const countInCat = cat.services.filter((s) =>
                      selectedServiceIds.includes(s.id),
                    ).length;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onChangeActiveCategoryId(cat.id)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#0B0B0D] border-[#0B0B0D] text-white'
                            : 'bg-[#F6F6F8] border-zinc-200 text-[#111114] hover:border-zinc-300'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">
                            <span
                              className={`font-mono mr-1.5 ${
                                isActive ? 'text-[#DC2626]' : 'text-[#52525B]'
                              }`}
                            >
                              {cat.index}
                            </span>
                            {cat.title}
                          </div>
                        </div>
                        {countInCat > 0 && (
                          <span className="font-mono text-[11px] font-bold text-white bg-[#DC2626] px-1.5 py-0.5 rounded shrink-0 tabular-nums">
                            {countInCat}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Tick-Mark Services inside Active Category */}
                <div className="md:col-span-7 border border-zinc-200 rounded-xl overflow-hidden flex flex-col bg-white">
                  <div className="px-4 py-3 bg-[#F6F6F8] border-b border-zinc-200 flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold text-[#111114]">
                      {activeCategory.index}. {activeCategory.title}
                    </span>
                    <span className="text-[11px] font-mono text-[#52525B] tabular-nums">
                      {activeCategory.services.length} options
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-100 max-h-[330px] overflow-y-auto">
                    {activeCategory.services.map((srv) => {
                      const checked = selectedServiceIds.includes(srv.id);
                      const price = getServicePriceForSegment(srv, vehicleSegment);
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => onToggleServiceId(srv.id)}
                          aria-pressed={checked}
                          className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            checked ? 'bg-red-50/70' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                checked
                                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                                  : 'bg-white border-zinc-300 text-transparent'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                            <span
                              className={`text-sm truncate ${
                                checked
                                  ? 'font-semibold text-[#111114]'
                                  : 'font-medium text-[#111114]'
                              }`}
                            >
                              {srv.name}
                            </span>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#111114] tabular-nums whitespace-nowrap shrink-0">
                            {price.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Selected Services Strip */}
              {selectedItems.length > 0 && (
                <div className="p-4 rounded-xl bg-[#F6F6F8] border border-zinc-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#111114]">
                    <span>Ticked Services ({selectedItems.length})</span>
                    <span className="font-mono text-[#DC2626] tabular-nums">
                      Est. {estimateSummary.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedItems.map((item) => (
                      <div
                        key={item.id}
                        className="px-3 py-2 rounded-lg bg-white border border-zinc-200 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[#111114] truncate">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-[#52525B] truncate">
                            {item.categoryTitle} · {item.computedPriceLabel}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleServiceId(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-zinc-400 hover:text-[#DC2626] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* STEP 3: CUSTOMER, VEHICLE & SLOT DETAILS */}
            <div className="space-y-5 pt-6 border-t border-zinc-200">
              <h3 className="font-display text-base font-bold text-[#111114]">
                Step 3. Customer, Vehicle &amp; Slot Details
              </h3>

              {/* Customer Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-red-600">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] tabular-nums focus:outline-none focus:border-[#DC2626]"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1 text-xs text-red-600">{errors.mobileNumber}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bookingEmail"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="bookingEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Vehicle Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="vehicleBrand"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Vehicle Brand *
                  </label>
                  <select
                    id="vehicleBrand"
                    value={vehicleBrand}
                    onChange={(e) => setVehicleBrand(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] bg-white focus:outline-none focus:border-[#DC2626]"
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
                      className="mt-2 w-full px-3.5 py-2 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                    />
                  )}
                  {errors.vehicleBrand && (
                    <p className="mt-1 text-xs text-red-600">{errors.vehicleBrand}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vehicleModel"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Vehicle Model *
                  </label>
                  <input
                    id="vehicleModel"
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="e.g., Creta SX, Swift, City"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                  />
                  {errors.vehicleModel && (
                    <p className="mt-1 text-xs text-red-600">{errors.vehicleModel}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="registrationNumber"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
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
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 font-mono text-sm uppercase text-[#111114] focus:outline-none focus:border-[#DC2626]"
                  />
                  {errors.registrationNumber && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.registrationNumber}
                    </p>
                  )}
                </div>
              </div>

              {/* Fuel & Service Mode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold text-[#111114] mb-2">
                    Fuel / Powertrain
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {FUEL_TYPES.map((fuel) => (
                      <button
                        key={fuel}
                        type="button"
                        onClick={() => setFuelType(fuel)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          fuelType === fuel
                            ? 'bg-[#DC2626] border-[#DC2626] text-white'
                            : 'bg-[#F6F6F8] border-zinc-200 text-[#52525B] hover:text-[#111114]'
                        }`}
                      >
                        {fuel}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#111114] mb-2">
                    Service Mode
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SERVICE_MODES.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setServiceMode(mode)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          serviceMode === mode
                            ? 'bg-[#0B0B0D] border-[#0B0B0D] text-white'
                            : 'bg-[#F6F6F8] border-zinc-200 text-[#52525B] hover:text-[#111114]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {serviceMode === 'Doorstep Pickup & Drop' && (
                <div>
                  <label
                    htmlFor="pickupAddress"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Doorstep Pickup Address *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                    <input
                      id="pickupAddress"
                      type="text"
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      placeholder="Apartment, street, landmark, and area"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                    />
                  </div>
                  {errors.pickupAddress && (
                    <p className="mt-1 text-xs text-red-600">{errors.pickupAddress}</p>
                  )}
                </div>
              )}

              {/* Date, Slot, Urgency */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={getTodayDateString()}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] tabular-nums focus:outline-none focus:border-[#DC2626]"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredSlot"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Preferred Time Slot *
                  </label>
                  <select
                    id="preferredSlot"
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value as TimeSlot)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] bg-white tabular-nums focus:outline-none focus:border-[#DC2626]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="urgencyLevel"
                    className="block text-xs font-semibold text-[#111114] mb-1.5"
                  >
                    Priority Level
                  </label>
                  <select
                    id="urgencyLevel"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] bg-white focus:outline-none focus:border-[#DC2626]"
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
                <label
                  htmlFor="additionalMessage"
                  className="block text-xs font-semibold text-[#111114] mb-1.5"
                >
                  Additional Notes or Symptoms (Optional)
                </label>
                <textarea
                  id="additionalMessage"
                  rows={2}
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  placeholder="Share odometer reading, warning lights, or special requests..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
                />
                {errors.additionalMessage && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.additionalMessage}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#52525B]">
                Saves your booking &amp; sends all ticked services straight to WhatsApp (
                {AUTONIVO_PHONE_DISPLAY}).
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Confirming Booking...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm &amp; Send to WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Right 4 Columns: Live Obsidian Black Booking Summary & Estimate */}
      <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
        <div className="bg-[#0B0B0D] text-white rounded-2xl p-6 space-y-5 border border-white/10">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-[#DC2626]">
                Live Booking Summary
              </div>
              <h3 className="font-display text-lg font-bold mt-0.5">
                Autonivo Rate Card Cart
              </h3>
            </div>
            <span className="font-mono text-xs font-bold text-white bg-white/10 px-2.5 py-1 rounded tabular-nums">
              {selectedItems.length} Ticked
            </span>
          </div>

          <div className="space-y-3 pt-3 border-t border-white/10 text-sm">
            <div className="flex items-start gap-3">
              <Car className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-zinc-400">Vehicle</div>
                <div className="font-medium text-white">
                  {vehicleSegment} · {effectiveBrand || 'Brand'}{' '}
                  {vehicleModel.trim() || 'Model'} ({fuelType})
                </div>
                {registrationNumber && (
                  <div className="font-mono text-xs text-zinc-300 mt-0.5">
                    {registrationNumber}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Wrench className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <div className="w-full">
                <div className="text-xs text-zinc-400 mb-1.5">
                  Selected Services
                </div>
                {selectedItems.length === 0 ? (
                  <div className="text-xs text-zinc-400 italic">
                    Tick one or more services on the left to build your estimate.
                  </div>
                ) : (
                  <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {selectedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-zinc-200 truncate">{item.name}</span>
                        <span className="font-mono text-white tabular-nums shrink-0">
                          {item.computedPriceLabel}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-zinc-400">Appointment</div>
                <div className="font-medium text-white tabular-nums">
                  {preferredDate} · {preferredSlot}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-zinc-400">Mode &amp; Priority</div>
                <div className="font-medium text-white">
                  {serviceMode} · {urgency}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">Indicative Starting Total</span>
              <span className="font-mono text-base font-bold text-white tabular-nums">
                {estimateSummary.label}
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Exclusive of applicable GST &amp; spare parts. Final estimate confirmed
              after inspection.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp Dispatch: {AUTONIVO_PHONE_DISPLAY}</span>
            </div>
          </div>
        </div>

        {onOpenServiceDesk && (
          <div className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#111114]">
              <ShieldCheck className="w-4 h-4 text-[#DC2626]" />
              <span>Track Existing Bookings</span>
            </div>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Signed-in customers can check booking status updates in our Service Desk.
            </p>
            <button
              type="button"
              onClick={onOpenServiceDesk}
              className="w-full py-2.5 px-4 rounded-lg border border-zinc-300 text-xs font-semibold text-[#111114] hover:bg-zinc-50 transition-colors cursor-pointer"
            >
              Open Customer &amp; Admin Desk
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
