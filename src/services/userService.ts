import { db } from "../firebase";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs } from "firebase/firestore";
import { UserRole } from "../context/AuthContext";

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  username: string; // Keep username for legacy/display purposes
}

export const createUserProfile = async (uid: string, data: Omit<UserProfile, "uid">) => {
  await setDoc(doc(db, "users", uid), { ...data, uid });
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data() as UserProfile;
  }
  return null;
};

export const getAllUsers = async (): Promise<UserProfile[]> => {
  const querySnapshot = await getDocs(collection(db, "users"));
  return querySnapshot.docs.map(doc => doc.data() as UserProfile);
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  await updateDoc(doc(db, "users", uid), data);
};

export const deleteUserProfile = async (uid: string) => {
  await deleteDoc(doc(db, "users", uid));
};
