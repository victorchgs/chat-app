import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  type Timestamp,
} from '@firebase/firestore'
import type { Router } from 'expo-router'
import { useEffect, useState } from 'react'

import { Box } from '@/components/ui/box'
import { HStack } from '@/components/ui/hstack'
import { Image } from '@/components/ui/image'
import { Pressable } from '@/components/ui/pressable'
import { Text } from '@/components/ui/text'
import type { AppUser } from '@/context/auth-context'
import { db } from '@/firebaseConfig'
import type { DbUser } from '@/services/getUsers'
import { getRoomId } from '@/utils/get-room-id'
import { formatDate } from '@/utils/format-date'

export type Message = {
  userId: string
  text: string
  createdAt: Timestamp
}

type ChatItemProps = {
  item: DbUser
  noBorder?: boolean
  router: Router
  currentUser: AppUser | null
}

export function ChatItem({
  item,
  noBorder,
  router,
  currentUser,
}: ChatItemProps) {
  const [lastMessage, setLastMessage] = useState<Message | null | undefined>(
    undefined
  )

  const renderTime = () => {
    if (lastMessage) {
      const date = lastMessage.createdAt

      return formatDate(new Date(date.seconds * 1000))
    }
  }

  const renderLastMessage = () => {
    if (typeof lastMessage === 'undefined') {
      return 'Carregando...'
    }

    if (lastMessage) {
      if (currentUser?.uid === lastMessage.userId) {
        return `Você: ${lastMessage.text}`
      }

      return lastMessage.text
    }

    return 'Diga Oi 👋'
  }

  useEffect(() => {
    if (currentUser?.uid && item?.userId) {
      const roomId = getRoomId(currentUser.uid, item.userId)
      const docRef = doc(db, 'rooms', roomId)
      const messagesRef = collection(docRef, 'messages')
      const q = query(messagesRef, orderBy('createdAt', 'desc'))

      const unsub = onSnapshot(q, (snapshot) => {
        const allMessages = snapshot.docs.map((messageDoc) => {
          return messageDoc.data()
        })

        setLastMessage(allMessages[0] ? allMessages[0] : null)
      })

      return () => unsub()
    }
  }, [currentUser, item])

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/chat-room', params: item })}
    >
      <HStack
        className={`mx-4 mb-4 items-center gap-3 ${
          noBorder ? '' : 'border-b border-b-neutral-200'
        } pb-4`}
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
            <Text className="font-medium text-neutral-500" size="sm">
              {renderTime()}
            </Text>
          </HStack>
          <Text
            className="font-medium text-neutral-500"
            numberOfLines={1}
            size="md"
          >
            {renderLastMessage()}
          </Text>
        </Box>
      </HStack>
    </Pressable>
  )
}
