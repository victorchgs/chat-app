import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const IS_IOS = Platform.OS === 'ios'

type CustomKeyboardViewProps = {
  children: React.ReactNode
}

export function CustomKeyboardView({ children }: CustomKeyboardViewProps) {
  return (
    <SafeAreaView className="bg-slate-50" style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={IS_IOS ? 'padding' : 'height'}
        className="px-12"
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
    </SafeAreaView>
  )
}
