import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import type { VehicleSegment } from '../data/services';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

export type FuelType = 'Petrol' | 'Diesel' | 'CNG' | 'Hybrid' | 'Electric (EV)';
export type ServiceMode =
  | 'Workshop Drop-Off'
  | 'Doorstep Pickup & Drop'
  | 'On-Site Inspection';
export type TimeSlot =
  | '09:00 AM - 11:00 AM'
  | '11:00 AM - 01:00 PM'
  | '02:00 PM - 04:00 PM'
  | '04:00 PM - 06:00 PM';
export type UrgencyLevel =
  | 'Standard Scheduled'
  | 'Priority Same-Day'
  | 'Breakdown Assistance';
export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'in_service'
  | 'completed'
  | 'cancelled';

export interface ServiceBookingInput {
  customerName: string;
  mobileNumber: string;
  email: string;
  vehicleSegment: VehicleSegment;
  vehicleBrand: string;
  vehicleModel: string;
  fuelType: FuelType;
  registrationNumber: string;
  requiredService: string;
  additionalServices: string[];
  estimatedTotalLabel: string;
  serviceMode: ServiceMode;
  pickupAddress: string;
  preferredDate: string;
  preferredSlot: TimeSlot;
  urgency: UrgencyLevel;
  additionalMessage: string;
}

export interface StoredBooking extends ServiceBookingInput {
  id: string;
  bookingRef: string;
  ownerId: string | null;
  status: BookingStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type FleetSizeOption =
  | '2-5 Vehicles'
  | '6-15 Vehicles'
  | '16-50 Vehicles'
  | '50+ Vehicles';
export type FleetFrequencyOption =
  | 'Monthly Scheduled'
  | 'Quarterly Preventive'
  | 'On-Demand & Breakdown'
  | 'Annual Contract';

export interface FleetEnquiryInput {
  companyName: string;
  contactPerson: string;
  mobileNumber: string;
  email: string;
  fleetSize: FleetSizeOption;
  vehicleCategories: string;
  serviceFrequency: FleetFrequencyOption;
  message: string;
}

export interface ContactMessageInput {
  name: string;
  mobileNumber: string;
  email: string;
  subject: string;
  message: string;
}

export function generateReference(prefix: string): string {
  const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${timePart}${randomPart}`;
}

function generateDocId(prefix: string): string {
  const rand = Math.random().toString(36).substring(2, 10);
  return `${prefix}_${Date.now()}_${rand}`;
}

function sanitizeText(val: string, maxLen: number): string {
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

export async function submitServiceBooking(
  input: ServiceBookingInput,
  providedRef?: string,
): Promise<{ bookingRef: string; docId: string; persistedToFirebase: boolean }> {
  const bookingRef = providedRef || generateReference('ANV');
  const docId = generateDocId('bk');
  const currentUser = auth.currentUser;
  const ownerId = currentUser && currentUser.emailVerified ? currentUser.uid : null;

  const payload = {
    bookingRef,
    ownerId,
    customerName: sanitizeText(input.customerName, 80),
    mobileNumber: sanitizeText(input.mobileNumber, 20),
    email: sanitizeText(input.email, 120),
    vehicleSegment: input.vehicleSegment,
    vehicleBrand: sanitizeText(input.vehicleBrand, 50),
    vehicleModel: sanitizeText(input.vehicleModel, 60),
    fuelType: input.fuelType,
    registrationNumber: sanitizeText(input.registrationNumber.toUpperCase(), 20),
    requiredService: sanitizeText(input.requiredService, 120),
    additionalServices: input.additionalServices
      .slice(0, 30)
      .map((s) => sanitizeText(s, 120)),
    estimatedTotalLabel: sanitizeText(input.estimatedTotalLabel, 80),
    serviceMode: input.serviceMode,
    pickupAddress: sanitizeText(input.pickupAddress, 250),
    preferredDate: sanitizeText(input.preferredDate, 20),
    preferredSlot: input.preferredSlot,
    urgency: input.urgency,
    additionalMessage: sanitizeText(input.additionalMessage, 1000),
    status: 'pending' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'bookings', docId), payload);
    return { bookingRef, docId, persistedToFirebase: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `bookings/${docId}`);
  }
}

export async function submitFleetEnquiry(
  input: FleetEnquiryInput,
  providedRef?: string,
): Promise<{ enquiryRef: string; docId: string }> {
  const enquiryRef = providedRef || generateReference('FLT');
  const docId = generateDocId('flt');
  const currentUser = auth.currentUser;
  const ownerId = currentUser && currentUser.emailVerified ? currentUser.uid : null;

  const payload = {
    enquiryRef,
    ownerId,
    companyName: sanitizeText(input.companyName, 100),
    contactPerson: sanitizeText(input.contactPerson, 80),
    mobileNumber: sanitizeText(input.mobileNumber, 20),
    email: sanitizeText(input.email, 120),
    fleetSize: input.fleetSize,
    vehicleCategories: sanitizeText(input.vehicleCategories, 150),
    serviceFrequency: input.serviceFrequency,
    message: sanitizeText(input.message, 1000),
    status: 'new' as const,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'fleet_enquiries', docId), payload);
    return { enquiryRef, docId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `fleet_enquiries/${docId}`);
  }
}

export async function submitContactMessage(
  input: ContactMessageInput,
): Promise<{ docId: string }> {
  const docId = generateDocId('msg');
  const currentUser = auth.currentUser;
  const ownerId = currentUser && currentUser.emailVerified ? currentUser.uid : null;

  const payload = {
    ownerId,
    name: sanitizeText(input.name, 80),
    mobileNumber: sanitizeText(input.mobileNumber, 20),
    email: sanitizeText(input.email, 120),
    subject: sanitizeText(input.subject, 120),
    message: sanitizeText(input.message, 1200),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'contact_messages', docId), payload);
    return { docId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `contact_messages/${docId}`);
  }
}

export async function fetchUserBookings(uid: string): Promise<StoredBooking[]> {
  try {
    const q = query(
      collection(db, 'bookings'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(25),
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoredBooking, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookings');
  }
}

export async function fetchAdminBookings(): Promise<StoredBooking[]> {
  try {
    const q = query(
      collection(db, 'bookings'),
      orderBy('createdAt', 'desc'),
      limit(50),
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoredBooking, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookings');
  }
}

export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus,
): Promise<void> {
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `bookings/${bookingId}`);
  }
}
