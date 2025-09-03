import FontAwesome from '@expo/vector-icons/FontAwesome'
import { useFonts } from 'expo-font'
import { Stack, useRouter, useSegments } from 'expo-router'
import { hideAsync, preventAutoHideAsync } from 'expo-splash-screen'
import { useEffect } from 'react'
import { StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider'
import '@/global.css'
import { AuthContextProvider, useAuth } from '@/context/auth-context'

preventAutoHideAsync()

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  })

  useEffect(() => {
    if (error) {
      throw error
    }
  }, [error])

  useEffect(() => {
    if (loaded) {
      hideAsync()
    }
  }, [loaded])

  if (!loaded) {
    return null
  }

  return (
    <AuthContextProvider>
      <GluestackUIProvider mode="light">
        <StatusBar barStyle="dark-content" />
        <SafeAreaView className="flex-1">
          <RootLayoutNav />
        </SafeAreaView>
      </GluestackUIProvider>
    </AuthContextProvider>
  )
}

function RootLayoutNav() {
  const { isAuthenticated } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  // biome-ignore lint/correctness/useExhaustiveDependencies: <not necessary>
  useEffect(() => {
    if (typeof isAuthenticated === 'undefined') {
      return
    }

    const inApp = segments[0] === '(app)'

    if (isAuthenticated && !inApp) {
      router.replace('/home')
    } else if (isAuthenticated === false) {
      router.replace('/sign-in')
    }
  }, [isAuthenticated])

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="sign-in" options={{ headerShown: false }} />
      <Stack.Screen name="sign-up" options={{ headerShown: false }} />
      <Stack.Screen name="(app)" options={{ headerShown: false }} />
    </Stack>
  )
}
