import React, { Fragment } from 'react'
import { Transition, Dialog } from '@headlessui/react'
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { RootState, useAppDispatch } from '@/store'
import { openLogoutDialogAction } from '@/store/auth/authSlice'
import { useSelector } from 'react-redux'
import { logout } from '@/store/auth/middleware/logout'
import { Icon } from '@iconify/react/dist/iconify.js'

export const LogoutDialog: React.FC = () => {
  const dispatch = useAppDispatch()
  const isOpen = useSelector((state: RootState) => state.auth.isLogoutDialogOpened)

  const handleCancel = () => {
    dispatch(openLogoutDialogAction({ open: false }))
  }

  const handleConfirm = () => {
    dispatch(logout())
  }

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog className='relative z-40' onClose={handleCancel}>
        <Transition.Child
          as={Fragment}
          enter='ease-out duration-300'
          enterFrom='opacity-0'
          enterTo='opacity-100'
          leave='ease-in duration-200'
          leaveFrom='opacity-100'
          leaveTo='opacity-0'
        >
          <div className='fixed inset-0 bg-opacity-75 bg-zinc-900/80 transition-opacity' />
        </Transition.Child>

        <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
          <div className='flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0'>
            <Transition.Child
              as={Fragment}
              enter='ease-out duration-300'
              enterFrom='opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95'
              enterTo='opacity-100 translate-y-0 sm:scale-100'
              leave='ease-in duration-200'
              leaveFrom='opacity-100 translate-y-0 sm:scale-100'
              leaveTo='opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95'
            >
              <Dialog.Panel className='relative transform overflow-hidden rounded-lg bg-white !px-10 py-4'>
                <div className='sm:flex sm:items-center'>
                  <div className='mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 '>
                    <Icon icon='material-symbols:logout' className='text-red-700' fontSize={20} />
                  </div>
                  <div className='mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left'>
                    <Dialog.Title as='h3' className='text-base font-semibold leading-6 text-gray-900 '>
                      Are you sure you want to log out?
                    </Dialog.Title>
                  </div>
                </div>
                <div className='mt-5 sm:mt-4 flex flex-col xs:flex-row gap-4 xs:gap-0'>
                  <button
                    type='button'
                    onClick={handleCancel}
                    className='xs:mr-8 w-full xs:w-auto xs:px-14 py-2 rounded-md ring-1 ring-inset ring-gray-300 text-sm bg-white font-josefin text-gray-900 disabled:text-gray-400 shadow-sm hover:bg-gray-50 disabled:hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                  >
                    Cancel
                  </button>{' '}
                  <button
                    onClick={handleConfirm}
                    className={
                      'whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled w-full xs:w-auto xs:px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                    }
                  >
                    Confirm
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  )
}
