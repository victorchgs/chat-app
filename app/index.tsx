import { Box } from '@/components/ui/box'
import { Spinner } from '@/components/ui/spinner'

export default function Index() {
  return (
    <Box className="flex-1 justify-center">
      <Spinner className="text-zinc-700" size="large" />
    </Box>
  )
}
