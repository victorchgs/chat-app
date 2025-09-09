import { ScrollView } from 'react-native'

import type { AppUser } from '@/context/auth-context'
import { MessageItem } from './message-item'

type MessagesListProps = {
  messages: never[]
  currentUser: AppUser
}

export function MessagesList({ messages, currentUser }: MessagesListProps) {
  return (
    <ScrollView
      contentContainerStyle={{ paddingTop: 10 }}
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
