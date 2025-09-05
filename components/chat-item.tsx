import type { Router } from 'expo-router'

import { Box } from '@/components/ui/box'
import { HStack } from '@/components/ui/hstack'
import { Image } from '@/components/ui/image'
import { Text } from '@/components/ui/text'
import type { DbUser } from '@/services/getUsers'
import { Pressable } from './ui/pressable'

type ChatItemProps = {
  item: DbUser
  noBorder?: boolean
  router: Router
}

export function ChatItem({ item, noBorder, router }: ChatItemProps) {
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/chat-room', params: item })}
    >
      <HStack
        className={`mx-4 mb-4 items-center gap-3 ${noBorder ? '' : 'border-b border-b-neutral-200'} pb-4`}
      >
        <Image
          alt="image"
          className="rounded-full"
          size="sm"
          source={{
            uri: item.profileUrl,
          }}
        />
        <Box className="flex-1">
          <HStack className="justify-between">
            <Text className="font-semibold text-neutral-800" size="lg">
              {item.username}
            </Text>
            <Text className="font-medium text-neutral-500" size="lg">
              Hora
            </Text>
          </HStack>
          <Text className="font-medium text-neutral-500" size="md">
            Mensagem
          </Text>
        </Box>
      </HStack>
    </Pressable>
  )
}
