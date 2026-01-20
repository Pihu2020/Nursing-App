import { FormBackdrop } from '@/components/shared/RHFFormBuilder/FormBackdrop'
import { RootState, useAppDispatch } from '@/store'
import { fetchFilteredUniversities } from '@/store/universities/middleware/fetchFilteredUniversities'
import { handleChangePaginationMode } from '@/store/universities/universitiesSlice'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid'
import Router, { useRouter } from 'next/router'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'

export const SearchFeed = () => {
  const dispatch = useAppDispatch()
  const universities = useSelector((state: RootState) => state.universities.data.universities)
  const isLoading = useSelector((state: RootState) => state.universities.isLoadingFeed)
  const page = useSelector((state: RootState) => state.universities.page)
  const total_count = useSelector((state: RootState) => state.universities.total_count)

  const paginationModelChange = (page: number) => {
    dispatch(handleChangePaginationMode({ page }))
  }

  const isLastPage = function () {
    const total_pages = total_count % 25 == 0 ? Math.trunc(total_count / 25) : Math.trunc(total_count / 25) + 1

    if (page + 1 == total_pages) {
      return true
    } else {
      return false
    }
  }

  const router = useRouter()

  useEffect(() => {
    if (router.isReady) {
      dispatch(
        fetchFilteredUniversities({
          name: router.query?.name as string,
          term: router.query?.term as string,
          location: router.query?.location as string,
          admission_date: router.query?.admission_date as string,
          page
        })
      )
    }
  }, [
    dispatch,
    router.isReady,
    router.query?.name,
    router.query?.term,
    router.query?.location,
    router.query?.admission_date,
    router.query?.degrees,
    page
  ])

  const navigateToUniversity = (universityId: string) => {
    Router.push(`/universities/${universityId}`)
  }

  return (
    <div className='relative pt-10 px-8 sm:px-16 lg:px-6 rounded-3xl bg-white ring-1 ring-inset ring-black ring-opacity-20 lg:ring-0'>
      <div className='flex flex-col'>
        {isLoading && !universities ? (
          <>
            {Array(5)
              .fill(null)
              .map((_item, index) => (
                <div key={index}>
                  <div className='flex flex-row gap-4 mb-10'>
                    <div className='flex flex-col flex-1 h-full self-center -mt-2 xs:mt-0 sm:-mt-4'>
                      <div className='bg-gray-200 animate-pulse h-[0.875rem] xs:h-[1.2rem] sm:h-[1.8rem] w-[50%] sm:w-[30%] rounded-2xl' />
                      <div className='bg-gray-200 animate-pulse h-[0.875rem] xs:h-[1rem] sm:h-[1.2rem] w-[60%] sm:w-[50%] rounded-2xl mt-2 xs:mt-4 sm:mb-3' />
                      <div className='bg-gray-200 animate-pulse h-[0.65rem] w-full rounded-2xl mt-3 xs:mt-6 sm:mt-4' />
                      <div className='bg-gray-200 animate-pulse h-[0.65rem] w-full rounded-2xl mt-1 xs:mt-1.5' />
                      <div className='bg-gray-200 animate-pulse h-[0.65rem] w-full rounded-2xl mt-1 xs:mt-1.5' />
                      <div className='hidden xs:flex sm:hidden bg-gray-200 animate-pulse h-[0.65rem] w-full rounded-2xl mt-1 xs:mt-1.5' />
                      <div className='hidden xs:flex sm:hidden bg-gray-200 animate-pulse h-[0.65rem] w-full rounded-2xl mt-1 xs:mt-1.5' />
                    </div>
                  </div>
                </div>
              ))}
            <div className='flex self-center lg:self-end gap-5 w-[186px] h-8 justify-between items-center'>
              <div className='bg-gray-200 animate-pulse h-8 w-8 rounded-xl' />
              <div className='bg-gray-200 animate-pulse h-4 w-20 rounded-lg' />
              <div className='bg-gray-200 animate-pulse h-8 w-8 rounded-xl' />
            </div>
          </>
        ) : (
          <>
            <FormBackdrop small isLoading={isLoading} />
            {universities?.map(item => (
              <div
                key={item.id}
                className='flex flex-row gap-4 mb-10 cursor-pointer'
                onClick={() => {
                  navigateToUniversity(item.id)
                }}
              >
                <div className='flex flex-col self-center'>
                  <span className='font-josefin font-semibold text-sm xs:text-xl sm:text-2xl '>{item.name}</span>
                  <span className='font-josefin font-normal text-sm xs:text-base text-text-secondary mt-1 xs:mt-1.5'>
                    {item.city}, {item.state}{' '}
                  </span>
                  <div
                    className='ck ck-content prose max-w-full !font-josefin font-normal text-text-secondary text-xs mt-1 xs:mt-4 text-ellipsis overflow-hidden max-h-48'
                    style={{
                      WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
                      maskImage: 'linear-gradient(to bottom, black 5что0%, transparent 100%)'
                    }}
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </div>
              </div>
            ))}
            {(total_count % 25 == 0 ? Math.trunc(total_count / 25) : Math.trunc(total_count / 25) + 1) == 0 ? (
              <div className='flex justify-center mb-10'>
                <span className='font-josefin text-text-secondary'>
                  No universities available for the selected filters
                </span>
              </div>
            ) : (
              <div className='flex self-center lg:self-end gap-5 mb-5'>
                <button
                  onClick={() => paginationModelChange(page - 1)}
                  disabled={page == 0}
                  className={`${
                    page == 0
                      ? 'ring-1 ring-inset ring-stone rounded-xl'
                      : 'bg-primary-rose hover:bg-primary-rose-hover rounded-xl'
                  }`}
                >
                  <ChevronLeftIcon className={`w-8 h-8 ${page == 0 ? 'text-stone' : 'text-white'}`} />
                </button>
                <span className='self-center font-josefin font-normal'>
                  Page <span className='font-bold'>{page + 1}</span> of{' '}
                  <span className='font-bold'>
                    {total_count % 25 == 0 ? Math.trunc(total_count / 25) : Math.trunc(total_count / 25) + 1}
                  </span>
                </span>
                <button
                  onClick={() => paginationModelChange(page + 1)}
                  disabled={isLastPage()}
                  className={`${
                    isLastPage()
                      ? 'ring-1 ring-inset ring-stone rounded-xl'
                      : 'bg-primary-rose hover:bg-primary-rose-hover rounded-xl'
                  }`}
                >
                  <ChevronRightIcon className={`w-8 h-8 ${isLastPage() ? 'text-stone' : 'text-white'}`} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
