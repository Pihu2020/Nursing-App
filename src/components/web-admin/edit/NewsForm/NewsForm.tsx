import { RootState, useAppDispatch } from '@/store'
import { fetchNews } from '@/store/news/middleware/fetchNews'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { TrashIcon } from '@heroicons/react/24/outline'
import { openAddNewsDialogAction, openDeleteNewsDialogAction } from '@/store/news/newsSlice'
import { NewsDeleteDialog } from './NewsDeleteDialog'

export const NewsForm = () => {
  const dispatch = useAppDispatch()
  const news = useSelector((state: RootState) => state.news.data)
  const isLoading = useSelector((state: RootState) => state.news.isLoading)

  useEffect(() => {
    dispatch(fetchNews())
  }, [dispatch])

  const handleAddNew = () => {
    dispatch(openAddNewsDialogAction({ open: true }))
  }

  const handleConfirmDelete = (id: string) => {
    dispatch(openDeleteNewsDialogAction({ open: true, newsId: id }))
  }

  return (
    <div className='mt-5'>
      <div className='flex flex-col w-full py-10 px-4 lg:px-10 rounded-3xl bg-white'>
        {isLoading ? (
          <>
            <div className='flex flex-row justify-between'>
              <div className='bg-gray-200 animate-pulse h-9 w-[40%] lg:w-[20%] rounded-2xl' />
              <div className='bg-gray-200 animate-pulse h-9 w-[40%] lg:w-[25%] rounded-md' />
            </div>
            <div className='flex flex-col mt-5 gap-5'>
              {Array(4)
                .fill(null)
                .map((_, index) => (
                  <div
                    key={index}
                    className='flex flex-row justify-between w-full rounded-md py-5 pr-5 lg:pr-10 text-justify border-0 text-stone placeholder:text-stone font-josefin ring-1 ring-inset ring-black ring-opacity-40 !rounded-2xl text-sm text-text-secondary pl-8 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
                  >
                    <div className='flex flex-col w-full pr-5 lg:pr-10'>
                      <div className='h-[18px] bg-gray-200 rounded-2xl animate-pulse' />
                      <div className='h-[18px] bg-gray-200 rounded-2xl animate-pulse mt-[4px]' />
                      <div className='block lg:hidden h-[18px] bg-gray-200 rounded-2xl animate-pulse mt-[0.2rem]' />
                      <div className='block md:hidden h-[18px] bg-gray-200 rounded-2xl animate-pulse mt-[0.2rem]' />
                    </div>
                    <button className='text-3xl font-bold' disabled>
                      <TrashIcon className='h-5 w-5 text-text-secondary' />
                    </button>
                  </div>
                ))}
            </div>
          </>
        ) : (
          <>
            <div className='flex flex-row justify-between'>
              <span className='font-josefin font-semibold text-3xl'>News Feed</span>
              <button
                disabled={!news || news.length >= 5}
                onClick={handleAddNew}
                className='rounded-md w-[40%] lg:w-[25%] bg-primary-rose py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover disabled:bg-primary-rose-disabled focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                Add new
              </button>
            </div>
            <div className='flex flex-col gap-5 mt-5'>
              {news?.map(item => (
                <div
                  key={item.id}
                  className='block w-full rounded-md py-5 pr-5 lg:pr-10 text-justify border-0 text-stone placeholder:text-stone font-josefin ring-1 ring-inset ring-black ring-opacity-40 !rounded-2xl text-sm text-text-secondary pl-8 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
                >
                  <div className='flex flex-row justify-between'>
                    <div
                      className='ck ck-content prose max-w-full font-josefin font-normal text-text-secondary text-xs pr-5 lg:pr-10 text-ellipsis overflow-hidden'
                      dangerouslySetInnerHTML={{ __html: item.text }}
                    />
                    <button className='text-3xl font-bold' onClick={() => handleConfirmDelete(item.id)}>
                      <TrashIcon className='h-5 w-5 text-text-secondary' />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <NewsDeleteDialog />
    </div>
  )
}
