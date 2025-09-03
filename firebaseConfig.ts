import AsyncStorage from '@react-native-async-storage/async-storage'
import { initializeApp } from 'firebase/app'
import { getReactNativePersistence, initializeAuth } from 'firebase/auth'
import { collection, getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBPwnou2lRaR-vQgMbsGkmb12yzd8DIcSE',
  authDomain: 'chat-app-7c3bc.firebaseapp.com',
  projectId: 'chat-app-7c3bc',
  storageBucket: 'chat-app-7c3bc.firebasestorage.app',
  messagingSenderId: '1014260725071',
  appId: '1:1014260725071:web:7c1dbf38ba7116849c413a',
}

const app = initializeApp(firebaseConfig)

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
})
export const db = getFirestore(app)
export const usersRef = collection(db, 'users')
export const roomsRef = collection(db, 'rooms')
