# Security Specification — Digital Marketing Sword

## Data Invariants
1. **Default Deny**: All unmatched paths deny read and write access.
2. **PII Isolation**: `/inquiries/{inquiryId}` contains PII (`email`, `phone`, `companyName`, `details`). Public visitors may only `create` new validated inquiries; only verified admins (`email_verified == true` matching the bootstrapped owner email or a matching `/admins/{uid}` document) may `get`, `list`, `update`, or `delete`.
3. **Immutable Fields**: `createdAt` and submitted inquiry content fields cannot be altered after creation. Only `status`, `adminNotes`, and `updatedAt` may be updated by an admin.
4. **Initial State Lock**: Publicly created inquiries must start with `status == 'new'`, `adminNotes == ''`, and server timestamps matching `request.time`.
5. **Bounded Arrays & Strings**: Every string field enforces `.size()` limits matching `firebase-blueprint.json`. `services` is strictly bounded between 1 and 8 items and validates `services[0] is string`.
6. **No Client Self-Privilege**: `/admins/{adminId}` forbids client `create`, `update`, `delete`, and `list`.

## Dirty Dozen Payloads (Expected: PERMISSION_DENIED)
1. **Shadow field on create**: Inquiry create containing extra field `isAdmin: true` -> rejected by `hasOnly(...)`.
2. **Pre-escalated status**: Inquiry create setting `status: 'replied'` -> rejected by `status == 'new'`.
3. **Injected admin notes**: Inquiry create setting `adminNotes: 'approved'` -> rejected by `adminNotes == ''`.
4. **Spoofed timestamp**: Inquiry create with client timestamp instead of `request.time` -> rejected by `createdAt == request.time`.
5. **ID poisoning**: Inquiry create with 200-char or invalid-character document ID -> rejected by `isValidId(inquiryId)`.
6. **Oversized details**: Inquiry create with `details` > 3000 chars -> rejected by `.size() <= 3000`.
7. **Unbounded services array**: Inquiry create with 12 services -> rejected by `services.size() <= 8`.
8. **Invalid email format**: Inquiry create with `email: 'not-an-email'` -> rejected by regex check.
9. **Anonymous read/list**: Unauthenticated `get`/`list` on `/inquiries` -> rejected by `isAdmin()`.
10. **Non-verified admin spoof**: Authenticated user with matching email but `email_verified: false` -> rejected by `email_verified == true`.
11. **Admin immutable field overwrite**: Admin update trying to modify `email` or `createdAt` -> rejected by `affectedKeys().hasOnly(['status', 'adminNotes', 'updatedAt'])`.
12. **Self-assign admin role**: Authenticated user creating `/admins/{uid}` -> rejected by `allow create: if false`.
