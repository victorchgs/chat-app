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
import {
  isValidEmail,
  isValidPassword,
  isValidProfileUrl,
} from '@/utils/form-validation'

export function SignUpForm() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [profileUrl, setProfileUrl] = useState('')
  const [isUsernameInvalid, setIsUsernameInvalid] = useState(false)
  const [isEmailInvalid, setIsEmailInvalid] = useState(false)
  const [isPasswordInvalid, setIsPasswordInvalid] = useState(false)
  const [isProfileUrlInvalid, setIsProfileUrlInvalid] = useState(false)
  const [usernameErrorMessage, setUsernameErrorMessage] = useState('')
  const [emailErrorMessage, setEmailErrorMessage] = useState('')
  const [passwordErrorMessage, setPasswordErrorMessage] = useState('')
  const [profileUrlErrorMessage, setProfileUrlErrorMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()
  const { showToast } = useAppToast()
  const { register } = useAuth()

  const handleUsernameChange = (text: string) => {
    setUsername(text)

    if (isUsernameInvalid) {
      setIsUsernameInvalid(false)
      setUsernameErrorMessage('')
    }
  }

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

  const handleProfileUrlChange = (text: string) => {
    setProfileUrl(text)

    if (isProfileUrlInvalid) {
      setIsProfileUrlInvalid(false)
      setProfileUrlErrorMessage('')
    }
  }

  const validateInput = () => {
    let hasError = false

    if (!(username || username.length >= 3)) {
      setIsUsernameInvalid(true)
      setUsernameErrorMessage(
        'O nome de usuário deve ter pelo menos 3 caracteres'
      )

      hasError = true
    }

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

    if (!(profileUrl && isValidProfileUrl(profileUrl))) {
      setIsProfileUrlInvalid(true)
      setProfileUrlErrorMessage('A URL de perfil é obrigatória')
      hasError = true
    }

    return !hasError
  }

  const resetForm = () => {
    setUsername('')
    setEmail('')
    setPassword('')
    setProfileUrl('')
    setIsUsernameInvalid(false)
    setIsEmailInvalid(false)
    setIsPasswordInvalid(false)
    setIsProfileUrlInvalid(false)
    setUsernameErrorMessage('')
    setEmailErrorMessage('')
    setPasswordErrorMessage('')
    setProfileUrlErrorMessage('')
    setShowPassword(false)
  }

  const handleSubmit = async () => {
    if (!validateInput()) {
      return
    }

    setIsLoading(true)

    try {
      const response = await register(email, password, username, profileUrl)

      if (response.success) {
        showToast('success', 'outline', 'Cadastro realizado com sucesso')
        resetForm()
      } else {
        showToast('error', 'outline', 'Este e-mail já foi registrado')
      }
    } catch (error) {
      // biome-ignore lint/suspicious/noConsole: <necessary>
      console.error('Erro no processo de cadastro:', error)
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
        Crie sua conta
      </Text>
      <VStack space="xl">
        <FormControl
          isDisabled={false}
          isInvalid={isUsernameInvalid}
          isReadOnly={false}
          isRequired={false}
          size="lg"
        >
          <FormControlLabel>
            <FormControlLabelText>Nome de usuário</FormControlLabelText>
          </FormControlLabel>
          <Input className="my-1 rounded-lg" isDisabled={isLoading} size="lg">
            <InputField
              onChangeText={handleUsernameChange}
              placeholder="Seu nome"
              type="text"
              value={username}
            />
          </Input>
          <FormControlError>
            <FormControlErrorIcon as={AlertCircle} className="text-red-500" />
            <FormControlErrorText className="text-red-500" size="md">
              {usernameErrorMessage}
            </FormControlErrorText>
          </FormControlError>
        </FormControl>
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
        <FormControl
          isDisabled={false}
          isInvalid={isProfileUrlInvalid}
          isReadOnly={false}
          isRequired={false}
          size="lg"
        >
          <FormControlLabel>
            <FormControlLabelText>URL de perfil</FormControlLabelText>
          </FormControlLabel>
          <Input className="my-1 rounded-lg" isDisabled={isLoading} size="lg">
            <InputField
              onChangeText={handleProfileUrlChange}
              placeholder="URL"
              type="text"
              value={profileUrl}
            />
          </Input>
          <FormControlError>
            <FormControlErrorIcon as={AlertCircle} className="text-red-500" />
            <FormControlErrorText className="text-red-500" size="md">
              {profileUrlErrorMessage}
            </FormControlErrorText>
          </FormControlError>
        </FormControl>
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
              <ButtonText>Cadastrar</ButtonText>
            )}
          </Button>
          <HStack className="items-center justify-center" space="sm">
            <Text className="font-semibold">Já possui uma conta?</Text>
            <Button
              className="font-bold"
              isDisabled={isLoading}
              onPress={() => router.push('/sign-in')}
              variant="link"
            >
              <ButtonText>Entrar</ButtonText>
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </VStack>
  )
}
