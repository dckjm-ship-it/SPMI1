import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from "firebase/auth";
import { auth } from "../firebase";
import { createUserProfile, getUserProfile, UserProfile } from "../services/userService";

export type UserRole = 'admin' | 'p2mpp' | 'auditi' | 'auditor' | 'senat' | 'pimpinan';

export type User = {
  uid: string;
  username: string;
  role: UserRole;
  name: string;
  email: string;
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, pass: string, remember?: boolean) => Promise<boolean>;
  register: (username: string, pass: string, name: string, role: UserRole) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  getUsers: () => Promise<User[]>; // Changed to Promise
  deleteUser: (uid: string) => Promise<void>; // Changed to Promise
  updateUser: (uid: string, updates: { name?: string; role?: UserRole; password?: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch user profile from Firestore
        const profile = await getUserProfile(firebaseUser.uid);
        if (profile) {
          setUser({ ...profile, uid: firebaseUser.uid, email: firebaseUser.email || '' });
        } else {
          // Fallback if profile doesn't exist (shouldn't happen ideally)
          setUser({ 
            uid: firebaseUser.uid, 
            username: firebaseUser.email?.split('@')[0] || 'user', 
            role: 'auditi', 
            name: firebaseUser.displayName || 'User',
            email: firebaseUser.email || ''
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (username: string, pass: string, remember: boolean = true) => {
    try {
      // Append domain if not present to support simple username login
      const email = username.includes('@') ? username : `${username}@polinema.ac.id`;
      
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      await signInWithEmailAndPassword(auth, email, pass);
      return true;
    } catch (error: any) {
      console.error("Login failed", error);
      
      // Auto-seed admin account if it doesn't exist
      if ((username === 'admin' || username === 'admin@polinema.ac.id') && pass === 'admin123') {
        const email = 'admin@polinema.ac.id';
        try {
          // Attempt to create the admin user since it wasn't found
          const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
          
          // Create admin profile
          await createUserProfile(userCredential.user.uid, {
            email,
            username: 'admin',
            name: 'Administrator',
            role: 'admin'
          });
          
          return true;
        } catch (createError) {
          console.error("Failed to auto-create admin", createError);
        }
      }
      
      return false;
    }
  };

  const register = async (username: string, pass: string, name: string, role: UserRole) => {
    try {
      const email = username.includes('@') ? username : `${username}@polinema.ac.id`;
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      
      // Create profile in Firestore
      await createUserProfile(userCredential.user.uid, {
        email,
        username,
        name,
        role
      });

      // Explicitly set user state to ensure immediate login with correct role
      // This overrides any potential race condition from onAuthStateChanged
      setUser({
        uid: userCredential.user.uid,
        email,
        username,
        name,
        role
      });
      
      return true;
    } catch (error) {
      console.error("Registration failed", error);
      return false;
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  // Admin Management Functions
  const getUsers = async () => {
    // This should ideally be a real-time listener or a fetch from 'users' collection
    // For now, let's implement a fetch from the service
    const { getAllUsers } = await import("../services/userService");
    const profiles = await getAllUsers();
    return profiles.map(p => ({
      uid: p.uid,
      username: p.username,
      name: p.name,
      role: p.role,
      email: p.email
    }));
  };

  const deleteUser = async (uid: string) => {
    const { deleteUserProfile } = await import("../services/userService");
    await deleteUserProfile(uid);
    // Note: Deleting from Auth is harder (requires Admin SDK or cloud functions). 
    // This only deletes the profile from Firestore. 
    // The user can still 'auth' but won't have a profile/role.
  };

  const updateUser = async (uid: string, updates: { name?: string; role?: UserRole; password?: string }) => {
    const { updateUserProfile } = await import("../services/userService");
    // Update Firestore Profile
    await updateUserProfile(uid, {
      ...(updates.name && { name: updates.name }),
      ...(updates.role && { role: updates.role }),
    });
    
    // Password update requires re-authentication or Admin SDK, so skipping for client-side simple implementation
    // or we could use updatePassword(auth.currentUser, newPass) if it's the logged-in user.
    // For admin updating others, it's not possible with client SDK easily.
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      register, 
      logout, 
      isAuthenticated: !!user,
      getUsers,
      deleteUser,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
