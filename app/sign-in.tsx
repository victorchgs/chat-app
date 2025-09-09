import { CustomKeyboardView } from '@/components/custom-keyboard-view'
import { SignInForm } from '@/components/sign-in-form'
import { Box } from '@/components/ui/box'
import { Center } from '@/components/ui/center'
import { VStack } from '@/components/ui/vstack'

export default function SignIn() {
  return (
    <CustomKeyboardView>
      <VStack className="flex-1 px-12 pt-20" space="4xl">
        <Center>
          <Box className="h-48 w-48 bg-secondary-500" />
        </Center>
        <SignInForm />
      </VStack>
    </CustomKeyboardView>
  )
}
