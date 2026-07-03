import { auth, db } from './config'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User
} from 'firebase/auth'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'

export const login = async (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password)
}

export const register = async (email: string, password: string, name: string, phone?: string) => {
  const result = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(result.user, { displayName: name })
  await setDoc(doc(db, 'users', result.user.uid), {
    name,
    email,
    phone: phone || '',
    createdAt: new Date().toISOString(),
    favorites: [],
    inquiries: []
  })
  return result
}

export const logout = async () => {
  return signOut(auth)
}

export const onAuthChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback)
}

export const getUserProfile = async (uid: string) => {
  const docRef = doc(db, 'users', uid)
  const docSnap = await getDoc(docRef)
  return docSnap.exists() ? docSnap.data() : null
}

export const updateUserProfile = async (uid: string, data: any) => {
  const docRef = doc(db, 'users', uid)
  await updateDoc(docRef, data)
}

export const addToFavorites = async (uid: string, propertyId: string) => {
  const profile = await getUserProfile(uid)
  const favorites = profile?.favorites || []
  if (!favorites.includes(propertyId)) {
    await updateDoc(doc(db, 'users', uid), {
      favorites: [...favorites, propertyId]
    })
  }
}

export const removeFromFavorites = async (uid: string, propertyId: string) => {
  const profile = await getUserProfile(uid)
  const favorites = profile?.favorites || []
  await updateDoc(doc(db, 'users', uid), {
    favorites: favorites.filter((id: string) => id !== propertyId)
  })
}

export const addInquiry = async (uid: string, inquiry: any) => {
  const profile = await getUserProfile(uid)
  const inquiries = profile?.inquiries || []
  await updateDoc(doc(db, 'users', uid), {
    inquiries: [...inquiries, { ...inquiry, createdAt: new Date().toISOString() }]
  })
}
