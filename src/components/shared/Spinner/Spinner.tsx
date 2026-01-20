import { Spinner } from 'flowbite-react'
import { theme } from './theme'

export const FallBackSpinner = () => {
  return (
    <div className='flex items-center justify-center bg-white w-screen h-screen'>
      <div className='text-center'>
        <Spinner theme={theme} size={'xl'} color={'primary'} />
      </div>
    </div>
  )
}
