import { Stack } from 'expo-router'

import { HomeHeader } from '@/components/home-header'

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="home" options={{ header: () => <HomeHeader /> }} />
      <Stack.Screen name="chat-room" options={{ headerShown: false }} />
    </Stack>
  )
}
