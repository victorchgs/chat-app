import { CustomKeyboardView } from '@/components/custom-keyboard-view'
import { SignUpForm } from '@/components/sign-up-form'
import { Box } from '@/components/ui/box'
import { Center } from '@/components/ui/center'
import { VStack } from '@/components/ui/vstack'

export default function SignUp() {
  return (
    <CustomKeyboardView>
      <VStack className="px-12 pt-20" space="4xl">
        <Center>
          <Box className="h-32 w-32 bg-secondary-500" />
        </Center>
        <SignUpForm />
      </VStack>
    </CustomKeyboardView>
  )
}
