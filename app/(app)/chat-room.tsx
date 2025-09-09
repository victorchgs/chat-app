import { useLocalSearchParams, useRouter } from 'expo-router'
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  Timestamp,
} from 'firebase/firestore'
import { Send } from 'lucide-react-native'
import { useEffect, useRef, useState } from 'react'
import { Alert, Keyboard } from 'react-native'

import { ChatRoomHeader } from '@/components/chat-room-header'
import { CustomKeyboardView } from '@/components/custom-keyboard-view'
import { MessagesList } from '@/components/messages-list'
import { Box } from '@/components/ui/box'
import { Divider } from '@/components/ui/divider'
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input'
import { Pressable } from '@/components/ui/pressable'
import { useAuth } from '@/context/auth-context'
import { db } from '@/firebaseConfig'
import type { DbUser } from '@/services/getUsers'
import { getRoomId } from '@/utils/get-room-id'

export default function ChatRoom() {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const scrollViewRef = useRef(null)

  const item = useLocalSearchParams() as DbUser
  const router = useRouter()
  const { currentUser } = useAuth()

  const handleSendMessage = async () => {
    const message = text.trim()

    if (!(message && currentUser)) {
      return
    }

    try {
      const roomId = getRoomId(currentUser?.uid, item.userId)
      const docRef = doc(db, 'rooms', roomId)
      const messagesRef = collection(docRef, 'messages')

      await addDoc(messagesRef, {
        userId: currentUser?.uid,
        text: message,
        profileUrl: currentUser.profileUrl,
        senderName: currentUser.username,
        createdAt: Timestamp.fromDate(new Date()),
      })

      setText('')
    } catch (error) {
      Alert.alert('Message', (error as Error).message)
    }
  }

  const updateScrollView = () => {
    setTimeout(() => {
      scrollViewRef?.current?.scrollToEnd({ animated: true })
    }, 100)
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: <must be runned only once>
  useEffect(() => {
    const createRoomIfNotExists = async () => {
      if (currentUser) {
        const roomId = getRoomId(currentUser?.uid, item.userId)

        await setDoc(doc(db, 'rooms', roomId), {
          roomId,
          createdAt: Timestamp.fromDate(new Date()),
        })
      }
    }

    createRoomIfNotExists()

    if (currentUser) {
      const roomId = getRoomId(currentUser.uid, item.userId)
      const docRef = doc(db, 'rooms', roomId)
      const messagesRef = collection(docRef, 'messages')
      const q = query(messagesRef, orderBy('createdAt', 'asc'))

      const unsub = onSnapshot(q, (snapshot) => {
        const allMessages = snapshot.docs.map((messageDoc) => {
          return messageDoc.data()
        })

        setMessages([...allMessages])
      })

      return unsub
    }
  }, [])

  useEffect(() => {
    updateScrollView()
  }, [messages])

  useEffect(() => {
    const KeyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      updateScrollView
    )

    return () => {
      KeyboardDidShowListener.remove()
    }
  }, [])

  return (
    <CustomKeyboardView inChat={true}>
      <Box className="flex-1">
        <ChatRoomHeader router={router} user={item} />
        <Divider />
        <Box className="flex-1 justify-between overflow-visible">
          <Box className="flex-1">
            <MessagesList
              currentUser={currentUser}
              messages={messages}
              scrollViewRef={scrollViewRef}
            />
          </Box>
          <Box className="mx-3 mb-8">
            <Input className="rounded-full" size="xl">
              <InputField
                onChangeText={setText}
                placeholder="Digite uma mensagem..."
                value={text}
              />
              <InputSlot className="pr-3">
                <Pressable onPress={handleSendMessage}>
                  <InputIcon as={Send} />
                </Pressable>
              </InputSlot>
            </Input>
          </Box>
        </Box>
      </Box>
    </CustomKeyboardView>
  )
}
