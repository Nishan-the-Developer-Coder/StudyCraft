import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  reauthenticateWithPopup,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type Auth,
  type User
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  enableNetwork,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Firestore,
  type Unsubscribe
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const ADMIN_EMAIL = 'nishansinghagomunda@gmail.com';

const GOOGLE_SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/classroom.addons.student',
  'https://www.googleapis.com/auth/classroom.addons.teacher',
  'https://www.googleapis.com/auth/classroom.announcements',
  'https://www.googleapis.com/auth/classroom.announcements.readonly',
  'https://www.googleapis.com/auth/classroom.courses',
  'https://www.googleapis.com/auth/classroom.courses.readonly',
  'https://www.googleapis.com/auth/classroom.coursework.me',
  'https://www.googleapis.com/auth/classroom.coursework.me.readonly',
  'https://www.googleapis.com/auth/classroom.coursework.students',
  'https://www.googleapis.com/auth/classroom.coursework.students.readonly',
  'https://www.googleapis.com/auth/classroom.courseworkmaterials',
  'https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly',
  'https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly',
  'https://www.googleapis.com/auth/classroom.guardianlinks.students',
  'https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly',
  'https://www.googleapis.com/auth/classroom.profile.emails',
  'https://www.googleapis.com/auth/classroom.profile.photos',
  'https://www.googleapis.com/auth/classroom.push-notifications',
  'https://www.googleapis.com/auth/classroom.rosters',
  'https://www.googleapis.com/auth/classroom.rosters.readonly',
  'https://www.googleapis.com/auth/classroom.student-submissions.me.readonly',
  'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly',
  'https://www.googleapis.com/auth/classroom.topics',
  'https://www.googleapis.com/auth/classroom.topics.readonly'
];

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write'
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string;
    email?: string | null;
    emailVerified?: boolean;
    isAnonymous?: boolean;
    tenantId?: string | null;
    providerInfo: Array<{
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }>;
  };
}

