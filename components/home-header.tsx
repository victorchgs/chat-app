import { LogOut, User } from 'lucide-react-native'
import { Platform, Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Box } from '@/components/ui/box'
import { HStack } from '@/components/ui/hstack'
import { Icon } from '@/components/ui/icon'
import { Image } from '@/components/ui/image'
import { Menu, MenuItem, MenuItemLabel } from '@/components/ui/menu'
import { Text } from '@/components/ui/text'
import { useAuth } from '@/context/auth-context'

const IS_IOS = Platform.OS === 'ios'

export function HomeHeader() {
  const { top } = useSafeAreaInsets()
  const { currentUser, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  if (!currentUser) {
    return
  }

  return (
    <HStack
      className="items-center justify-between rounded-b-3xl bg-secondary-500 px-5 pb-6 shadow"
      style={{ paddingTop: IS_IOS ? top : top + 10 }}
    >
      <Box>
        <Text className="font-medium text-slate-50" size="2xl">
          Chats
        </Text>
      </Box>
      <Box>
        <Menu
          crossOffset={43}
          placement="left"
          trigger={({ ...triggerProps }) => {
            return (
              <Pressable {...triggerProps}>
                <Image
                  alt="User profile image"
                  className="rounded-full"
                  size="sm"
                  source={{ uri: currentUser?.profileUrl }}
                  style={{ aspectRatio: 1 }}
                />
              </Pressable>
            )
          }}
        >
          <MenuItem key="Profile" textValue="Profile">
            <Icon as={User} className="mr-2" size="lg" />
            <MenuItemLabel size="lg">Perfil</MenuItemLabel>
          </MenuItem>
          <MenuItem key="Sign out" onPress={handleLogout} textValue="Sign out">
            <Icon as={LogOut} className="mr-2" size="lg" />
            <MenuItemLabel size="lg">Sign out</MenuItemLabel>
          </MenuItem>
        </Menu>
      </Box>
    </HStack>
  )
}
