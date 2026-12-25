# Security Specification — Vektora Digital Admin CMS

## 1. Data Invariants
1. **Default-Deny Safety Net**: Every path not explicitly matched is denied for all reads and writes.
2. **Verified Admin-Only Mutations**: Only an authenticated user with `email_verified == true` who either matches the bootstrapped owner email (`agosst7@gmail.com`) or has an existing document in `/admins/{uid}` may create, update, or delete any CMS document.
3. **No Self-Assigned Admin Roles**: Non-admin signed-in users cannot read, list, create, update, or delete `/admins/{uid}`.
4. **Public Read Surface**: Only intentionally public website CMS collections (`site_settings`, `services`, `packages`, `works`, `process_steps`) are publicly readable.
5. **Strict Keys & Types**: Every write checks exact allowed/required keys (`hasAll` + `hasOnly` on create; `affectedKeys().hasOnly(...)` on update), string `.size()` bounds, array `.size()` bounds plus index-0 type check, safe URL regexes (blocking `javascript:` and `data:`), and strict server timestamps (`updatedAt == request.time`).
6. **Path ID Hardening**: All single-document operations enforce `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). `site_settings` only allows exact IDs: `brand`, `hero`, `about`, `contact`, `headers`.
7. **Anti-Indexing Isolation**: `/admin` is omitted from all navigation/footer links, disallowed in `public/robots.txt`, marked `noindex, nofollow, noarchive, nosnippet` in HTML `<meta>` tags, and served with HTTP `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` and `Cache-Control: no-store`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated Service Write**: Anonymous write to `/services/srv-1`.
2. **Spoofed Admin Email (Unverified)**: `email: "agosst7@gmail.com"`, `email_verified: false` writing `/site_settings/hero`.
3. **Self-Assigned Admin Escalation**: Regular verified user creating `/admins/{theirOwnUid}`.
4. **Admin Collection Scraping**: Non-admin user issuing `list` on `/admins`.
5. **Shadow Ghost Field Injection**: Admin creating `/services/srv-1` with extra key `"isSuper": true`.
6. **XSS URL Injection in Portfolio**: Admin creating `/works/w-1` with `"url": "javascript:alert(1)"`.
7. **XSS Data URI in Image Field**: Admin updating `/site_settings/hero` with `"image": "data:text/html,<script>alert(1)</script>"`.
8. **Invalid Hex Color Injection**: Admin creating `/works/w-2` with `"bg": "red; background:url(x)"`.
9. **Spoofed Timestamp**: Admin writing `/process_steps/p-1` with client-forged `updatedAt` instead of `request.time`.
10. **Identity Spoofing on `updatedBy`**: Admin writing `/packages/basic` with `"updatedBy": "other-user-uid"`.
11. **Oversized Array / Payload Denial of Wallet**: Admin writing `/packages/basic` with 25 items in `features` (> 20 limit) or a 10KB `summary`.
12. **Poisoned Document ID / Unknown Settings Doc**: Admin writing `/site_settings/arbitrary_unknown_doc` or `/services/bad$id/..`.

## 3. Verification Matrix
All 12 payloads are blocked by explicit rule gates in `firestore.rules` (audited with `@firebase/eslint-plugin-security-rules` and code-reviewed in Phase 5). Client-side forms also mirror the exact same schema constraints via `src/lib/cms-schema.ts` before sending any write.