interface QuizQuestion {
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

interface StudyQuiz {
  id: string;
  title: string;
  subject: string;
  standard: number;
  owner: 'admin' | 'teacher';
  ownerName: string;
  ownerUid?: string;
  isTemplate: boolean;
  questions: QuizQuestion[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface StudyInteraction {
  id: string;
  name: string;
  url: string;
  instructions: string;
  standard?: number;
  subject?: string;
  chapter?: string;
  visibility?: string;
  ownerUid?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface StudyClassGroup {
  id: string;
  name: string;
  standard: number;
  joinCode: string;
  teacherName: string;
  ownerUid?: string;
  visibility?: string;
  assignedQuizIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface NoteDefinition {
  term: string;
  definition: string;
}

interface NoteFlashcard {
  front: string;
  back: string;
}

interface StudyNote {
  id: string;
  title: string;
  subject: string;
  standard: number;
  owner: 'admin' | 'teacher';
  ownerName: string;
  ownerUid?: string;
  isTemplate: boolean;
  summary: string;
  definitions: NoteDefinition[];
  flashcards: NoteFlashcard[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface StudySubmission {
  id: string;
  type: 'quiz' | 'website' | 'note';
  teacherName: string;
  ownerUid?: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  quizId?: string;
  quizTitle?: string;
  subject?: string;
  standard?: number;
  questions?: QuizQuestion[];
  siteName?: string;
  siteUrl?: string;
  instructions?: string;
  noteId?: string;
  noteTitle?: string;
  summary?: string;
  definitions?: NoteDefinition[];
  flashcards?: NoteFlashcard[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface StudyStudent {
  id?: string;
  name: string;
  standard: number;
  ownerUid?: string;
  avatar: Record<string, string>;
  joinedClassCodes: string[];
  points: number;
  totalAnswered: number;
  totalCorrect: number;
  currentStreak: number;
  bestStreak: number;
  difficulty: 'easy' | 'medium' | 'hard';
  quizHistory: Array<Record<string, unknown>>;
  xp?: number;
  dailyStreak?: number;
  bestDailyStreak?: number;
  lastStudyDate?: string;
  totalTimeSec?: number;
  timedAnswers?: number;
  avgSpeedSec?: number;
  unlockedAccessories?: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface StudyLocalState {
  quizzes: StudyQuiz[];
  studyNotes?: StudyNote[];
  interactions: StudyInteraction[];
  classes: StudyClassGroup[];
  submissions: StudySubmission[];
  students: Record<string, StudyStudent>;
}

interface CloudSyncCallbacks {
  onAuthChange?: (info: {
    signedIn: boolean;
    uid: string | null;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    isAdmin: boolean;
    hasAccessToken: boolean;
    emailVerified: boolean;
  }) => void;
  onSyncStatus?: (status: 'offline' | 'syncing' | 'synced' | 'error', message?: string) => void;
  onRemoteUpdate?: (patch: {
    quizzes?: StudyQuiz[];
    studyNotes?: StudyNote[];
    interactions?: StudyInteraction[];
    classes?: StudyClassGroup[];
    submissions?: StudySubmission[];
    students?: Record<string, StudyStudent>;
  }) => void;
}

export type ExportFormat = 'json' | 'csv' | 'html' | 'md';

const VALID_SUBJECTS = new Set([
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'History',
  'Geography',
  'General Science',
  'Mental Ability'
]);

const app: FirebaseApp = initializeApp(firebaseConfig);
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Access token lives strictly in memory and is NEVER stored in localStorage/sessionStorage.
let cachedAccessToken: string | null = null;
let currentUser: User | null = null;
let callbacks: CloudSyncCallbacks = {};
let activeUnsubs: Unsubscribe[] = [];
let connectionChecked = false;
let mergedUid: string | null = null;
let mergeInFlightUid: string | null = null;
let activeListenerUid: string | null = null;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let retryAttempt = 0;
let networkListenersBound = false;
let lastLocalState: StudyLocalState | null = null;
let lastAuthError = '';

// Remote caches for clean merged snapshot pushes
let templateQuizzesMap: Record<string, StudyQuiz> = {};
let ownedQuizzesMap: Record<string, StudyQuiz> = {};
let templateNotesMap: Record<string, StudyNote> = {};
let ownedNotesMap: Record<string, StudyNote> = {};

function sanitizeId(raw: string, fallbackPrefix = 'item'): string {
  const cleaned = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_\-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 120);
  if (cleaned.length >= 1) return cleaned;
  return `${fallbackPrefix}_${Date.now()}`;
}

function isUserAdmin(user: User | null): boolean {
  const email = (user?.email || '').trim().toLowerCase();
  return Boolean(user && user.emailVerified && email === ADMIN_EMAIL.toLowerCase());
}

function buildProvider(includeGoogleApis = false): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  if (includeGoogleApis) {
    for (const scope of GOOGLE_SCOPES) {
      provider.addScope(scope);
    }
  }
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}

function describeAuthError(err: unknown): { code: string; message: string; canFallbackRedirect: boolean } {
  const rawCode = (err && typeof err === 'object' && 'code' in err ? String((err as { code?: unknown }).code || '') : '');
  const rawMsg = err instanceof Error ? err.message : String(err || '');
  const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';

  if (rawCode === 'auth/unauthorized-domain' || rawMsg.includes('unauthorized-domain')) {
    return {
      code: 'auth/unauthorized-domain',
      message: `Domain "${host}" is not authorized for Google Sign-In yet. Add "${host}" in Firebase Console → Authentication → Settings → Authorized domains.`,
      canFallbackRedirect: false
    };
  }
  if (rawCode === 'auth/popup-blocked') {
    return {
      code: rawCode,
      message: 'Sign-in popup was blocked by your browser. Switching to redirect sign-in...',
      canFallbackRedirect: true
    };
  }
  if (rawCode === 'auth/operation-not-supported-in-this-environment') {
    return {
      code: rawCode,
      message: 'Popup sign-in is not supported in this browser mode. Switching to redirect sign-in...',
      canFallbackRedirect: true
    };
  }
  if (rawCode === 'auth/popup-closed-by-user' || rawCode === 'auth/cancelled-popup-request') {
    return {
      code: rawCode,
      message: 'Google sign-in window was closed before completing. If it closed automatically, verify "' + host + '" is added under Firebase Authorized domains and allow popups.',
      canFallbackRedirect: false
    };
  }
  if (rawCode === 'auth/network-request-failed') {
    return {
      code: rawCode,
      message: 'Network unavailable during sign-in. Your work remains saved locally and will sync when you reconnect.',
      canFallbackRedirect: false
    };
  }
  if (rawCode === 'auth/account-exists-with-different-credential') {
    return {
      code: rawCode,
      message: 'An account already exists with a different sign-in method for this email.',
      canFallbackRedirect: false
    };
  }
  if (rawCode === 'auth/web-storage-unsupported') {
    return {
      code: rawCode,
      message: 'Browser storage or third-party cookies are blocked. Please enable cookies for this site and try again.',
      canFallbackRedirect: false
    };
  }
  return {
    code: rawCode || 'auth/unknown',
    message: rawMsg || 'Could not complete Google Sign-In. Please try again.',
    canFallbackRedirect: false
  };
}

function isTransientFirestoreError(error: unknown): boolean {
  const code = (error && typeof error === 'object' && 'code' in error ? String((error as { code?: unknown }).code || '') : '');
  const msg = (error instanceof Error ? error.message : String(error || '')).toLowerCase();
  if (code === 'unavailable' || code === 'deadline-exceeded' || code === 'resource-exhausted' || code === 'internal' || code === 'unknown' || code === 'aborted') {
    return true;
  }
  return msg.includes('offline') || msg.includes('network') || msg.includes('unavailable') || msg.includes('timeout') || msg.includes('disconnected');
}

function clearRetryTimer(): void {
  if (retryTimer !== null) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
}

function scheduleListenerReconnect(reason: string): void {
  if (!currentUser || retryTimer !== null) return;
  const delays = [2500, 5000, 10000, 20000];
  const delay = delays[Math.min(retryAttempt, delays.length - 1)];
  retryAttempt += 1;
  callbacks.onSyncStatus?.('offline', `${reason} (retrying in ${Math.round(delay / 1000)}s)`);
  retryTimer = setTimeout(() => {
    retryTimer = null;
    if (!currentUser) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      scheduleListenerReconnect('Offline — local backup active');
      return;
    }
    enableNetwork(db).catch(() => {});
    startListeners(currentUser, true);
  }, delay);
}

function handleSnapshotError(error: unknown, path: string): void {
  const errMessage = error instanceof Error ? error.message : String(error);
  console.warn(`Firestore listener notice (${path}):`, errMessage);
  if (isTransientFirestoreError(error) || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
    scheduleListenerReconnect('Connection paused — local backup active');
    return;
  }
  const code = (error && typeof error === 'object' && 'code' in error ? String((error as { code?: unknown }).code || '') : '');
  if (code === 'permission-denied') {
    callbacks.onSyncStatus?.('synced', 'Synced (limited access on ' + path + ')');
    return;
  }
  callbacks.onSyncStatus?.('offline', 'Sync reconnecting — local backup active');
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errMessage = error instanceof Error ? error.message : String(error);
  const errInfo: FirestoreErrorInfo = {
    error: errMessage,
    operationType,
    path,
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: (auth.currentUser?.providerData || []).map((p) => ({
        providerId: p.providerId,
        displayName: p.displayName,
        email: p.email,
        photoUrl: p.photoURL
      }))
    }
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  callbacks.onSyncStatus?.('error', errMessage);
  throw new Error(JSON.stringify(errInfo));
}

function safeTimestampToIso(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

function cleanQuestions(raw: unknown): QuizQuestion[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, 50)
    .map((q) => {
      const obj = (q && typeof q === 'object' ? q : {}) as Record<string, unknown>;
      const opts = Array.isArray(obj.options) ? obj.options.slice(0, 4).map((o) => String(o || '').slice(0, 300)) : [];
      while (opts.length < 4) opts.push('Option');
      const idxRaw = Number(obj.correctIndex);
      const correctIndex = Number.isInteger(idxRaw) && idxRaw >= 0 && idxRaw <= 3 ? idxRaw : 0;
      const text = String(obj.text || '').trim().slice(0, 500) || 'Question';
      const explanation = obj.explanation ? String(obj.explanation).slice(0, 1000) : '';
      return { text, options: opts, correctIndex, explanation };
    })
    .filter((q) => q.text.length >= 1);
}

function safeHttpUrl(raw: string): string | null {
  try {
    const parsed = new URL(String(raw || '').trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href.slice(0, 500);
    }
  } catch {
    return null;
  }
  return null;
}

function normalizeSubject(raw: string): string {
  return VALID_SUBJECTS.has(raw) ? raw : 'General Science';
}

function clampStd(raw: unknown): number {
  const n = Math.round(Number(raw) || 5);
  return Math.min(8, Math.max(1, n));
}

function emitAuthState(): void {
  callbacks.onAuthChange?.({
    signedIn: Boolean(currentUser),
    uid: currentUser?.uid || null,
    email: currentUser?.email || null,
    displayName: currentUser?.displayName || null,
    photoURL: currentUser?.photoURL || null,
    isAdmin: isUserAdmin(currentUser),
    hasAccessToken: Boolean(cachedAccessToken),
    emailVerified: Boolean(currentUser?.emailVerified)
  });
}

function cleanupListeners(): void {
  clearRetryTimer();
  for (const unsub of activeUnsubs) {
    try {
      unsub();
    } catch {
      // ignore cleanup error
    }
  }
  activeUnsubs = [];
  activeListenerUid = null;
  templateQuizzesMap = {};
  ownedQuizzesMap = {};
  templateNotesMap = {};
  ownedNotesMap = {};
}

function cleanDefinitions(raw: unknown): NoteDefinition[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, 40)
    .map((item) => {
      const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        term: String(obj.term || '').trim().slice(0, 120),
        definition: String(obj.definition || '').trim().slice(0, 600)
      };
    })
    .filter((d) => d.term.length >= 1 && d.definition.length >= 1);
}

function cleanFlashcards(raw: unknown): NoteFlashcard[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, 50)
    .map((item) => {
      const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        front: String(obj.front || '').trim().slice(0, 400),
        back: String(obj.back || '').trim().slice(0, 600)
      };
    })
    .filter((c) => c.front.length >= 1 && c.back.length >= 1);
}

function pushCombinedNotes(): void {
  const merged = new Map<string, StudyNote>();
  for (const n of Object.values(templateNotesMap)) {
    merged.set(n.id, n);
  }
  for (const n of Object.values(ownedNotesMap)) {
    merged.set(n.id, n);
  }
  callbacks.onRemoteUpdate?.({ studyNotes: Array.from(merged.values()) });
}

async function testConnection(): Promise<void> {
  if (connectionChecked) return;
  connectionChecked = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.toLowerCase().includes('offline')) {
      callbacks.onSyncStatus?.('offline', 'Offline backup active');
    }
  }
}

function pushCombinedQuizzes(): void {
  const merged = new Map<string, StudyQuiz>();
  for (const q of Object.values(templateQuizzesMap)) {
    merged.set(q.id, q);
  }
  for (const q of Object.values(ownedQuizzesMap)) {
    merged.set(q.id, q);
  }
  callbacks.onRemoteUpdate?.({ quizzes: Array.from(merged.values()) });
}

function startListeners(user: User, force = false): void {
  if (!force && activeListenerUid === user.uid && activeUnsubs.length > 0) {
    return;
  }
  cleanupListeners();
  activeListenerUid = user.uid;
  const admin = isUserAdmin(user);

  const onHealthy = () => {
    retryAttempt = 0;
    clearRetryTimer();
    callbacks.onSyncStatus?.('synced', 'Synced live');
  };

  // 1. Quizzes: templates + user-owned (or all for admin)
  if (admin) {
    const qAll = query(collection(db, 'quizzes'), limit(100));
    activeUnsubs.push(
      onSnapshot(
        qAll,
        (snap) => {
          templateQuizzesMap = {};
          ownedQuizzesMap = {};
          snap.forEach((d) => {
            const data = d.data() as StudyQuiz;
            const item: StudyQuiz = {
              ...data,
              id: d.id,
              createdAt: safeTimestampToIso(data.createdAt),
              updatedAt: safeTimestampToIso(data.updatedAt)
            };
            if (item.isTemplate) templateQuizzesMap[d.id] = item;
            else ownedQuizzesMap[d.id] = item;
          });
          pushCombinedQuizzes();
          onHealthy();
        },
        (err) => handleSnapshotError(err, 'quizzes')
      )
    );
  } else {
    const qTemplates = query(collection(db, 'quizzes'), where('isTemplate', '==', true), limit(100));
    activeUnsubs.push(
      onSnapshot(
        qTemplates,
        (snap) => {
          templateQuizzesMap = {};
          snap.forEach((d) => {
            const data = d.data() as StudyQuiz;
            templateQuizzesMap[d.id] = {
              ...data,
              id: d.id,
              createdAt: safeTimestampToIso(data.createdAt),
              updatedAt: safeTimestampToIso(data.updatedAt)
            };
          });
          pushCombinedQuizzes();
          onHealthy();
        },
        (err) => handleSnapshotError(err, 'quizzes')
      )
    );

    const qOwned = query(collection(db, 'quizzes'), where('ownerUid', '==', user.uid), limit(100));
    activeUnsubs.push(
      onSnapshot(
        qOwned,
        (snap) => {
          ownedQuizzesMap = {};
          snap.forEach((d) => {
            const data = d.data() as StudyQuiz;
            ownedQuizzesMap[d.id] = {
              ...data,
              id: d.id,
              createdAt: safeTimestampToIso(data.createdAt),
              updatedAt: safeTimestampToIso(data.updatedAt)
            };
          });
          pushCombinedQuizzes();
          onHealthy();
        },
        (err) => handleSnapshotError(err, 'quizzes')
      )
    );
  }

  // 2. Shared Interactions
  const intQuery = query(collection(db, 'interactions'), where('visibility', '==', 'shared'), limit(100));
  activeUnsubs.push(
    onSnapshot(
      intQuery,
      (snap) => {
        const list: StudyInteraction[] = [];
        snap.forEach((d) => {
          const data = d.data() as StudyInteraction;
          list.push({
            id: d.id,
            name: data.name,
            url: data.url,
            instructions: data.instructions,
            standard: typeof data.standard === 'number' ? data.standard : 0,
            subject: data.subject || '',
            chapter: data.chapter || '',
            visibility: data.visibility,
            ownerUid: data.ownerUid,
            createdAt: safeTimestampToIso(data.createdAt),
            updatedAt: safeTimestampToIso(data.updatedAt)
          });
        });
        callbacks.onRemoteUpdate?.({ interactions: list });
        onHealthy();
      },
      (err) => handleSnapshotError(err, 'interactions')
    )
  );

  // 3. Shared Classes
  const clsQuery = query(collection(db, 'classes'), where('visibility', '==', 'shared'), limit(100));
  activeUnsubs.push(
    onSnapshot(
      clsQuery,
      (snap) => {
        const list: StudyClassGroup[] = [];
        snap.forEach((d) => {
          const data = d.data() as StudyClassGroup;
          list.push({
            ...data,
            id: d.id,
            assignedQuizIds: Array.isArray(data.assignedQuizIds) ? data.assignedQuizIds : [],
            createdAt: safeTimestampToIso(data.createdAt),
            updatedAt: safeTimestampToIso(data.updatedAt)
          });
        });
        callbacks.onRemoteUpdate?.({ classes: list });
      },
      (err) => handleSnapshotError(err, 'classes')
    )
  );

  // 4. Submissions (owner or admin)
  const subQuery = admin
    ? query(collection(db, 'submissions'), limit(100))
    : query(collection(db, 'submissions'), where('ownerUid', '==', user.uid), limit(100));
  activeUnsubs.push(
    onSnapshot(
      subQuery,
      (snap) => {
        const list: StudySubmission[] = [];
        snap.forEach((d) => {
          const data = d.data() as StudySubmission;
          list.push({
            ...data,
            id: d.id,
            createdAt: safeTimestampToIso(data.createdAt),
            updatedAt: safeTimestampToIso(data.updatedAt)
          });
        });
        callbacks.onRemoteUpdate?.({ submissions: list });
      },
      (err) => handleSnapshotError(err, 'submissions')
    )
  );

  // 5. Students (owner or admin)
  const stuQuery = admin
    ? query(collection(db, 'students'), limit(100))
    : query(collection(db, 'students'), where('ownerUid', '==', user.uid), limit(100));
  activeUnsubs.push(
    onSnapshot(
      stuQuery,
      (snap) => {
        const map: Record<string, StudyStudent> = {};
        snap.forEach((d) => {
          const data = d.data() as StudyStudent;
          const localKey = String(data.name || d.id).trim().toLowerCase();
          map[localKey] = {
            ...data,
            id: d.id,
            joinedClassCodes: Array.isArray(data.joinedClassCodes) ? data.joinedClassCodes : [],
            quizHistory: Array.isArray(data.quizHistory) ? data.quizHistory : [],
            createdAt: safeTimestampToIso(data.createdAt),
            updatedAt: safeTimestampToIso(data.updatedAt)
          };
        });
        callbacks.onRemoteUpdate?.({ students: map });
      },
      (err) => handleSnapshotError(err, 'students')
    )
  );

  // 6. Study Notes: templates + user-owned (or all for admin)
  if (admin) {
    const nAll = query(collection(db, 'studyNotes'), limit(100));
    activeUnsubs.push(
      onSnapshot(
        nAll,
        (snap) => {
          templateNotesMap = {};
          ownedNotesMap = {};
          snap.forEach((d) => {
            const data = d.data() as StudyNote;
            const item: StudyNote = {
              ...data,
              id: d.id,
              definitions: Array.isArray(data.definitions) ? data.definitions : [],
              flashcards: Array.isArray(data.flashcards) ? data.flashcards : [],
              createdAt: safeTimestampToIso(data.createdAt),
              updatedAt: safeTimestampToIso(data.updatedAt)
            };
            if (item.isTemplate) templateNotesMap[d.id] = item;
            else ownedNotesMap[d.id] = item;
          });
          pushCombinedNotes();
        },
        (err) => handleSnapshotError(err, 'studyNotes')
      )
    );
  } else {
    const nTemplates = query(collection(db, 'studyNotes'), where('isTemplate', '==', true), limit(100));
    activeUnsubs.push(
      onSnapshot(
        nTemplates,
        (snap) => {
          templateNotesMap = {};
          snap.forEach((d) => {
            const data = d.data() as StudyNote;
            templateNotesMap[d.id] = {
              ...data,
              id: d.id,
              definitions: Array.isArray(data.definitions) ? data.definitions : [],
              flashcards: Array.isArray(data.flashcards) ? data.flashcards : [],
              createdAt: safeTimestampToIso(data.createdAt),
              updatedAt: safeTimestampToIso(data.updatedAt)
            };
          });
          pushCombinedNotes();
        },
        (err) => handleSnapshotError(err, 'studyNotes')
      )
    );

    const nOwned = query(collection(db, 'studyNotes'), where('ownerUid', '==', user.uid), limit(100));
    activeUnsubs.push(
      onSnapshot(
        nOwned,
        (snap) => {
          ownedNotesMap = {};
          snap.forEach((d) => {
            const data = d.data() as StudyNote;
            ownedNotesMap[d.id] = {
              ...data,
              id: d.id,
              definitions: Array.isArray(data.definitions) ? data.definitions : [],
              flashcards: Array.isArray(data.flashcards) ? data.flashcards : [],
              createdAt: safeTimestampToIso(data.createdAt),
              updatedAt: safeTimestampToIso(data.updatedAt)
            };
          });
          pushCombinedNotes();
        },
        (err) => handleSnapshotError(err, 'studyNotes')
      )
    );
  }
}

async function ensureUserDoc(user: User): Promise<void> {
  const ref = doc(db, 'users', user.uid);
  const displayName = String(user.displayName || 'StudyCraft User').slice(0, 80);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        displayName,
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(ref, {
        displayName,
        updatedAt: serverTimestamp()
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
  }
}

async function saveQuiz(quiz: StudyQuiz): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const admin = isUserAdmin(currentUser);
  const docId = sanitizeId(quiz.id, 'quiz');
  const questions = cleanQuestions(quiz.questions);
  if (!questions.length) return false;

  const ref = doc(db, 'quizzes', docId);
  try {
    const snap = await getDoc(ref);
    const owner: 'admin' | 'teacher' = admin && quiz.owner === 'admin' ? 'admin' : 'teacher';
    const isTemplate = admin ? Boolean(quiz.isTemplate) : false;

    if (!snap.exists()) {
      if (!admin && quiz.isTemplate) return false;
      await setDoc(ref, {
        id: docId,
        title: String(quiz.title || 'Untitled Quiz').trim().slice(0, 120) || 'Untitled Quiz',
        subject: normalizeSubject(quiz.subject),
        standard: clampStd(quiz.standard),
        owner,
        ownerName: String(quiz.ownerName || currentUser.displayName || 'Teacher').slice(0, 80),
        ownerUid: currentUser.uid,
        isTemplate,
        questions,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      const existingData = snap.data();
      if (!admin && existingData.ownerUid !== currentUser.uid) return false;
      const patch: Record<string, unknown> = {
        title: String(quiz.title || existingData.title || 'Untitled Quiz').trim().slice(0, 120),
        subject: normalizeSubject(quiz.subject),
        standard: clampStd(quiz.standard),
        ownerName: String(quiz.ownerName || existingData.ownerName || 'Teacher').slice(0, 80),
        questions,
        updatedAt: serverTimestamp()
      };
      if (admin) {
        patch.owner = quiz.owner === 'admin' ? 'admin' : 'teacher';
        patch.isTemplate = Boolean(quiz.isTemplate);
      }
      await updateDoc(ref, patch);
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `quizzes/${docId}`);
  }
}

async function deleteQuiz(quizId: string): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const docId = sanitizeId(quizId, 'quiz');
  try {
    await deleteDoc(doc(db, 'quizzes', docId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `quizzes/${docId}`);
  }
}

async function saveInteraction(site: StudyInteraction): Promise<boolean> {
  if (!currentUser || !isUserAdmin(currentUser)) return false;
  const validUrl = safeHttpUrl(site.url);
  if (!validUrl) return false;
  const docId = sanitizeId(site.id, 'int');
  const ref = doc(db, 'interactions', docId);
  const stdRaw = Math.round(Number(site.standard) || 0);
  const stdVal = stdRaw >= 1 && stdRaw <= 8 ? stdRaw : 0;
  const subjVal = String(site.subject || '').trim().slice(0, 40);
  const chapVal = String(site.chapter || '').trim().slice(0, 120);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        id: docId,
        name: String(site.name || 'Study Website').trim().slice(0, 120),
        url: validUrl,
        instructions: String(site.instructions || 'Explore the interactive activity.').trim().slice(0, 1500),
        standard: stdVal,
        subject: subjVal,
        chapter: chapVal,
        visibility: 'shared',
        ownerUid: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(ref, {
        name: String(site.name || 'Study Website').trim().slice(0, 120),
        url: validUrl,
        instructions: String(site.instructions || 'Explore the interactive activity.').trim().slice(0, 1500),
        standard: stdVal,
        subject: subjVal,
        chapter: chapVal,
        updatedAt: serverTimestamp()
      });
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `interactions/${docId}`);
  }
}

async function deleteInteraction(siteId: string): Promise<boolean> {
  if (!currentUser || !isUserAdmin(currentUser)) return false;
  const docId = sanitizeId(siteId, 'int');
  try {
    await deleteDoc(doc(db, 'interactions', docId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `interactions/${docId}`);
  }
}

async function saveClass(cls: StudyClassGroup): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const joinCode = String(cls.joinCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  if (joinCode.length !== 6) return false;
  const docId = sanitizeId(cls.id, 'cls');
  const ref = doc(db, 'classes', docId);
  const assignedQuizIds = Array.isArray(cls.assignedQuizIds)
    ? cls.assignedQuizIds.map((id) => sanitizeId(String(id), 'quiz')).slice(0, 50)
    : [];
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        id: docId,
        name: String(cls.name || 'Study Class').trim().slice(0, 100),
        standard: clampStd(cls.standard),
        joinCode,
        teacherName: String(cls.teacherName || currentUser.displayName || 'Teacher').slice(0, 80),
        ownerUid: currentUser.uid,
        visibility: 'shared',
        assignedQuizIds,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      const existingData = snap.data();
      if (!isUserAdmin(currentUser) && existingData.ownerUid !== currentUser.uid) return false;
      await updateDoc(ref, {
        name: String(cls.name || existingData.name).trim().slice(0, 100),
        standard: clampStd(cls.standard),
        teacherName: String(cls.teacherName || existingData.teacherName).slice(0, 80),
        assignedQuizIds,
        updatedAt: serverTimestamp()
      });
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `classes/${docId}`);
  }
}

