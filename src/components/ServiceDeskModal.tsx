import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Loader2, LogIn, LogOut, ShieldCheck, X } from 'lucide-react';
import {
  fetchAdminBookings,
  fetchUserBookings,
  updateBookingStatus,
  type BookingStatus,
  type StoredBooking,
} from '../lib/bookingService';
import {
  auth,
  isAdminUser,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';

interface ServiceDeskModalProps {
  open: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: BookingStatus[] = [
  'pending',
  'confirmed',
  'in_service',
  'completed',
  'cancelled',
];

export function ServiceDeskModal({ open, onClose }: ServiceDeskModalProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [bookings, setBookings] = useState<StoredBooking[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadBookings = async (currentUser: User) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = isAdminUser(currentUser)
        ? await fetchAdminBookings()
        : await fetchUserBookings(currentUser.uid);
      setBookings(list);
    } catch {
      setErrorMsg(
        'Unable to load bookings right now. Ensure your account is verified and permitted.',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && authReady && user) {
      void loadBookings(user);
    }
  }, [open, authReady, user]);

  if (!open) return null;

  const adminMode = isAdminUser(user);

  const handleStatusChange = async (id: string, nextStatus: BookingStatus) => {
    try {
      await updateBookingStatus(id, nextStatus);
      setBookings((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)),
      );
    } catch {
      setErrorMsg('Failed to update booking status.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Autonivo Service Desk"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0B0B0D]/75 backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-3xl bg-white border border-zinc-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#DC2626]" />
            <div>
              <h2 className="font-display text-base font-bold text-[#111114]">
                {adminMode ? 'Autonivo Admin Service Desk' : 'My Service Bookings'}
              </h2>
              <p className="text-xs text-[#52525B]">
                {user
                  ? `Signed in as ${user.email}`
                  : 'Sign in with Google to view or manage your bookings'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-medium text-[#52525B] hover:text-[#111114] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Service Desk"
              className="w-8 h-8 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {!user ? (
            <div className="py-10 text-center space-y-4">
              <p className="text-sm text-[#52525B] max-w-md mx-auto">
                Sign in with your Google account to track bookings submitted while signed
                in, or sign in with the authorized Autonivo admin account to manage the
                workshop queue.
              </p>
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B0B0D] hover:bg-[#1F1F24] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign in with Google</span>
              </button>
            </div>
          ) : loading ? (
            <div className="py-12 flex items-center justify-center gap-2 text-sm text-[#52525B]">
              <Loader2 className="w-4 h-4 animate-spin text-[#DC2626]" />
              <span>Loading Firestore records...</span>
            </div>
          ) : errorMsg ? (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              {errorMsg}
            </div>
          ) : bookings.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#52525B]">
              No bookings found for this account yet.
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((bk) => (
                <div
                  key={bk.id}
                  className="p-4 rounded-xl border border-zinc-200 bg-[#F6F6F8] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                      <span className="font-mono font-semibold text-[#DC2626]">
                        {bk.bookingRef}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{bk.registrationNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {bk.preferredDate} ({bk.preferredSlot})
                      </span>
                    </div>
                    <div className="font-display text-sm font-bold text-[#111114]">
                      {bk.vehicleSegment} · {bk.vehicleBrand} {bk.vehicleModel} —{' '}
                      {bk.requiredService}
                    </div>
                    <div className="text-xs text-[#52525B]">
                      {bk.customerName} · {bk.mobileNumber} · {bk.estimatedTotalLabel}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {adminMode ? (
                      <select
                        value={bk.status}
                        onChange={(e) =>
                          void handleStatusChange(bk.id, e.target.value as BookingStatus)
                        }
                        className="px-3 py-1.5 rounded-lg border border-zinc-300 bg-white text-xs font-semibold text-[#111114]"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st.replace('_', ' ').toUpperCase()}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase text-[#111114]">
                          {bk.status.replace('_', ' ')}
                        </span>
                        {bk.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => void handleStatusChange(bk.id, 'cancelled')}
                            className="px-2.5 py-1 rounded border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
