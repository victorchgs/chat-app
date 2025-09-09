import { ScrollView } from 'react-native'

import type { AppUser } from '@/context/auth-context'
import type { Message } from './chat-item'
import { MessageItem } from './message-item'

type MessagesListProps = {
  messages: Message[]
  currentUser: AppUser | null
  scrollViewRef: React.RefObject<ScrollView | null>
}

export function MessagesList({
  messages,
  currentUser,
  scrollViewRef,
}: MessagesListProps) {
  return (
    <ScrollView
      contentContainerStyle={{ paddingTop: 10 }}
      ref={scrollViewRef}
      showsVerticalScrollIndicator={false}
    >
      {messages.map((message, index) => {
        return (
          <MessageItem
            currentUser={currentUser}
            key={index}
            message={message}
          />
        )
      })}
    </ScrollView>
  )
}
