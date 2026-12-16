# Autonivo Mobility Firestore Security Specification

## 1. Data Invariants
1. Every document ID in `bookings`, `fleet_enquiries`, and `contact_messages` must match `^[a-zA-Z0-9_-]+$` and be <= 128 chars.
2. Public booking/enquiry creation must strictly enforce `keys().hasAll(...)` and `keys().hasOnly(...)` so no ghost or privilege-escalation fields can be injected.
3. Initial booking status MUST be `'pending'`; initial fleet enquiry status MUST be `'new'`.
4. `createdAt` (and `updatedAt` on bookings) MUST equal `request.time`.
5. If a booking or fleet enquiry includes a non-empty `ownerId`, the caller MUST be authenticated with `request.auth.uid == ownerId` and `email_verified == true`. Unauthenticated submissions must set `ownerId` to `null` (or omit it, enforcing `ownerId == null`).
6. PII Isolation: `bookings`, `fleet_enquiries`, and `contact_messages` contain customer phone numbers, emails, and vehicle registration plates. Unauthenticated users and non-owners CANNOT `get`, `list`, `update`, or `delete` any document.
7. Admin Access: Only the verified Autonivo administrator (`request.auth.token.email == 'autonivomobilitysolutions@gmail.com' && request.auth.token.email_verified == true`) or an entry in `/admins/{uid}` can read all bookings/enquiries/messages and update service statuses.
8. Booking owner can only cancel their own `'pending'` booking (`affectedKeys().hasOnly(['status', 'updatedAt'])` with `status == 'cancelled'`).

## 2. Adversarial "Dirty Dozen" Payloads Tested Against Rules
1. Shadow field injection (`isAdmin: true` or `verified: true`) on `/bookings/{id}` create -> **DENIED** by `keys().hasOnly(...)`.
2. Status shortcutting (`status: 'completed'`) on `/bookings/{id}` create -> **DENIED** (`incoming().status == 'pending'`).
3. Forged timestamp (`createdAt` set to past/future string or client Date) -> **DENIED** (`incoming().createdAt == request.time`).
4. Identity spoofing (`ownerId: 'victim_uid'`) when unauthenticated or logged in as another user -> **DENIED**.
5. Oversized resource poisoning (`additionalMessage` > 1000 chars or `bookingId` > 128 chars) -> **DENIED** by `isValidId` and `.size()` checks.
6. Unbounded array poisoning (`additionalServices` with 50 items or non-string items) -> **DENIED** (`additionalServices.size() <= 12`).
7. Unauthenticated PII scraping (`list` or `get` on `/bookings`) -> **DENIED**.
8. Cross-user PII read (`get` or `list` `/bookings` with mismatched `ownerId`) -> **DENIED**.
9. Spoofed admin email with `email_verified: false` -> **DENIED** (`request.auth.token.email_verified == true`).
10. Owner altering `createdAt` or `bookingRef` during cancellation update -> **DENIED** (`affectedKeys().hasOnly(['status', 'updatedAt'])`).
11. Owner transitioning a `'completed'` booking back to `'pending'` -> **DENIED** (terminal state lock + pending-only cancel).
12. Path poisoning on `/fleet_enquiries/{id}` with invalid characters -> **DENIED** by `isValidId`.
