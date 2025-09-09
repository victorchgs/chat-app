import { doc, getDoc, setDoc } from '@firebase/firestore'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import { createContext, useContext, useEffect, useState } from 'react'

import { auth, db } from '@/firebaseConfig'

export type AppUser = User & {
  username?: string
  profileUrl?: string
}

type AuthContextType = {
  currentUser: AppUser | null
  isAuthenticated: boolean | undefined
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  register: (
    email: string,
    password: string,
    username: string,
    profileUrl: string
  ) => Promise<{ success: boolean; error?: string }>
}

export const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isAuthenticated: undefined,
  login: async () => ({ success: false, error: 'Not implemented' }),
  logout: async () => null,
  register: async () => ({ success: false, error: 'Not implemented' }),
})

export function AuthContextProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(
    undefined
  )

  // biome-ignore lint/correctness/useExhaustiveDependencies: <must be like this>
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true)
        updateUserData(user)
      } else {
        setIsAuthenticated(false)
        setCurrentUser(null)
      }
    })

    return unsub
  }, [])

  async function login(email: string, password: string) {
    try {
      await signInWithEmailAndPassword(auth, email, password)

      return { success: true }
    } catch (error) {
      return { success: false, msg: (error as Error).message }
    }
  }

  async function logout() {
    try {
      await signOut(auth)

      return { success: true }
    } catch (error) {
      return { success: false, msg: (error as Error).message }
    }
  }

  async function register(
    email: string,
    password: string,
    username: string,
    profileUrl: string
  ) {
    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      await setDoc(doc(db, 'users', response?.user?.uid), {
        username,
        profileUrl,
        userId: response?.user?.uid,
      })

      return { success: true, data: response?.user }
    } catch (error) {
      return { success: false, msg: (error as Error).message }
    }
  }

  async function updateUserData(user: User) {
    const docRef = doc(db, 'users', user.uid)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      const data = docSnap.data()

      setCurrentUser({
        ...user,
        username: data.username,
        profileUrl: data.profileUrl,
      })
    } else {
      setCurrentUser(user)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const value = useContext(AuthContext)

  if (!value) {
    throw new Error('useAuth must be used within an AuthContextProvider')
  }

  return value
}
