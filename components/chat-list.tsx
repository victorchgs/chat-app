import { useRouter } from 'expo-router'
import { FlatList } from 'react-native'

import { ChatItem } from '@/components/chat-item'
import { Box } from '@/components/ui/box'
import type { AppUser } from '@/context/auth-context'
import type { DbUser } from '@/services/getUsers'

type ChatListProps = {
  users: DbUser[]
  currentUser: AppUser | null
}

export function ChatList({ users, currentUser }: ChatListProps) {
  const router = useRouter()

  return (
    <Box className="flex-1">
      <FlatList
        contentContainerStyle={{ flex: 1, paddingVertical: 25 }}
        data={users}
        // keyExtractor={(item) => Math.random()}
        renderItem={({ item, index }) => (
          <ChatItem
            currentUser={currentUser}
            item={item}
            noBorder={index + 1 === users.length}
            router={router}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </Box>
  )
}
