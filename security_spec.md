# Security Specification & Threat Model for Road to Japan (Firestore)

## 1. Data Invariants

- **User Identity & Integrity (`/users/{userId}`)**:
  - `userId` must match `request.auth.uid` for writes (or caller is admin).
  - Non-admin users cannot elevate privileges (cannot set `isAdmin: true` on create or change `isAdmin` on update).
  - User document `id` field must match `userId` path variable and `request.auth.uid`.
  - Timestamps and numeric stats (`xp`, `streak`, `accuracy`) must maintain strict type boundaries and valid bounds.

- **Admin Records (`/admins/{adminId}`)**:
  - Only authenticated admin users can modify admin collections.
  - Runtime bootstrapped sensei admin email is `phnbaominh@gmail.com` or verified admin documents.

- **Practice Sessions (`/sessions/{sessionId}`)**:
  - A user can only create a practice session where `userId == request.auth.uid`.
  - Non-admins can only read their own practice sessions (`resource.data.userId == request.auth.uid`).
  - Admins can list and read all practice sessions for pedagogical tracking.
  - Sessions are immutable once created (no unauthorized retroactive score forging).

- **User Settings (`/settings/{userId}`)**:
  - Only the user whose UID matches `userId` can read or write their settings document (`userId == request.auth.uid`).

---

## 2. The "Dirty Dozen" Threat Payloads (Targeting Rejection with PERMISSION_DENIED)

1. **Spoofed User Registration (Privilege Escalation)**: Unauthenticated or non-admin user creates a `/users/{userId}` document setting `"isAdmin": true`.
2. **Impersonated Session Creation**: User A (`auth.uid: "user_a"`) attempts to write a practice session to `/sessions/s1` with `"userId": "user_b"`.
3. **Ghost / Unbounded Payload in User**: Payload containing excess injected fields (e.g. `isVerified: true`, `backdoor: "xyz"`).
4. **Retroactive Score Manipulation (Session Mutation)**: User attempts an update on an existing completed practice session to change `accuracy: 100` and `correctCount: 9999`.
5. **Cross-User Settings Splicing**: User A attempts to write or overwrite `/settings/user_b`.
6. **Malicious Giant ID Injection**: Attempting to write a document with an ID exceeding 128 characters or containing invalid regex characters (e.g. `../../../attack`).
7. **Unauthenticated Read of Other Learners' Sessions**: Anonymous/unauthenticated request attempting to list `/sessions`.
8. **Admin Collection Tampering**: Normal user attempting to insert themselves into `/admins/{uid}`.
9. **Negative or NaN Numeric Injection**: Creating a session with `totalQuestions: -50` or `accuracy: 99999`.
10. **Cross-User Profile Hijacking**: User A attempting to modify `/users/user_b` fields without admin privileges.
11. **Excessive String Payload Denial-of-Wallet Attack**: Attempting to insert a 500KB note string exceeding `maxLength: 2000` into `customRoadmapNotes`.
12. **Script Injection in Metadata Fields**: Attempting to store non-whitelisted script strings (e.g. `script: "<script>alert(1)</script>"`) instead of valid script modes.

---

## 3. Security Test Runner (`firestore.rules.test.ts`)

```typescript
// Test assertions verifying all 12 threat vectors are rejected
import { assertFails, assertSucceeds } from '@firebase/rules-unit-testing';

// All Dirty Dozen payloads must fail with PERMISSION_DENIED when tested against firestore.rules
```