async function deleteClass(classId: string): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const docId = sanitizeId(classId, 'cls');
  try {
    await deleteDoc(doc(db, 'classes', docId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `classes/${docId}`);
  }
}

async function saveStudyNote(note: StudyNote): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const admin = isUserAdmin(currentUser);
  const docId = sanitizeId(note.id, 'note');
  const definitions = cleanDefinitions(note.definitions);
  const flashcards = cleanFlashcards(note.flashcards);
  const ref = doc(db, 'studyNotes', docId);
  try {
    const snap = await getDoc(ref);
    const owner: 'admin' | 'teacher' = admin && note.owner === 'admin' ? 'admin' : 'teacher';
    const isTemplate = admin ? Boolean(note.isTemplate) : false;

    if (!snap.exists()) {
      if (!admin && note.isTemplate) return false;
      await setDoc(ref, {
        id: docId,
        title: String(note.title || 'Untitled Study Note').trim().slice(0, 120) || 'Untitled Study Note',
        subject: normalizeSubject(note.subject),
        standard: clampStd(note.standard),
        owner,
        ownerName: String(note.ownerName || currentUser.displayName || 'Teacher').slice(0, 80),
        ownerUid: currentUser.uid,
        isTemplate,
        summary: String(note.summary || '').trim().slice(0, 4000),
        definitions,
        flashcards,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      const existingData = snap.data();
      if (!admin && existingData.ownerUid !== currentUser.uid) return false;
      const patch: Record<string, unknown> = {
        title: String(note.title || existingData.title || 'Untitled Study Note').trim().slice(0, 120),
        subject: normalizeSubject(note.subject),
        standard: clampStd(note.standard),
        ownerName: String(note.ownerName || existingData.ownerName || 'Teacher').slice(0, 80),
        summary: String(note.summary || '').trim().slice(0, 4000),
        definitions,
        flashcards,
        updatedAt: serverTimestamp()
      };
      if (admin) {
        patch.owner = note.owner === 'admin' ? 'admin' : 'teacher';
        patch.isTemplate = Boolean(note.isTemplate);
      }
      await updateDoc(ref, patch);
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `studyNotes/${docId}`);
  }
}

async function deleteStudyNote(noteId: string): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const docId = sanitizeId(noteId, 'note');
  try {
    await deleteDoc(doc(db, 'studyNotes', docId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `studyNotes/${docId}`);
  }
}

async function saveSubmission(sub: StudySubmission): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const docId = sanitizeId(sub.id, 'sub');
  const ref = doc(db, 'submissions', docId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const subType = sub.type === 'website' ? 'website' : (sub.type === 'note' ? 'note' : 'quiz');
      const payload: Record<string, unknown> = {
        id: docId,
        type: subType,
        teacherName: String(sub.teacherName || currentUser.displayName || 'Teacher').slice(0, 80),
        ownerUid: currentUser.uid,
        status: 'pending',
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      if (subType === 'quiz') {
        payload.quizId = sanitizeId(sub.quizId || docId, 'quiz');
        payload.quizTitle = String(sub.quizTitle || 'Quiz').slice(0, 120);
        payload.subject = normalizeSubject(sub.subject || 'General Science');
        payload.standard = clampStd(sub.standard);
        payload.questions = cleanQuestions(sub.questions);
      } else if (subType === 'note') {
        payload.noteId = sanitizeId(sub.noteId || docId, 'note');
        payload.noteTitle = String(sub.noteTitle || 'Study Note').slice(0, 120);
        payload.subject = normalizeSubject(sub.subject || 'General Science');
        payload.standard = clampStd(sub.standard);
        payload.summary = String(sub.summary || '').trim().slice(0, 4000);
        payload.definitions = cleanDefinitions(sub.definitions);
        payload.flashcards = cleanFlashcards(sub.flashcards);
      } else {
        const validUrl = safeHttpUrl(sub.siteUrl || '');
        if (!validUrl) return false;
        payload.siteName = String(sub.siteName || 'Study Website').slice(0, 120);
        payload.siteUrl = validUrl;
        payload.instructions = String(sub.instructions || 'Interactive activity').slice(0, 1500);
      }
      await setDoc(ref, payload);
      return true;
    }
    return false;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `submissions/${docId}`);
  }
}

