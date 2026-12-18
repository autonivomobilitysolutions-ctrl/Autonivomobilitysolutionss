export const AUTONIVO_COMPANY_NAME = 'Autonivo Mobility Solutions';
export const AUTONIVO_SHORT_NAME = 'Autonivo Mobility';
export const AUTONIVO_SLOGAN = 'Move Better. Go Further.';
export const AUTONIVO_WEBSITE = 'www.autonivomobility.com';
export const AUTONIVO_WHATSAPP_RAW = '9014558576';
export const AUTONIVO_WHATSAPP_E164 = '919014558576';
export const AUTONIVO_PHONE_DISPLAY = '+91 9014558576';
export const AUTONIVO_EMAIL = 'support@autonivomobility.com';
export const AUTONIVO_ADDRESS =
  '266, Surya Nagar, Saraswathi Colony, Uppal, Secunderabad, Hyderabad, Telangana 500039';
export const AUTONIVO_LOGO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.34.39_PM_6cdb6b81.jpg';

export interface SelectedServiceLine {
  categoryTitle: string;
  name: string;
  priceLabel: string;
}

export interface BookingWhatsAppPayload {
  bookingRef: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  vehicleSegment: string;
  vehicleBrand: string;
  vehicleModel: string;
  fuelType: string;
  registrationNumber: string;
  selectedServices: SelectedServiceLine[];
  estimatedTotalLabel: string;
  serviceMode: string;
  pickupAddress: string;
  preferredDate: string;
  preferredSlot: string;
  urgency: string;
  additionalMessage: string;
}

export function buildBookingWhatsAppUrl(data: BookingWhatsAppPayload): string {
  const serviceLines = data.selectedServices.map(
    (item, idx) =>
      `${idx + 1}. [${item.categoryTitle}] ${item.name} (${item.priceLabel})`,
  );

  const pickupLine =
    data.serviceMode === 'Doorstep Pickup & Drop' && data.pickupAddress
      ? `Pickup Address: ${data.pickupAddress}`
      : '';

  const lines = [
    `*NEW SERVICE BOOKING — ${AUTONIVO_SHORT_NAME.toUpperCase()}*`,
    `_${AUTONIVO_SLOGAN}_`,
    `Booking Ref: ${data.bookingRef}`,
    `--------------------------------`,
    `Customer: ${data.customerName}`,
    `Mobile: ${data.mobileNumber}`,
    `Email: ${data.email}`,
    `Vehicle Type: ${data.vehicleSegment}`,
    `Vehicle: ${data.vehicleBrand} ${data.vehicleModel} (${data.fuelType})`,
    `Reg. Number: ${data.registrationNumber}`,
    `--------------------------------`,
    `*Selected Services (${data.selectedServices.length}):*`,
    ...serviceLines,
    `Indicative Total: ${data.estimatedTotalLabel} (Excl. GST)`,
    `--------------------------------`,
    `Service Mode: ${data.serviceMode}`,
    pickupLine,
    `Preferred Date: ${data.preferredDate}`,
    `Preferred Slot: ${data.preferredSlot}`,
    `Priority: ${data.urgency}`,
    data.additionalMessage ? `Notes: ${data.additionalMessage}` : '',
  ].filter(Boolean);

  return `https://wa.me/${AUTONIVO_WHATSAPP_E164}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface FleetWhatsAppPayload {
  enquiryRef: string;
  companyName: string;
  contactPerson: string;
  mobileNumber: string;
  email: string;
  fleetSize: string;
  vehicleCategories: string;
  serviceFrequency: string;
  message: string;
}

export function buildFleetWhatsAppUrl(data: FleetWhatsAppPayload): string {
  const lines = [
    `*FLEET CONSULTATION REQUEST — ${AUTONIVO_SHORT_NAME.toUpperCase()}*`,
    `Enquiry Ref: ${data.enquiryRef}`,
    `--------------------------------`,
    `Company: ${data.companyName}`,
    `Contact Person: ${data.contactPerson}`,
    `Mobile: ${data.mobileNumber}`,
    `Email: ${data.email}`,
    `Fleet Size: ${data.fleetSize}`,
    `Vehicle Types: ${data.vehicleCategories}`,
    `Schedule Plan: ${data.serviceFrequency}`,
    data.message ? `Details: ${data.message}` : '',
  ].filter(Boolean);

  return `https://wa.me/${AUTONIVO_WHATSAPP_E164}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildDirectWhatsAppUrl(customText?: string): string {
  const text =
    customText ||
    `Hello ${AUTONIVO_SHORT_NAME}, I would like to enquire about an automotive service for my vehicle.`;
  return `https://wa.me/${AUTONIVO_WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
}

export interface ContactWhatsAppPayload {
  name: string;
  mobileNumber: string;
  email: string;
  subject: string;
  message: string;
}

export function buildContactWhatsAppUrl(data: ContactWhatsAppPayload): string {
  const lines = [
    `*NEW ENQUIRY — ${AUTONIVO_SHORT_NAME.toUpperCase()}*`,
    `--------------------------------`,
    `Name: ${data.name}`,
    `Mobile: ${data.mobileNumber}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    `Message: ${data.message}`,
  ];
  return `https://wa.me/${AUTONIVO_WHATSAPP_E164}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function triggerWhatsAppDispatch(url: string): void {
  if (typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
