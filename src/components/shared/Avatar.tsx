import { stringAvatar } from '@/utils/avatar'

interface IAvatarProps {
  name?: string
}

export const Avatar: React.FC<IAvatarProps> = ({ name }) => {
  return (
    <div className='relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-gray-100 rounded-full '>
      <span className='font-medium text-gray-600 '>{stringAvatar(name)}</span>
    </div>
  )
}