async function updateSubmissionStatus(
  subId: string,
  status: 'approved' | 'rejected',
  adminNote: string
): Promise<boolean> {
  if (!currentUser || !isUserAdmin(currentUser)) return false;
  const docId = sanitizeId(subId, 'sub');
  try {
    await updateDoc(doc(db, 'submissions', docId), {
      status,
      adminNote: String(adminNote || '').slice(0, 400),
      updatedAt: serverTimestamp()
    });
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `submissions/${docId}`);
  }
}

async function deleteSubmission(subId: string): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const docId = sanitizeId(subId, 'sub');
  try {
    await deleteDoc(doc(db, 'submissions', docId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `submissions/${docId}`);
  }
}

async function saveStudent(studentKeyRaw: string, student: StudyStudent): Promise<boolean> {
  if (!currentUser || !currentUser.emailVerified) return false;
  const docId = sanitizeId(studentKeyRaw, 'student');
  const ref = doc(db, 'students', docId);
  const safeAvatar: Record<string, string> = {};
  if (student.avatar && typeof student.avatar === 'object') {
    Object.keys(student.avatar)
      .slice(0, 12)
      .forEach((k) => {
        safeAvatar[k] = String(student.avatar[k] || '').slice(0, 60);
      });
  }
  const codes = Array.isArray(student.joinedClassCodes)
    ? student.joinedClassCodes.map((c) => String(c || '').toUpperCase().slice(0, 10)).slice(0, 30)
    : [];
  const totalAnswered = Math.max(0, Math.min(1000000, Math.floor(Number(student.totalAnswered) || 0)));
  const totalCorrect = Math.max(0, Math.min(totalAnswered, Math.floor(Number(student.totalCorrect) || 0)));
  const points = Math.max(0, Math.min(10000000, Math.floor(Number(student.points) || 0)));
  const currentStreak = Math.max(0, Math.min(100000, Math.floor(Number(student.currentStreak) || 0)));
  const bestStreak = Math.max(currentStreak, Math.min(100000, Math.floor(Number(student.bestStreak) || 0)));
  const diff = student.difficulty === 'easy' || student.difficulty === 'hard' ? student.difficulty : 'medium';
  const quizHistory = Array.isArray(student.quizHistory) ? student.quizHistory.slice(0, 30) : [];
  const xp = Math.max(0, Math.min(10000000, Math.floor(Number(student.xp) || 0)));
  const dailyStreak = Math.max(0, Math.min(10000, Math.floor(Number(student.dailyStreak) || 0)));
  const bestDailyStreak = Math.max(dailyStreak, Math.min(10000, Math.floor(Number(student.bestDailyStreak) || 0)));
  const lastStudyDate = String(student.lastStudyDate || '').slice(0, 20);
  const totalTimeSec = Math.max(0, Math.min(10000000, Number(student.totalTimeSec) || 0));
  const timedAnswers = Math.max(0, Math.min(1000000, Math.floor(Number(student.timedAnswers) || 0)));
  const avgSpeedSec = timedAnswers > 0
    ? Math.max(0, Math.min(300, Math.round((totalTimeSec / timedAnswers) * 10) / 10))
    : Math.max(0, Math.min(300, Number(student.avgSpeedSec) || 0));
  const unlockedAccessories = Array.isArray(student.unlockedAccessories)
    ? Array.from(new Set(student.unlockedAccessories.map((a) => String(a || '').slice(0, 40)))).slice(0, 30)
    : [];

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        id: docId,
        name: String(student.name || 'Student').trim().slice(0, 80),
        standard: clampStd(student.standard),
        ownerUid: currentUser.uid,
        avatar: safeAvatar,
        joinedClassCodes: codes,
        points,
        totalAnswered,
        totalCorrect,
        currentStreak,
        bestStreak,
        difficulty: diff,
        quizHistory,
        xp,
        dailyStreak,
        bestDailyStreak,
        lastStudyDate,
        totalTimeSec,
        timedAnswers,
        avgSpeedSec,
        unlockedAccessories,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      const existingData = snap.data();
      if (!isUserAdmin(currentUser) && existingData.ownerUid !== currentUser.uid) return false;
      // Preserve locked `standard` and take max of cumulative progress stats.
      const mergedAnswered = Math.max(Number(existingData.totalAnswered) || 0, totalAnswered);
      const mergedCorrect = Math.min(mergedAnswered, Math.max(Number(existingData.totalCorrect) || 0, totalCorrect));
      const mergedPoints = Math.max(Number(existingData.points) || 0, points);
      const mergedBestStreak = Math.max(Number(existingData.bestStreak) || 0, bestStreak);
      const mergedXp = Math.max(Number(existingData.xp) || 0, xp);
      const mergedBestDaily = Math.max(Number(existingData.bestDailyStreak) || 0, bestDailyStreak);
      const mergedCodes = Array.from(new Set([...(Array.isArray(existingData.joinedClassCodes) ? existingData.joinedClassCodes : []), ...codes])).slice(0, 30);
      const mergedUnlocked = Array.from(new Set([
        ...(Array.isArray(existingData.unlockedAccessories) ? existingData.unlockedAccessories : []),
        ...unlockedAccessories
      ])).slice(0, 30);

      await updateDoc(ref, {
        name: String(student.name || existingData.name).trim().slice(0, 80),
        avatar: safeAvatar,
        joinedClassCodes: mergedCodes,
        points: mergedPoints,
        totalAnswered: mergedAnswered,
        totalCorrect: mergedCorrect,
        currentStreak,
        bestStreak: mergedBestStreak,
        difficulty: diff,
        quizHistory,
        xp: mergedXp,
        dailyStreak: Math.max(Number(existingData.dailyStreak) || 0, dailyStreak),
        bestDailyStreak: mergedBestDaily,
        lastStudyDate: lastStudyDate || String(existingData.lastStudyDate || '').slice(0, 20),
        totalTimeSec: Math.max(Number(existingData.totalTimeSec) || 0, totalTimeSec),
        timedAnswers: Math.max(Number(existingData.timedAnswers) || 0, timedAnswers),
        avgSpeedSec,
        unlockedAccessories: mergedUnlocked,
        updatedAt: serverTimestamp()
      });
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `students/${docId}`);
  }
}

