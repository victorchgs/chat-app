import {
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
} from '@/components/ui/toast'

export function useAppToast() {
  const toast = useToast()

  const showToast = (
    action: 'success' | 'info' | 'warning' | 'error' | 'muted',
    variant: 'solid' | 'outline',
    message: string
  ) => {
    const id = Math.random().toString()

    const titleMap = {
      success: 'Sucesso',
      info: 'Informação',
      warning: 'Aviso',
      error: 'Erro',
      muted: 'Notificação',
    }

    const title = titleMap[action] || 'Notificação'

    if (!toast.isActive(id)) {
      toast.show({
        id,
        placement: 'top',
        duration: 3000,
        render: () => (
          <Toast action={action} nativeID={`toast-${id}`} variant={variant}>
            <ToastTitle>{title}</ToastTitle>
            <ToastDescription>{message}</ToastDescription>
          </Toast>
        ),
      })
    }
  }

  return { showToast }
}
