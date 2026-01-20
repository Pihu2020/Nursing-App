import classNames from 'classnames'
import { RootState } from '@/store'
import { useSelector } from 'react-redux'
import { UniversityInquireInfoRowSkeleton } from './UniversityInquireInfoRowSkeleton'

export const UniversityInquireDataRowSkeleton: React.FC = () => {
  const isLoading = useSelector((state: RootState) => state.profile.isLoadingCourses)

  return (
    <div className='!rounded-2xl flex flex-col xs:border-0 shadow-none mb-7 xs:mb-0 pr-2 ring-1 ring-gray-300 xs:ring-0'>
      <div className='h-4 xs:h-6 ml-10 xs:ml-12 mt-5 xs:mt-0 mb-4 xs:mb-6 bg-gray-200 rounded-full w-[120px] xs:w-[150px] sm:w-[250px]  animate-pulse' />

      <div className='border-gray-200 !rounded-2xl shadow-none mb-12 xs:mb-1.50 xs:mr-6 2xl:mr-20 xs:border'>
        <div
          className={classNames(
            'grid gap-8 grid-cols-2 mr-auto w-11/12 xl:w-10/12 mt-5 xs:mt-14 ml-10 xs:ml-8 xl:ml-14 mb-5 xs:mb-12',
            isLoading ? 'pb-px xs:py-0' : null
          )}
        >
          <UniversityInquireInfoRowSkeleton />
          <UniversityInquireInfoRowSkeleton />
          <UniversityInquireInfoRowSkeleton />
          <UniversityInquireInfoRowSkeleton />
        </div>

        <div className='w-full px-8 xs:px-14 mb-5 xs:mb-12'>
          <div className='h-3 xs:h-3.5 xs:py-1.5 my-1 xs:mt-1.5 xs:mb-[7px] w-full bg-gray-200 rounded-full animate-pulse' />
          <div className='h-3 xs:h-3.5 xs:py-1.5 my-1 xs:mt-1.5 xs:mb-[7px] w-full bg-gray-200 rounded-full animate-pulse' />
          <div className='h-3 xs:h-3.5 xs:py-1.5 my-1 xs:mt-1.5 xs:mb-[7px] w-full bg-gray-200 rounded-full animate-pulse' />
          <div className='h-3 xs:h-3.5 xs:py-1.5 my-1 xs:mt-1.5 xs:mb-[7px] w-full bg-gray-200 rounded-full animate-pulse' />
          <div className='h-3 xs:h-3.5 xs:py-1.5 my-1 xs:mt-1.5 xs:mb-[7px] w-full bg-gray-200 rounded-full animate-pulse' />
          <div className='h-3 xs:h-3.5 xs:py-1.5 my-1 xs:mt-1.5 xs:mb-[7px] w-full bg-gray-200 rounded-full animate-pulse' />
          <div className='h-3 xs:h-3.5 xs:py-1.5 my-1 xs:mt-1.5 xs:mb-[7px] w-full bg-gray-200 rounded-full animate-pulse' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
          <div className='h-3 my-1 w-full bg-gray-200 rounded-full animate-pulse xs:hidden' />
        </div>
      </div>
    </div>
  )
}
