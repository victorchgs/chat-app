import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'

const IS_IOS = Platform.OS === 'ios'

type CustomKeyboardViewProps = {
  children: React.ReactNode
  inChat: boolean
}

export function CustomKeyboardView({
  children,
  inChat,
}: CustomKeyboardViewProps) {
  let kavConfig = {}
  let scrollViewCondfig = {}

  if (inChat) {
    kavConfig = { keyboardVerticalOffset: 90 }
    scrollViewCondfig = { contentContainerStyle: { flex: 1 } }
  }

  return (
    <KeyboardAvoidingView
      behavior={IS_IOS ? 'padding' : 'height'}
      {...kavConfig}
      style={{ flex: 1 }}
    >
      <ScrollView
        bounces={false}
        {...scrollViewCondfig}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
