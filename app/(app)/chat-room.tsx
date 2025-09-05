import { useLocalSearchParams } from 'expo-router'

import { Box } from '@/components/ui/box'
import { Text } from '@/components/ui/text'

export default function ChatRoom() {
  const item = useLocalSearchParams()

  console.log(item)

  return (
    <Box>
      <Text>Chat Room</Text>
    </Box>
  )
}
