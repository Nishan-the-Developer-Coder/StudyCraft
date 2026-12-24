# Security Specification — StudyCraft Neo Firestore Rules

## Data Invariants
1. **Authenticated & Verified Only**: Every Firestore read and write requires a signed-in Google account with `email_verified == true`.
2. **Student Class Lock**: Once a `students/{studentKey}` document is created with `standard` (1–8), `standard` is immutable on updates.
3. **Owner Identity Integrity**: Every created document must record `ownerUid == request.auth.uid`, and `ownerUid` cannot be changed on update.
4. **Submission Terminal State**: A `submissions/{submissionId}` document with status `approved` or `rejected` cannot be updated by non-admins.
5. **No Shadow Fields**: Strict `hasAll` + `hasOnly` key lists block extra/undeclared properties on create, and `affectedKeys().hasOnly(...)` restricts every update branch.
6. **Temporal Integrity**: `createdAt` must equal `request.time` on create (and is immutable on update); `updatedAt` must equal `request.time` on create and update.
7. **PII Isolation**: No user email addresses, phone numbers, or addresses are persisted in Firestore documents.
8. **Size & Type Bounds**: Every string, number, and array field is bounded against resource-exhaustion payloads.

## Dirty Dozen Payloads (Must Return `PERMISSION_DENIED`)
1. Unauthenticated read of `/quizzes/quiz_class5_science`.
2. Unverified email user writing to `/students/alex`.
3. Student updating `/students/alex` to change `standard` from `5` to `6`.
4. Student creating `/students/bob` with `ownerUid: "victim_uid"`.
5. Shadow field injection: adding `isVerified: true` on `/quizzes/q1`.
6. Client-spoofed `createdAt` timestamp (not `request.time`) on `/classes/c1`.
7. Invalid 6-char join code (`joinCode: "abc12"`) on `/classes/c1`.
8. Non-owner teacher updating another teacher's class `/classes/c1`.
9. Non-admin setting `status: "approved"` when creating `/submissions/s1`.
10. Non-admin updating `/submissions/s1` after it reached terminal `approved` state.
11. Malicious `javascript:alert(1)` URL inside `/interactions/bad_site`.
12. Oversized 1.5KB junk document ID poisoning on `/quizzes/<1500 chars>`.
