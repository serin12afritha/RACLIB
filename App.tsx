import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './lib/firebase';
import { resolveUserSession, type AuthSessionState } from './lib/firestoreService';
import { AdminDashboard } from './components/AdminDashboard';
import { EntryAuthView } from './components/EntryAuthView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { StudentPortal } from './components/StudentPortal';

function RaclibAppContent() {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSessionState | null>(null);
  const [authNotice, setAuthNotice] = useState('');

  const loadSessionForUser = useCallback(async (user: User | null) => {
    if (!user) {
      setSession(null);
      setAuthReady(true);
      return;
    }
    try {
      const resolved = await resolveUserSession(user);
      if (auth.currentUser?.uid !== user.uid) {
        return;
      }
      setSession(resolved);
      setAuthNotice('');
    } catch (err) {
      if (auth.currentUser?.uid !== user.uid) {
        return;
      }
      setAuthNotice(err instanceof Error ? err.message : 'Unable to verify user profile.');
      setSession(null);
    } finally {
      setAuthReady(true);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      void loadSessionForUser(user);
    });
    return unsubscribe;
  }, [loadSessionForUser]);

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#EDE3D2] flex items-center justify-center p-6">
        <div className="text-center space-y-2.5">
          <p className="font-display text-3xl font-semibold tracking-wide text-[#343A25]">RACLIB</p>
          <p className="text-xs tracking-wider uppercase text-[#5C5142]">
            Opening College Library Services
          </p>
        </div>
      </div>
    );
  }

  if (session && (session.role === 'super_admin' || session.role === 'admin')) {
    return <AdminDashboard session={session} />;
  }

  if (session && session.role === 'student') {
    return <StudentPortal session={session} />;
  }

  return (
    <EntryAuthView
      session={session}
      authNotice={authNotice}
      onError={(msg) => setAuthNotice(msg)}
      onSessionRefresh={async () => {
        await loadSessionForUser(auth.currentUser || firebaseUser);
      }}
    />
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <RaclibAppContent />
    </ErrorBoundary>
  );
}
