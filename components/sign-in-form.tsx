import { useRouter } from 'expo-router'
import { AlertCircle, EyeIcon, EyeOffIcon } from 'lucide-react-native'
import { useState } from 'react'

import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button'
import {
  FormControl,
  FormControlError,
  FormControlErrorIcon,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from '@/components/ui/form-control'
import { HStack } from '@/components/ui/hstack'
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input'
import { Text } from '@/components/ui/text'
import { VStack } from '@/components/ui/vstack'
import { useAuth } from '@/context/auth-context'
import { useAppToast } from '@/hooks/useAppToast'
import { isValidEmail, isValidPassword } from '@/utils/form-validation'

export function SignInForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isEmailInvalid, setIsEmailInvalid] = useState(false)
  const [isPasswordInvalid, setIsPasswordInvalid] = useState(false)
  const [emailErrorMessage, setEmailErrorMessage] = useState('')
  const [passwordErrorMessage, setPasswordErrorMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()
  const { showToast } = useAppToast()
  const { login } = useAuth()

  const handleEmailChange = (text: string) => {
    setEmail(text)

    if (isEmailInvalid) {
      setIsEmailInvalid(false)
      setEmailErrorMessage('')
    }
  }

  const handlePasswordChange = (text: string) => {
    setPassword(text)

    if (isPasswordInvalid) {
      setIsPasswordInvalid(false)
      setPasswordErrorMessage('')
    }
  }

  const validateInput = () => {
    let hasError = false

    if (!(email && isValidEmail(email))) {
      setIsEmailInvalid(true)
      setEmailErrorMessage('Por favor, insira um e-mail válido')

      hasError = true
    }

    if (!(password && isValidPassword(password))) {
      setIsPasswordInvalid(true)
      setPasswordErrorMessage('A senha deve ter pelo menos 8 caracteres')

      hasError = true
    }

    return !hasError
  }

  const resetForm = () => {
    setEmail('')
    setPassword('')
    setIsEmailInvalid(false)
    setIsPasswordInvalid(false)
    setEmailErrorMessage('')
    setPasswordErrorMessage('')
    setShowPassword(false)
  }

  const handleSubmit = async () => {
    if (!validateInput()) {
      return
    }

    setIsLoading(true)

    try {
      const response = await login(email, password)

      if (response.success) {
        showToast('success', 'outline', 'Login realizado com sucesso')
        resetForm()
      } else {
        showToast('error', 'outline', 'Email ou senha incorretos')
      }
    } catch (error) {
      // biome-ignore lint/suspicious/noConsole: <necessary>
      console.error('Erro no processo de login:', error)
      showToast('error', 'outline', 'Ocorreu um erro inesperado.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <VStack space="4xl">
      <Text
        bold
        className="text-center text-typography-900 leading-tight tracking-wider"
        size="4xl"
      >
        Acesse sua conta
      </Text>
      <VStack space="md">
        <VStack space="xl">
          <FormControl
            isDisabled={false}
            isInvalid={isEmailInvalid}
            isReadOnly={false}
            isRequired={false}
            size="lg"
          >
            <FormControlLabel>
              <FormControlLabelText>E-mail</FormControlLabelText>
            </FormControlLabel>
            <Input className="my-1 rounded-lg" isDisabled={isLoading} size="lg">
              <InputField
                onChangeText={handleEmailChange}
                placeholder="exemplo@email.com"
                type="text"
                value={email}
              />
            </Input>
            <FormControlError>
              <FormControlErrorIcon as={AlertCircle} className="text-red-500" />
              <FormControlErrorText className="text-red-500" size="md">
                {emailErrorMessage}
              </FormControlErrorText>
            </FormControlError>
          </FormControl>
          <FormControl
            isDisabled={false}
            isInvalid={isPasswordInvalid}
            isReadOnly={false}
            isRequired={false}
            size="lg"
          >
            <FormControlLabel>
              <FormControlLabelText>Senha</FormControlLabelText>
            </FormControlLabel>
            <Input className="my-1 rounded-lg" isDisabled={isLoading} size="lg">
              <InputField
                onChangeText={handlePasswordChange}
                placeholder="********"
                type={showPassword ? 'text' : 'password'}
                value={password}
              />
              <InputSlot
                className="pr-3"
                onPress={() => {
                  if (!isLoading) {
                    setShowPassword(!showPassword)
                  }
                }}
              >
                <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
              </InputSlot>
            </Input>
            <FormControlError>
              <FormControlErrorIcon as={AlertCircle} className="text-red-500" />
              <FormControlErrorText className="text-red-500" size="md">
                {passwordErrorMessage}
              </FormControlErrorText>
            </FormControlError>
          </FormControl>
        </VStack>
        <Button
          className="self-end font-semibold"
          isDisabled={isLoading}
          variant="link"
        >
          <ButtonText>Esqueceu a senha?</ButtonText>
        </Button>
        <VStack space="sm">
          <Button
            isDisabled={isLoading}
            onPress={handleSubmit}
            size="lg"
            variant="solid"
          >
            {isLoading ? (
              <ButtonSpinner className="color-secondary-400" />
            ) : (
              <ButtonText>Entrar</ButtonText>
            )}
          </Button>
          <HStack className="items-center justify-center" space="sm">
            <Text className="font-semibold">Não possui uma conta?</Text>
            <Button
              className="font-bold"
              isDisabled={isLoading}
              onPress={() => router.push('/sign-up')}
              variant="link"
            >
              <ButtonText>Cadastre-se</ButtonText>
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </VStack>
  )
}
