import { XCircleIcon } from '@heroicons/react/20/solid'
import React from 'react'

interface IAlertBoxProps {
  content: string
}

export const AlertBox: React.FC<IAlertBoxProps> = ({ content }) => {
  return (
    <div className='rounded-md bg-red-50 p-4 lg:mt-52 mt-12 mb-10 lg:mb-32'>
      <div className='flex'>
        <div className='flex-shrink-0'>
          <XCircleIcon className='h-5 w-5 text-red-400' aria-hidden='true' />
        </div>
        <div className='ml-3'>
          <h3 className='text-sm font-medium text-red-800'>{content}</h3>
        </div>
      </div>
    </div>
  )
}
