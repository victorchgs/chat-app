import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'

const IS_IOS = Platform.OS === 'ios'

type CustomKeyboardViewProps = {
  children: React.ReactNode
}

export function CustomKeyboardView({ children }: CustomKeyboardViewProps) {
  return (
    <KeyboardAvoidingView
      behavior={IS_IOS ? 'padding' : 'height'}
      className="bg-slate-50 px-12"
      style={{ flex: 1 }}
    >
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
