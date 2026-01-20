import React, { Fragment } from 'react'

import { Transition, Dialog as TailwindDialog } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface IDeleteTailwindDialogProps {
  open: boolean
  title: string
  onClose: () => void
  children: React.ReactNode
}

export const Dialog: React.FC<IDeleteTailwindDialogProps> = ({ open, onClose, title, children }) => {
  return (
    <Transition.Root show={open} as={Fragment}>
      <TailwindDialog className='relative z-40' onClose={onClose}>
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
              <TailwindDialog.Panel className='relative transform  rounded-lg bg-white '>
                <div className='absolute right-0 top-0 hidden pr-4 pt-4 sm:block'>
                  <button type='button' className='rounded-md bg-white ' onClick={onClose}>
                    <span className='sr-only'>Close</span>
                    <XMarkIcon className='h-6 w-6' aria-hidden='true' />
                  </button>
                </div>
                <div className='sm:flex sm:items-center justify-center'>
                  <div className='mt-4 text-center'>
                    <TailwindDialog.Title as='h3' className='text-base font-semibold leading-6 text-gray-900 '>
                      {title}
                    </TailwindDialog.Title>
                  </div>
                </div>
                {children}
              </TailwindDialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </TailwindDialog>
    </Transition.Root>
  )
}
