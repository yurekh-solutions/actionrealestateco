import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { type User } from 'firebase/auth'
import { onAuthChange, getUserProfile } from '../firebase/auth'

interface UserProfile {
  name: string
  email: string
  phone: string
  favorites: string[]
  inquiries: any[]
  createdAt: string
}

interface AuthContextType {
  user: User | null
  profile: UserProfile | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string, phone?: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthChange(async (user) => {
      setUser(user)
      if (user) {
        const profileData = await getUserProfile(user.uid)
        setProfile(profileData as UserProfile)
      } else {
        setProfile(null)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const login = async (email: string, password: string) => {
    const { login: firebaseLogin } = await import('../firebase/auth')
    await firebaseLogin(email, password)
  }

  const register = async (email: string, password: string, name: string, phone?: string) => {
    const { register: firebaseRegister } = await import('../firebase/auth')
    await firebaseRegister(email, password, name, phone)
  }

  const logout = async () => {
    const { logout: firebaseLogout } = await import('../firebase/auth')
    await firebaseLogout()
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
