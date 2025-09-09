import { type Router, Stack } from 'expo-router'
import { ChevronLeft, Phone, Video } from 'lucide-react-native'

import { Box } from '@/components/ui/box'
import { HStack } from '@/components/ui/hstack'
import { Icon } from '@/components/ui/icon'
import { Image } from '@/components/ui/image'
import { Pressable } from '@/components/ui/pressable'
import { Text } from '@/components/ui/text'
import type { DbUser } from '@/services/getUsers'

type ChatRoomHeaderProps = {
  user: DbUser
  router: Router
}

export function ChatRoomHeader({ user, router }: ChatRoomHeaderProps) {
  return (
    <Stack.Screen
      options={{
        title: '',
        headerShadowVisible: false,
        headerLeft: () => (
          <HStack className="items-center" space="xl">
            <Pressable onPress={() => router.back()}>
              <Icon as={ChevronLeft} className="h-12 w-12" />
            </Pressable>
            <HStack className="items-center" space="md">
              <Image
                alt="image"
                className="rounded-full"
                size="sm"
                source={{
                  uri: user.profileUrl,
                }}
              />
              <Text className="font-medium text-neutral-700" size="2xl">
                {user.username}
              </Text>
            </HStack>
          </HStack>
        ),
        headerRight: () => (
          <HStack className="items-center" space="md">
            <Icon as={Phone} size="2xl" />
            <Icon as={Video} size="2xl" />
          </HStack>
        ),
      }}
    />
  )
}