async function syncInitialMerge(localState: StudyLocalState, force = false): Promise<void> {
  if (!currentUser || !currentUser.emailVerified) return;
  lastLocalState = localState;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    callbacks.onSyncStatus?.('offline', 'Offline — will merge when back online');
    return;
  }
  if (!force && (mergedUid === currentUser.uid || mergeInFlightUid === currentUser.uid)) return;
  if (mergeInFlightUid === currentUser.uid) return;

  mergeInFlightUid = currentUser.uid;
  callbacks.onSyncStatus?.('syncing', 'Syncing local data...');

  const admin = isUserAdmin(currentUser);
  let partialErrorCount = 0;

  const tryStep = async (fn: () => Promise<void>) => {
    try {
      await fn();
    } catch (err) {
      partialErrorCount += 1;
      console.warn('Merge item skipped:', err);
    }
  };

  try {
    await tryStep(() => ensureUserDoc(currentUser!));

    // Merge quizzes (only admin writes templates; teachers write their own non-templates)
    const quizzes = Array.isArray(localState.quizzes) ? localState.quizzes : [];
    for (const q of quizzes) {
      if (q.isTemplate && !admin) continue;
      await tryStep(async () => {
        const docId = sanitizeId(q.id, 'quiz');
        const snap = await getDoc(doc(db, 'quizzes', docId));
        if (!snap.exists()) await saveQuiz(q);
      });
    }

    // Merge study notes (only admin writes templates; teachers write their own non-templates)
    const notes = Array.isArray(localState.studyNotes) ? localState.studyNotes : [];
    for (const n of notes) {
      if (n.isTemplate && !admin) continue;
      await tryStep(async () => {
        const docId = sanitizeId(n.id, 'note');
        const snap = await getDoc(doc(db, 'studyNotes', docId));
        if (!snap.exists()) await saveStudyNote(n);
      });
    }

    // Merge interactions (admin only)
    if (admin) {
      const sites = Array.isArray(localState.interactions) ? localState.interactions : [];
      for (const s of sites) {
        await tryStep(async () => {
          const docId = sanitizeId(s.id, 'int');
          const snap = await getDoc(doc(db, 'interactions', docId));
          if (!snap.exists()) await saveInteraction(s);
        });
      }
    }

    // Merge classes
    const classes = Array.isArray(localState.classes) ? localState.classes : [];
    for (const c of classes) {
      await tryStep(async () => {
        const docId = sanitizeId(c.id, 'cls');
        const snap = await getDoc(doc(db, 'classes', docId));
        if (!snap.exists()) await saveClass(c);
      });
    }

    // Merge pending submissions
    const subs = Array.isArray(localState.submissions) ? localState.submissions : [];
    for (const sub of subs) {
      if (sub.status !== 'pending') continue;
      await tryStep(async () => {
        const docId = sanitizeId(sub.id, 'sub');
        const snap = await getDoc(doc(db, 'submissions', docId));
        if (!snap.exists()) await saveSubmission(sub);
      });
    }

    // Merge students (non-destructive max-merge, preserves locked standard)
    const students = localState.students || {};
    for (const [k, stu] of Object.entries(students)) {
      if (stu && stu.name) {
        await tryStep(async () => {
          await saveStudent(k, stu);
        });
      }
    }

    mergedUid = currentUser.uid;
    if (partialErrorCount > 0) {
      callbacks.onSyncStatus?.('synced', 'Synced live (some local items skipped)');
    } else {
      callbacks.onSyncStatus?.('synced', 'Synced live');
    }
  } catch (err) {
    console.warn('Initial merge notice:', err);
    callbacks.onSyncStatus?.('offline', 'Offline backup active — will retry sync');
  } finally {
    mergeInFlightUid = null;
  }
}

