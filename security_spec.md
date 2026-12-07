# Security Specification — Elisé Nshuti Professional Portal

## 1. Data Invariants
1. **Single-Owner Write Authority**: Only the verified owner account (`request.auth.token.email == 'enshuti01@gmail.com' && request.auth.token.email_verified == true`) may create, update, or delete documents in `/portfolio`, `/projects`, `/articles`, and `/experiences`.
2. **Public Read-Only Portfolio**: Visitors may read portfolio showcase documents (`get` and `list`) without authenticating, while any arbitrary or unknown collection path is denied by the global catch-all rule.
3. **Strict Schema & Size Bounds**: Every string field enforces `.size()` bounds matching `firebase-blueprint.json`, every array is bounded (`<= 10` items), and no unapproved shadow fields are permitted (`hasOnly`).
4. **Immutable Provenance & Server Timestamps**: `ownerUid` must equal `request.auth.uid` on creation and remain immutable on updates; `createdAt` must equal `request.time` on creation and remain immutable; `updatedAt` must equal `request.time` on every write.
5. **Path ID Hardening**: All single-document operations validate document IDs against `^[a-zA-Z0-9_-]+$` with `size() <= 128`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated `setDoc` on `/portfolio/profile` -> `PERMISSION_DENIED`.
2. Authenticated non-admin (`attacker@example.com`) `updateDoc` on `/portfolio/profile` -> `PERMISSION_DENIED`.
3. Spoofed admin email with `email_verified: false` -> `PERMISSION_DENIED`.
4. Shadow field injection (`isVerified: true`) on `/portfolio/profile` -> `PERMISSION_DENIED`.
5. Oversized `aboutMe` string (`> 4000` chars) -> `PERMISSION_DENIED`.
6. Client-forged `updatedAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`.
7. Spoofed `ownerUid` not matching `request.auth.uid` -> `PERMISSION_DENIED`.
8. Mutating `createdAt` or `ownerUid` on an existing `/projects/{id}` update -> `PERMISSION_DENIED`.
9. Unbounded `techStack` array (`> 10` items) or non-string first element -> `PERMISSION_DENIED`.
10. Invalid `category` enum on `/projects/{id}` -> `PERMISSION_DENIED`.
11. Malicious path ID (`../admin` or `> 128` chars) on `/articles/{id}` -> `PERMISSION_DENIED`.
12. Read/write attempt on arbitrary unlisted collection `/secrets/data` -> `PERMISSION_DENIED`.
