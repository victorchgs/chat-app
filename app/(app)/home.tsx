import { useEffect, useState } from 'react'

import { ChatList } from '@/components/chat-list'
import { Box } from '@/components/ui/box'
import { Center } from '@/components/ui/center'
import { Spinner } from '@/components/ui/spinner'
import { useAuth } from '@/context/auth-context'
import { type DbUser, getUsers } from '@/services/getUsers'

export default function Home() {
  const [users, setUsers] = useState<DbUser[]>([])

  const { currentUser } = useAuth()

  useEffect(() => {
    const fetchUsers = async () => {
      if (currentUser?.uid) {
        const data = await getUsers({ currentUserUid: currentUser.uid })

        setUsers(data)
      }
    }

    fetchUsers()
  }, [currentUser])

  return (
    <Box className="flex-1 bg-slate-50">
      {users.length > 0 ? (
        <ChatList currentUser={currentUser} users={users} />
      ) : (
        <Center className="flex-1">
          <Spinner className="text-secondary-500" size="large" />
        </Center>
      )}
    </Box>
  )
}
