import type { Timestamp } from 'firebase/firestore';

export type UserRole = 'student' | 'admin' | 'super_admin';

export interface Department {
  id: string;
  order: number;
  name: string;
  code: string;
  description?: string;
  imageUrl?: string;
  isSampleData: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Rack {
  id: string;
  rackCode: string;
  departmentId: string;
  departmentName: string;
  shelfCount: number;
  shelves: string[];
  notes?: string;
  isSampleData: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type BookAvailability = 'available' | 'borrowed' | 'maintenance';
export type CoverStatus = 'confirmed' | 'placeholder';

export interface Book {
  id: string;
  bookId: string;
  title: string;
  author: string;
  description?: string;
  departmentId: string;
  departmentName: string;
  rackId: string;
  shelfNumber: string;
  physicalOrderIndex: number;
  edition?: string;
  publisher?: string;
  publicationYear?: string;
  isbn?: string;
  subject?: string;
  totalCopies: number;
  availableCopies: number;
  coverUrl?: string;
  coverStatus: CoverStatus;
  availability: BookAvailability;
  currentBorrowId?: string;
  currentBorrowerRoll?: string;
  isSampleData: boolean;
  updatedByAdminEmail?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface StudentRecord {
  id: string;
  rollNumber: string;
  rollNormalized: string;
  fullName: string;
  departmentId: string;
  departmentName: string;
  admissionYear?: string;
  serialNumber?: string;
  authEmail: string;
  collegeEmail?: string;
  year?: string;
  activationCode: string;
  activated: boolean;
  uid: string;
  passwordHash?: string;
  activeBorrowCount: number;
  activeBorrowId?: string;
  isSampleData: boolean;
  activatedAt?: Timestamp;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface StudentRollIndex {
  id: string;
  rollNormalized: string;
  departmentId: string;
  activated: boolean;
  isSampleData: boolean;
  updatedAt?: Timestamp;
}

export interface UserProfile {
  uid: string;
  role: UserRole;
  email: string;
  displayName: string;
  studentDocId?: string;
  rollNumber?: string;
  adminRecordId?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AdminDirectoryEntry {
  id: string;
  staffId: string;
  name: string;
  email: string;
  role: 'admin' | 'super_admin';
  status: 'active' | 'disabled';
  uid: string;
  isSampleData: boolean;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AdminSessionRecord {
  uid: string;
  adminRecordId: string;
  email: string;
  name: string;
  role: 'admin' | 'super_admin';
  status: 'active' | 'disabled';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface BorrowTransaction {
  id: string;
  bookDocId: string;
  bookId: string;
  bookTitle: string;
  bookCoverUrl?: string;
  studentDocId: string;
  studentUid?: string;
  studentRollNumber: string;
  studentName: string;
  issueDate: string;
  durationDays: number;
  dueDate: string;
  actualReturnDate?: string;
  status: 'borrowed' | 'returned';
  issuedByAdminEmail: string;
  issuedByAdminName?: string;
  returnedByAdminEmail?: string;
  returnedByAdminName?: string;
  isSampleData: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AppNotification {
  id: string;
  studentDocId: string;
  studentUid?: string;
  txId: string;
  bookTitle: string;
  type: 'due_soon' | 'due_today' | 'overdue' | 'issued' | 'returned';
  message: string;
  read: boolean;
  dismissed: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AdminActivityLog {
  id: string;
  actorUid: string;
  actorEmail: string;
  actorName: string;
  actorRole: 'admin' | 'super_admin';
  action: string;
  targetType: string;
  targetId: string;
  summary: string;
  createdAt?: Timestamp;
}

export interface LibrarySettings {
  id: string;
  maxBorrowLimitPerStudent: number;
  defaultLoanDays: number;
  rackNamingPattern: string;
  shelvesPerRack: number;
  estimatedTotalRacks: number;
  updatedBy: string;
  updatedAt?: Timestamp;
}

export interface CoverCandidate {
  url: string;
  title: string;
  author: string;
  year: string;
  source: string;
}

export interface ReminderAlert {
  id: string;
  txId: string;
  bookTitle: string;
  dueDate: string;
  kind: 'due_soon' | 'due_today' | 'overdue';
  daysRemaining: number;
  message: string;
}
