import { Box } from '@/components/ui/box'
import { Text } from '@/components/ui/text'
import type { AppUser } from '@/context/auth-context'
import type { Message } from './chat-item'

type MessageItemProps = {
  message: Message
  currentUser: AppUser | null
}

export function MessageItem({ message, currentUser }: MessageItemProps) {
  if (currentUser?.uid === message?.userId) {
    return (
      <Box className="mr-3 mb-3 flex-row justify-end">
        <Box className="flex self-end rounded-2xl border border-neutral-200 bg-white p-3">
          <Text size="xl">{message.text}</Text>
        </Box>
      </Box>
    )
  }
  return (
    <Box className="mb-3 ml-3">
      <Box className="flex self-start rounded-2xl border border-indigo-200 bg-indigo-100 p-3 px-4">
        <Text size="xl">{message.text}</Text>
      </Box>
    </Box>
  )
}