/* =========================================================================
   QUIZ EXPORT FORMATTERS (JSON / CSV / Printable HTML / Markdown)
   ========================================================================= */
function escapeHtmlStr(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeCsvCell(val: string): string {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function sanitizeFileSlug(title: string): string {
  return String(title || 'studycraft-quiz')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'studycraft-quiz';
}

function formatQuizExport(
  quiz: StudyQuiz,
  format: ExportFormat,
  includeAnswerKey: boolean
): { fileName: string; mimeType: string; content: string } {
  const slug = sanitizeFileSlug(quiz.title);
  const qs = cleanQuestions(quiz.questions);
  const letters = ['A', 'B', 'C', 'D'];

  if (format === 'json') {
    const payload = {
      schema: 'studycraft-neo-quiz-v1',
      title: quiz.title,
      subject: quiz.subject,
      standard: Number(quiz.standard),
      ownerName: quiz.ownerName || 'Teacher',
      exportedAt: new Date().toISOString(),
      includeAnswerKey,
      questions: qs.map((q) =>
        includeAnswerKey
          ? q
          : { text: q.text, options: q.options, correctIndex: q.correctIndex, explanation: '' }
      )
    };
    return {
      fileName: `${slug}.json`,
      mimeType: 'application/json',
      content: JSON.stringify(payload, null, 2)
    };
  }

  if (format === 'csv') {
    const headers = includeAnswerKey
      ? ['Question #', 'Question', 'Option A', 'Option B', 'Option C', 'Option D', 'Correct Answer', 'Explanation']
      : ['Question #', 'Question', 'Option A', 'Option B', 'Option C', 'Option D'];
    const rows = [headers.map(escapeCsvCell).join(',')];
    qs.forEach((q, idx) => {
      const base = [
        String(idx + 1),
        q.text,
        q.options[0] || '',
        q.options[1] || '',
        q.options[2] || '',
        q.options[3] || ''
      ];
      if (includeAnswerKey) {
        base.push(`${letters[q.correctIndex] || 'A'}: ${q.options[q.correctIndex] || ''}`);
        base.push(q.explanation || '');
      }
      rows.push(base.map(escapeCsvCell).join(','));
    });
    return {
      fileName: `${slug}.csv`,
      mimeType: 'text/csv',
      content: rows.join('\n')
    };
  }

  if (format === 'md') {
    const lines: string[] = [
      `# ${quiz.title}`,
      '',
      `**Subject:** ${quiz.subject} | **Class:** ${quiz.standard} | **Questions:** ${qs.length}`,
      '',
      '---',
      ''
    ];
    qs.forEach((q, idx) => {
      lines.push(`### ${idx + 1}. ${q.text}`);
      lines.push('');
      q.options.forEach((opt, oi) => {
        lines.push(`- **${letters[oi]}.** ${opt}`);
      });
      if (includeAnswerKey) {
        lines.push('');
        lines.push(`> **Answer:** ${letters[q.correctIndex]}. ${q.options[q.correctIndex] || ''}`);
        if (q.explanation) lines.push(`> *Explanation:* ${q.explanation}`);
      }
      lines.push('');
    });
    return {
      fileName: `${slug}.md`,
      mimeType: 'text/markdown',
      content: lines.join('\n')
    };
  }

  // Printable HTML worksheet
  const itemsHtml = qs
    .map((q, idx) => {
      const optsHtml = q.options
        .map((opt, oi) => `<li style="margin:6px 0;"><strong>${letters[oi]}.</strong> ${escapeHtmlStr(opt)}</li>`)
        .join('');
      const ansHtml = includeAnswerKey
        ? `<div style="margin-top:8px;padding:8px 12px;background:#eef6ff;border-left:3px solid #2563eb;font-size:13px;"><strong>Answer:</strong> ${letters[q.correctIndex]}. ${escapeHtmlStr(q.options[q.correctIndex] || '')}${q.explanation ? `<br><em>${escapeHtmlStr(q.explanation)}</em>` : ''}</div>`
        : '';
      return `<div style="margin-bottom:18px;padding:12px 14px;border:1px solid #d4d4d8;border-radius:8px;break-inside:avoid;">
        <div style="font-weight:700;font-size:15px;margin-bottom:8px;">${idx + 1}. ${escapeHtmlStr(q.text)}</div>
        <ul style="list-style:none;padding-left:6px;margin:0;">${optsHtml}</ul>
        ${ansHtml}
      </div>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${escapeHtmlStr(quiz.title)} — Worksheet</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #111827; max-width: 820px; margin: 28px auto; padding: 0 20px; line-height: 1.5; }
  h1 { margin: 0 0 6px; font-size: 26px; }
  .meta { color: #4b5563; font-size: 14px; margin-bottom: 18px; padding-bottom: 12px; border-bottom: 2px solid #111827; }
  .name-line { display:flex; gap:24px; margin-bottom:22px; font-size:14px; }
  .name-line span { flex:1; border-bottom:1px solid #9ca3af; padding-bottom:4px; }
</style>
</head>
<body>
  <h1>${escapeHtmlStr(quiz.title)}</h1>
  <div class="meta">Subject: ${escapeHtmlStr(quiz.subject)} &nbsp;|&nbsp; Class ${escapeHtmlStr(String(quiz.standard))} &nbsp;|&nbsp; ${qs.length} Questions${includeAnswerKey ? ' &nbsp;|&nbsp; Teacher Answer Key Included' : ''}</div>
  <div class="name-line"><span>Name:</span><span>Date:</span></div>
  ${itemsHtml}
</body>
</html>`;

  return {
    fileName: `${slug}-worksheet.html`,
    mimeType: 'text/html',
    content: html
  };
}

function downloadQuizLocal(quiz: StudyQuiz, format: ExportFormat, includeAnswerKey: boolean): { ok: boolean; fileName: string } {
  const pkg = formatQuizExport(quiz, format, includeAnswerKey);
  const blob = new Blob([pkg.content], { type: `${pkg.mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = pkg.fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { ok: true, fileName: pkg.fileName };
}

/* =========================================================================
   GOOGLE AUTH + REST FETCH HELPER
   ========================================================================= */
async function googleApiFetch(url: string, init: RequestInit = {}): Promise<{ ok: boolean; status: number; data?: unknown; error?: string; reauthRequired?: boolean }> {
  if (!cachedAccessToken) {
    return { ok: false, status: 401, reauthRequired: true, error: 'Please sign in with Google again to grant Drive & Classroom access.' };
  }
  const headers = new Headers(init.headers || {});
  headers.set('Authorization', `Bearer ${cachedAccessToken}`);
  const res = await fetch(url, { ...init, headers });
  if (res.status === 401) {
    cachedAccessToken = null;
    emitAuthState();
    return { ok: false, status: 401, reauthRequired: true, error: 'Google session expired. Please reconnect with Google.' };
  }
  if (!res.ok) {
    let errText = `Google API error (${res.status})`;
    try {
      const json = (await res.json()) as { error?: { message?: string } };
      if (json?.error?.message) errText = json.error.message;
    } catch {
      // ignore parse failure
    }
    return { ok: false, status: res.status, error: errText };
  }
  if (res.status === 204) return { ok: true, status: 204 };
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const data = await res.json();
    return { ok: true, status: res.status, data };
  }
  const text = await res.text();
  return { ok: true, status: res.status, data: text };
}

/* =========================================================================
   GOOGLE DRIVE v3 API
   ========================================================================= */
async function saveQuizToDrive(
  quiz: StudyQuiz,
  format: ExportFormat,
  includeAnswerKey: boolean
): Promise<{ ok: boolean; file?: Record<string, unknown>; error?: string; reauthRequired?: boolean }> {
  const pkg = formatQuizExport(quiz, format, includeAnswerKey);
  const metadata = {
    name: pkg.fileName,
    mimeType: pkg.mimeType,
    appProperties: {
      app: 'studycraft-neo',
      kind: 'quiz',
      format,
      standard: String(clampStd(quiz.standard))
    }
  };

  const boundary = 'studycraft_boundary_' + Date.now().toString(36);
  const body =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: ${pkg.mimeType}; charset=UTF-8\r\n\r\n` +
    `${pkg.content}\r\n` +
    `--${boundary}--`;

  const result = await googleApiFetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink,createdTime,modifiedTime,appProperties',
    {
      method: 'POST',
      headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body
    }
  );
  if (!result.ok) return result;
  return { ok: true, file: result.data as Record<string, unknown> };
}

async function listDriveQuizFiles(): Promise<{ ok: boolean; files?: Array<Record<string, unknown>>; error?: string; reauthRequired?: boolean }> {
  const q = encodeURIComponent("appProperties has { key='app' and value='studycraft-neo' } and trashed = false");
  const fields = encodeURIComponent('files(id,name,mimeType,webViewLink,createdTime,modifiedTime,appProperties)');
  const result = await googleApiFetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&orderBy=modifiedTime desc&pageSize=30`);
  if (!result.ok) return result;
  const data = (result.data || {}) as { files?: Array<Record<string, unknown>> };
  return { ok: true, files: Array.isArray(data.files) ? data.files : [] };
}

async function importDriveQuizFile(fileId: string): Promise<{ ok: boolean; quiz?: StudyQuiz; error?: string; reauthRequired?: boolean }> {
  const safeId = encodeURIComponent(String(fileId || ''));
  const result = await googleApiFetch(`https://www.googleapis.com/drive/v3/files/${safeId}?alt=media`);
  if (!result.ok) return result;
  try {
    const parsed = (typeof result.data === 'string' ? JSON.parse(result.data) : result.data) as Record<string, unknown>;
    const questions = cleanQuestions(parsed.questions);
    if (!questions.length) {
      return { ok: false, error: 'This file does not contain valid StudyCraft quiz questions.' };
    }
    const quiz: StudyQuiz = {
      id: `quiz_drv_${Date.now().toString(36)}`,
      title: String(parsed.title || 'Imported Drive Quiz').slice(0, 120),
      subject: normalizeSubject(String(parsed.subject || 'General Science')),
      standard: clampStd(parsed.standard),
      owner: 'teacher',
      ownerName: String(parsed.ownerName || currentUser?.displayName || 'Teacher').slice(0, 80),
      isTemplate: false,
      questions,
      createdAt: new Date().toISOString()
    };
    return { ok: true, quiz };
  } catch {
    return { ok: false, error: 'Could not parse JSON quiz file from Google Drive.' };
  }
}

async function deleteDriveQuizFile(fileId: string): Promise<{ ok: boolean; error?: string; reauthRequired?: boolean }> {
  const safeId = encodeURIComponent(String(fileId || ''));
  const result = await googleApiFetch(`https://www.googleapis.com/drive/v3/files/${safeId}`, { method: 'DELETE' });
  if (!result.ok) return result;
  return { ok: true };
}

/* =========================================================================
   GOOGLE CLASSROOM v1 API
   ========================================================================= */
async function listClassroomCourses(teacherOnly = false): Promise<{ ok: boolean; courses?: Array<Record<string, unknown>>; error?: string; reauthRequired?: boolean }> {
  const param = teacherOnly ? 'teacherId=me&' : '';
  const result = await googleApiFetch(`https://classroom.googleapis.com/v1/courses?${param}courseStates=ACTIVE&pageSize=30`);
  if (!result.ok) return result;
  const data = (result.data || {}) as { courses?: Array<Record<string, unknown>> };
  return { ok: true, courses: Array.isArray(data.courses) ? data.courses : [] };
}

async function getCourseRoster(courseId: string): Promise<{ ok: boolean; students?: Array<Record<string, unknown>>; teachers?: Array<Record<string, unknown>>; error?: string; reauthRequired?: boolean }> {
  const safeId = encodeURIComponent(String(courseId || ''));
  const [stuRes, tchRes] = await Promise.all([
    googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeId}/students?pageSize=50`),
    googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeId}/teachers?pageSize=20`)
  ]);
  if (!stuRes.ok) return stuRes;
  const stuData = (stuRes.data || {}) as { students?: Array<Record<string, unknown>> };
  const tchData = (tchRes.ok ? tchRes.data || {} : {}) as { teachers?: Array<Record<string, unknown>> };
  return {
    ok: true,
    students: Array.isArray(stuData.students) ? stuData.students : [],
    teachers: Array.isArray(tchData.teachers) ? tchData.teachers : []
  };
}

async function listCourseFeed(courseId: string): Promise<{
  ok: boolean;
  announcements?: Array<Record<string, unknown>>;
  courseWork?: Array<Record<string, unknown>>;
  materials?: Array<Record<string, unknown>>;
  error?: string;
  reauthRequired?: boolean;
}> {
  const safeId = encodeURIComponent(String(courseId || ''));
  const [annRes, cwRes, matRes] = await Promise.all([
    googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeId}/announcements?pageSize=20`),
    googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeId}/courseWork?pageSize=20`),
    googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeId}/courseWorkMaterials?pageSize=20`)
  ]);
  if (annRes.reauthRequired || cwRes.reauthRequired || matRes.reauthRequired) {
    return { ok: false, reauthRequired: true, error: 'Google session expired. Please reconnect with Google.' };
  }
  const annData = (annRes.ok ? annRes.data || {} : {}) as { announcements?: Array<Record<string, unknown>> };
  const cwData = (cwRes.ok ? cwRes.data || {} : {}) as { courseWork?: Array<Record<string, unknown>> };
  const matData = (matRes.ok ? matRes.data || {} : {}) as { courseWorkMaterial?: Array<Record<string, unknown>> };
  return {
    ok: true,
    announcements: Array.isArray(annData.announcements) ? annData.announcements : [],
    courseWork: Array.isArray(cwData.courseWork) ? cwData.courseWork : [],
    materials: Array.isArray(matData.courseWorkMaterial) ? matData.courseWorkMaterial : []
  };
}

async function listCourseSubmissions(courseId: string, courseWorkId: string): Promise<{ ok: boolean; submissions?: Array<Record<string, unknown>>; error?: string; reauthRequired?: boolean }> {
  const safeCourse = encodeURIComponent(String(courseId || ''));
  const safeWork = encodeURIComponent(String(courseWorkId || ''));
  const result = await googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeCourse}/courseWork/${safeWork}/studentSubmissions?pageSize=50`);
  if (!result.ok) return result;
  const data = (result.data || {}) as { studentSubmissions?: Array<Record<string, unknown>> };
  return { ok: true, submissions: Array.isArray(data.studentSubmissions) ? data.studentSubmissions : [] };
}

async function postQuizAnnouncement(
  courseId: string,
  text: string,
  driveLink?: string
): Promise<{ ok: boolean; announcement?: Record<string, unknown>; error?: string; reauthRequired?: boolean }> {
  const safeCourse = encodeURIComponent(String(courseId || ''));
  const validLink = driveLink ? safeHttpUrl(driveLink) : null;
  const payload: Record<string, unknown> = {
    text: String(text || '').trim().slice(0, 2000),
    state: 'PUBLISHED'
  };
  if (validLink) {
    payload.materials = [{ link: { url: validLink } }];
  }
  const result = await googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeCourse}/announcements`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!result.ok) return result;
  return { ok: true, announcement: result.data as Record<string, unknown> };
}

async function createQuizCourseWork(
  courseId: string,
  title: string,
  description: string,
  maxPoints: number,
  driveLink?: string
): Promise<{ ok: boolean; courseWork?: Record<string, unknown>; error?: string; reauthRequired?: boolean }> {
  const safeCourse = encodeURIComponent(String(courseId || ''));
  const validLink = driveLink ? safeHttpUrl(driveLink) : null;
  const payload: Record<string, unknown> = {
    title: String(title || 'Quiz Assignment').trim().slice(0, 200),
    description: String(description || '').trim().slice(0, 2000),
    workType: 'ASSIGNMENT',
    state: 'PUBLISHED',
    maxPoints: Math.max(0, Math.min(1000, Math.round(Number(maxPoints) || 100)))
  };
  if (validLink) {
    payload.materials = [{ link: { url: validLink } }];
  }
  const result = await googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeCourse}/courseWork`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!result.ok) return result;
  return { ok: true, courseWork: result.data as Record<string, unknown> };
}

