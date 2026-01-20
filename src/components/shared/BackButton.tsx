import { copyToClipboard } from '@/utils/copyToClipboard'
import { Icon } from '@iconify/react'
import { useRouter } from 'next/router'
import { useCallback } from 'react'

interface ICopyButtonProps {
  size?: number
}

export const BackButton: React.FC<ICopyButtonProps> = ({ size = 25 }) => {
  const router = useRouter()

  const onClick = useCallback(() => {
    router.back()
  }, [router])

  return (
    <button onClick={onClick} type='button' className='rounded-full text-gray-700 '>
      <Icon icon='lets-icons:back-light' fontSize={size} />
    </button>
  )
}
