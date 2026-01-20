import React from 'react'
import { toast, ToastBar, Toaster } from 'react-hot-toast'
import { classNames } from '@/utils/classNames'
import { CheckIcon, XMarkIcon } from '@heroicons/react/20/solid'

export const NotificationBar = () => {
  return (
    <>
      <Toaster
        position='top-center'
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 3000
        }}
      >
        {t => (
          <ToastBar toast={t} style={{ padding: 0, boxShadow: 'none', background: 'transparent' }}>
            {toastData => (
              <div className='flex w-full max-w-xs items-center rounded-lg bg-white p-4 text-gray-500 shadow-2xl '>
                <div
                  className={classNames(
                    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                    t.type === 'error' ? 'bg-red-100 text-red-500 ' : null,
                    t.type === 'success' ? 'bg-green-500 text-white ' : null
                  )}
                >
                  {t.type === 'success' && <CheckIcon width={20} />}
                  {t.type === 'error' && <XMarkIcon width={25} />}
                </div>
                <div className='ml-3 text-sm font-normal text-gray-900 '>{toastData.message as string}</div>
                <button
                  onClick={() => {
                    toast.dismiss(t.id)
                  }}
                  type='button'
                  className='-m-1.5 ml-auto inline-flex h-8 w-8 rounded-lg bg-white p-1.5 hover:bg-gray-100 hover:text-gray-900 focus:ring-2 focus:ring-gray-300 '
                >
                  <XMarkIcon width={'100%'} />
                </button>
              </div>
            )}
          </ToastBar>
        )}
      </Toaster>
    </>
  )
}
