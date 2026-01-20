import React, { Fragment } from 'react'
import { FormBackdrop } from './RHFFormBuilder/FormBackdrop'
import { Transition, Dialog } from '@headlessui/react'
import { TrashIcon } from '@heroicons/react/24/outline'

interface IDeleteDialogProps {
  open: boolean
  title: string
  isLoading: boolean
  onCancel: () => void
  onConfirm: () => void
  confirmLabel?: string
}

export const DeleteDialog: React.FC<IDeleteDialogProps> = ({
  open,
  title,
  onCancel,
  onConfirm,
  isLoading,
  confirmLabel = 'Yes'
}) => {
  return (
    <Transition.Root show={open} as={Fragment}>
      <FormBackdrop isLoading={isLoading} fixed />
      <Dialog className='relative z-40' onClose={onCancel}>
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
                    <TrashIcon className='text-red-700 w-5 h-5' />
                  </div>
                  <div className='mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left'>
                    <Dialog.Title as='h3' className='text-base font-semibold leading-6 text-gray-900 '>
                      {title}
                    </Dialog.Title>
                  </div>
                </div>
                <div className=' justify-center mt-5 sm:mt-4 flex flex-col xs:flex-row gap-4 xs:gap-0'>
                  <button
                    type='button'
                    onClick={onCancel}
                    className='xs:mr-8 w-full xs:w-auto xs:px-14 py-2 rounded-md ring-1 ring-inset ring-gray-300 text-sm bg-white font-josefin text-gray-900 disabled:text-gray-400 shadow-sm hover:bg-gray-50 disabled:hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                  >
                    Cancel
                  </button>{' '}
                  <button
                    onClick={onConfirm}
                    className={
                      'whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled w-full xs:w-auto xs:px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                    }
                  >
                    {confirmLabel}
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
