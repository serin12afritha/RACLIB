# RACLIB — Security Specification (Phase 0)

## 1. Data Invariants
1. **Default-Deny Baseline**: Unauthenticated users (`request.auth == null`) and unverified emails (`request.auth.token.email_verified != true`) cannot read or write any collection.
2. **RBAC Isolation**: Only the bootstrapped Super Admin (`the configured Super Admin email`) or an active Super Admin in `/admins/{uid}` can create, disable, or reactivate Admin accounts in `/admin_directory` and `/admins`.
3. **No Self-Assigned Admin Role**: A standard student or regular user cannot create `/users/{uid}` with `role: 'admin'` or `role: 'super_admin'`, nor create `/admins/{uid}` unless an active matching email entry exists in `/admin_directory/{adminRecordId}`.
4. **Student PII & Activation Code Protection**: Students can only read their own `/students/{studentId}` record (`existing().uid == request.auth.uid`). Claiming an unactivated student record requires supplying the exact matching pre-authorized `activationCode` and is blocked once `activated == true`.
5. **Catalogue Integrity**: Only active Admins or Super Admins can create, edit, or delete `/books`, `/departments`, `/racks`, or `/library_settings`.
6. **Immutable Circulation History**: `/borrow_transactions` records are created and updated (for return) only by active Admins/Super Admins and can never be deleted; students can only read transactions belonging to their own `studentDocId` or `studentUid`.
7. **Immutable Audit Trail**: `/admin_activity_logs` can only be created by active Admins/Super Admins with `actorUid == request.auth.uid` and can never be modified or deleted.
8. **Strict Timestamps & Field Allowlists**: All writes enforce `createdAt == request.time` on creation, `updatedAt == request.time` on updates, strict string length limits, and `keys().hasOnly(...)` / `affectedKeys().hasOnly(...)` gates.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Book Read**: `GET /books/BK-001` with `auth == null` -> `PERMISSION_DENIED`.
2. **Student Privilege Escalation in `/users`**: `CREATE /users/{uid}` by student with `role: "super_admin"` -> `PERMISSION_DENIED`.
3. **Admin Invite Forgery**: `CREATE /admins/{uid}` by a random authenticated user whose email is not in active `/admin_directory` -> `PERMISSION_DENIED`.
4. **Disabled Admin Mutation**: `CREATE /books/BK-999` by an Admin whose `/admins/{uid}.status == "disabled"` -> `PERMISSION_DENIED`.
5. **Student PII Scraping**: `LIST /students` by a signed-in student without `uid == auth.uid` -> `PERMISSION_DENIED`.
6. **Unauthorized Student Account Claim**: `UPDATE /students/AIML24_01` with wrong `activationCode` -> `PERMISSION_DENIED`.
7. **Re-claiming Already Activated Student**: `UPDATE /students/AIML24_01` when `activated == true` -> `PERMISSION_DENIED`.
8. **Shadow Field Injection on Book Create**: `CREATE /books/BK-002` by Admin with extra field `shadowOverride: true` -> `PERMISSION_DENIED`.
9. **Resource Poisoning via Oversized ID**: `CREATE /books/<200-char-id>` -> `PERMISSION_DENIED`.
10. **Cross-Student Borrowing History Read**: `GET /borrow_transactions/TX-101` belonging to another student -> `PERMISSION_DENIED`.
11. **Deleting Borrowing History**: `DELETE /borrow_transactions/TX-101` even by an Admin -> `PERMISSION_DENIED`.
12. **Tampering with Admin Audit Logs**: `UPDATE /admin_activity_logs/LOG-1` by an Admin -> `PERMISSION_DENIED`.