async function shareWebsiteMaterial(
  courseId: string,
  title: string,
  description: string,
  url: string
): Promise<{ ok: boolean; material?: Record<string, unknown>; error?: string; reauthRequired?: boolean }> {
  const validUrl = safeHttpUrl(url);
  if (!validUrl) return { ok: false, error: 'Please provide a valid http(s) website URL.' };
  const safeCourse = encodeURIComponent(String(courseId || ''));
  const payload = {
    title: String(title || 'Interactive Study Website').trim().slice(0, 200),
    description: String(description || '').trim().slice(0, 2000),
    state: 'PUBLISHED',
    materials: [{ link: { url: validUrl } }]
  };
  const result = await googleApiFetch(`https://classroom.googleapis.com/v1/courses/${safeCourse}/courseWorkMaterials`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!result.ok) return result;
  return { ok: true, material: result.data as Record<string, unknown> };
}

/* =========================================================================
   PUBLIC BRIDGE
   ========================================================================= */
async function signInWithGoogle(
  localState?: StudyLocalState,
  options?: { includeGoogleApis?: boolean }
): Promise<{ ok: boolean; error?: string; code?: string; redirected?: boolean }> {
  const includeGoogleApis = Boolean(options?.includeGoogleApis);
  lastAuthError = '';
  if (localState) lastLocalState = localState;

  try {
    const provider = buildProvider(includeGoogleApis);
    const cred = await signInWithPopup(auth, provider);
    const oauthCred = GoogleAuthProvider.credentialFromResult(cred);
    if (oauthCred?.accessToken) {
      cachedAccessToken = oauthCred.accessToken;
    }
    currentUser = cred.user;
    emitAuthState();
    await testConnection();
    startListeners(cred.user);
    if (localState) {
      await syncInitialMerge(localState);
    }
    return { ok: true };
  } catch (err) {
    const info = describeAuthError(err);
    lastAuthError = info.message;

    // On mobile/strict browsers where popups are blocked, fall back to redirect sign-in.
    // Do NOT redirect on auth/unauthorized-domain because redirect fails identically.
    if (info.canFallbackRedirect) {
      try {
        callbacks.onSyncStatus?.('syncing', info.message);
        await signInWithRedirect(auth, buildProvider(includeGoogleApis));
        return { ok: false, redirected: true, code: info.code, error: info.message };
      } catch (redirErr) {
        const rInfo = describeAuthError(redirErr);
        lastAuthError = rInfo.message;
        callbacks.onSyncStatus?.('error', rInfo.message);
        return { ok: false, code: rInfo.code, error: rInfo.message };
      }
    }

    callbacks.onSyncStatus?.(
      info.code === 'auth/unauthorized-domain' ? 'error' : 'offline',
      info.message
    );
    return { ok: false, code: info.code, error: info.message };
  }
}

