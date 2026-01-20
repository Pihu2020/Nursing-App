import { stringAvatar } from '@/utils/avatar'
import { classNames } from '@/utils/classNames'
import { useState } from 'react'

interface IUserAvatarProps {
  name: string
  src: string
  className: string
}

export const UserAvatar: React.FC<IUserAvatarProps> = ({ name, src, className }) => {
  const [error, setError] = useState(false)

  const handleImageError = () => {
    setError(true)
  }

  if (!error) {
    return (
      <img
        onError={handleImageError}
        crossOrigin='anonymous'
        referrerPolicy='no-referrer'
        className={classNames('h-8 w-8 rounded-full bg-gray-50', className)}
        src={src}
        alt={name}
      />
    )
  }

  return (
    <div className='relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-gray-100 rounded-full '>
      <span className='font-medium text-gray-600 '>{stringAvatar(name)}</span>
    </div>
  )
}
