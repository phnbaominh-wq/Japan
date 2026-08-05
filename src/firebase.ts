import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  getDocs,
  onSnapshot,
  getDocFromServer,
  Unsubscribe
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { UserAccount, PracticeSessionResult, DisplaySettings, ReminderConfig } from './types';

// 1. Initialize Firebase App and Firestore database
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId); /* CRITICAL: Required database ID */
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// 2. Standard Operation Types & Error Handler
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// 3. Boot Connection Test
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firestore connection check: client is offline or starting up.");
    }
    return false;
  }
}

// 4. Authentication Methods
export async function signInWithGoogle(): Promise<FirebaseUser> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    throw error;
  }
}

export async function signOutUser(): Promise<void> {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Sign Out Error:', error);
    throw error;
  }
}

// 5. Firestore User Helpers
export async function syncFirebaseUserDoc(fbUser: FirebaseUser, existingUser?: Partial<UserAccount>): Promise<UserAccount> {
  const userRef = doc(db, 'users', fbUser.uid);
  const path = `users/${fbUser.uid}`;

  try {
    const snap = await getDoc(userRef);
    const isOwnerEmail = fbUser.email === 'phnbaominh@gmail.com';

    if (snap.exists()) {
      const data = snap.data() as UserAccount;
      // If user is designated admin email, ensure isAdmin is set
      if (isOwnerEmail && !data.isAdmin) {
        await updateDoc(userRef, { isAdmin: true });
        return { ...data, isAdmin: true };
      }
      return data;
    } else {
      const today = new Date().toISOString().split('T')[0];
      const newUser: UserAccount & { email?: string } = {
        id: fbUser.uid,
        username: fbUser.displayName ? fbUser.displayName.replace(/\s+/g, '_').toLowerCase() : `learner_${fbUser.uid.slice(0, 5)}`,
        displayName: fbUser.displayName || 'Học viên Nhật Ngữ',
        isAdmin: isOwnerEmail,
        avatar: '🌸',
        createdAt: Date.now(),
        xp: existingUser?.xp || 100,
        streak: existingUser?.streak || 1,
        lastStudyDate: today,
        dailyGoalMinutes: existingUser?.dailyGoalMinutes || 15,
        completedLessonIds: existingUser?.completedLessonIds || ['u1_l1'],
        currentRoadmapStage: existingUser?.currentRoadmapStage || 1,
        customRoadmapNotes: existingUser?.customRoadmapNotes || 'Học viên đăng nhập qua Google Firebase Cloud',
        email: fbUser.email || undefined
      };

      await setDoc(userRef, newUser);
      return newUser;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveUserToFirestore(user: UserAccount): Promise<void> {
  if (!auth.currentUser) return;
  const path = `users/${user.id}`;
  try {
    const userRef = doc(db, 'users', user.id);
    await setDoc(userRef, user, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// 6. Firestore Practice Sessions Helpers
export async function savePracticeSessionToFirestore(session: PracticeSessionResult): Promise<void> {
  if (!auth.currentUser) return;
  const path = `sessions/${session.id}`;
  try {
    const sessionRef = doc(db, 'sessions', session.id);
    await setDoc(sessionRef, {
      id: session.id,
      userId: auth.currentUser.uid,
      username: session.username,
      timestamp: session.timestamp,
      script: session.script,
      mode: session.mode,
      totalQuestions: session.totalQuestions,
      correctCount: session.correctCount,
      wrongCount: session.wrongCount,
      accuracy: session.accuracy,
      durationSeconds: session.durationSeconds,
      usedWhiteboard: session.usedWhiteboard,
      notes: session.notes || '',
      createdAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeUserSessions(
  userId: string,
  isAdmin: boolean,
  onUpdate: (sessions: PracticeSessionResult[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const path = 'sessions';
  try {
    const sessionsCol = collection(db, 'sessions');
    const q = isAdmin
      ? query(sessionsCol, orderBy('timestamp', 'desc'))
      : query(sessionsCol, where('userId', '==', userId), orderBy('timestamp', 'desc'));

    return onSnapshot(
      q,
      (snapshot) => {
        const list: PracticeSessionResult[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          list.push({
            id: d.id,
            userId: data.userId,
            username: data.username,
            timestamp: data.timestamp,
            script: data.script,
            mode: data.mode,
            totalQuestions: data.totalQuestions,
            correctCount: data.correctCount,
            wrongCount: data.wrongCount,
            accuracy: data.accuracy,
            durationSeconds: data.durationSeconds,
            itemsTested: [],
            usedWhiteboard: data.usedWhiteboard,
            notes: data.notes
          });
        });
        onUpdate(list);
      },
      (error) => {
        if (onError) onError(error);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function subscribeAllUsers(
  onUpdate: (users: UserAccount[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const path = 'users';
  try {
    const usersCol = collection(db, 'users');
    return onSnapshot(
      usersCol,
      (snapshot) => {
        const list: UserAccount[] = [];
        snapshot.forEach((d) => {
          list.push(d.data() as UserAccount);
        });
        onUpdate(list);
      },
      (error) => {
        if (onError) onError(error);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