async function connectGoogleApis(): Promise<{ ok: boolean; error?: string; code?: string; redirected?: boolean }> {
  if (!currentUser) {
    return signInWithGoogle(lastLocalState || undefined, { includeGoogleApis: true });
  }
  lastAuthError = '';
  try {
    const provider = buildProvider(true);
    const cred = await reauthenticateWithPopup(currentUser, provider);
    const oauthCred = GoogleAuthProvider.credentialFromResult(cred);
    if (oauthCred?.accessToken) {
      cachedAccessToken = oauthCred.accessToken;
    }
    emitAuthState();
    return { ok: true };
  } catch (err) {
    const info = describeAuthError(err);
    lastAuthError = info.message;
    if (info.canFallbackRedirect) {
      try {
        await signInWithRedirect(auth, buildProvider(true));
        return { ok: false, redirected: true, code: info.code, error: info.message };
      } catch (redirErr) {
        const rInfo = describeAuthError(redirErr);
        return { ok: false, code: rInfo.code, error: rInfo.message };
      }
    }
    return { ok: false, code: info.code, error: info.message };
  }
}

async function signOutGoogle(): Promise<void> {
  cachedAccessToken = null;
  mergedUid = null;
  mergeInFlightUid = null;
  lastAuthError = '';
  cleanupListeners();
  await signOut(auth);
  currentUser = null;
  emitAuthState();
  callbacks.onSyncStatus?.('offline', 'Offline backup active');
}

function bindNetworkListeners(): void {
  if (networkListenersBound || typeof window === 'undefined') return;
  networkListenersBound = true;

  window.addEventListener('offline', () => {
    clearRetryTimer();
    callbacks.onSyncStatus?.('offline', 'Offline — changes saved locally');
  });

  window.addEventListener('online', () => {
    if (!currentUser) return;
    retryAttempt = 0;
    clearRetryTimer();
    callbacks.onSyncStatus?.('syncing', 'Reconnecting...');
    enableNetwork(db).catch(() => {});
    startListeners(currentUser, true);
    if (lastLocalState && mergedUid !== currentUser.uid) {
      syncInitialMerge(lastLocalState).catch(() => {});
    }
  });
}

function init(nextCallbacks: CloudSyncCallbacks): void {
  callbacks = nextCallbacks || {};
  bindNetworkListeners();

  // Complete any redirect-based sign-in gracefully (mobile fallback)
  getRedirectResult(auth)
    .then((res) => {
      if (res?.user) {
        const oauthCred = GoogleAuthProvider.credentialFromResult(res);
        if (oauthCred?.accessToken) {
          cachedAccessToken = oauthCred.accessToken;
        }
        currentUser = res.user;
        emitAuthState();
        startListeners(res.user);
      }
    })
    .catch((err) => {
      const info = describeAuthError(err);
      lastAuthError = info.message;
      callbacks.onSyncStatus?.(
        info.code === 'auth/unauthorized-domain' ? 'error' : 'offline',
        info.message
      );
    });

  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    if (!user) {
      cachedAccessToken = null;
      mergedUid = null;
      mergeInFlightUid = null;
      cleanupListeners();
      emitAuthState();
      if (!lastAuthError) {
        callbacks.onSyncStatus?.('offline', 'Local backup active');
      }
      return;
    }
    emitAuthState();
    await testConnection();
    startListeners(user);
  });
}

const StudyCraftCloud = {
  init,
  signInWithGoogle,
  connectGoogleApis,
  signOutGoogle,
  isSignedIn: () => Boolean(currentUser),
  hasAccessToken: () => Boolean(cachedAccessToken),
  isAdmin: () => isUserAdmin(currentUser),
  getLastAuthError: () => lastAuthError,
  syncInitialMerge,
  saveQuiz,
  deleteQuiz,
  saveStudyNote,
  deleteStudyNote,
  saveInteraction,
  deleteInteraction,
  saveClass,
  deleteClass,
  saveSubmission,
  updateSubmissionStatus,
  deleteSubmission,
  saveStudent,
  formatQuizExport,
  downloadQuizLocal,
  saveQuizToDrive,
  listDriveQuizFiles,
  importDriveQuizFile,
  deleteDriveQuizFile,
  listClassroomCourses,
  getCourseRoster,
  listCourseFeed,
  listCourseSubmissions,
  postQuizAnnouncement,
  createQuizCourseWork,
  shareWebsiteMaterial
};

declare global {
  interface Window {
    StudyCraftCloud?: typeof StudyCraftCloud;
  }
}

window.StudyCraftCloud = StudyCraftCloud;

export default StudyCraftCloud;
