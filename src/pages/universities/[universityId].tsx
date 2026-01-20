import { AlertBox } from '@/components/shared/AlertBox'
import { UniversityOverview } from '@/components/universities/[universityId]/OverviewSection'
import { RootState, useAppDispatch } from '@/store'
import { fetchUniversity } from '@/store/universities/middleware/fetchUniversity'
import { ChevronLeftIcon } from '@heroicons/react/24/outline'
import Router, { useRouter } from 'next/router'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import 'ckeditor5/ckeditor5.css'

const UniversityPage = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const error = useSelector((state: RootState) => state.universities.error)
  const isLoadingDetails = useSelector((state: RootState) => state.universities.isLoadingDetails)

  const universityId = router.query?.universityId as string
  const handleBackPressed = () => {
    Router.replace('/search-universities') 
    
  }

  useEffect(() => {
    if (universityId) {
      dispatch(fetchUniversity(universityId))
    }
  }, [dispatch, universityId])

  if (error && !isLoadingDetails) {
    return <AlertBox content='Error during fetch university' />
  }

  return (
    <div className='lg:mt-28 mb-10 lg:mb-32'>
      <button className='hidden lg:flex flex-row items-center mb-5 cursor-pointer' onClick={handleBackPressed}>
        <ChevronLeftIcon className='h-6 w-6 mr-2 mb-1' />
        <span className='text-stone font-josefin text-2xl'>Back</span>
      </button>
      <div className='py-10 lg:py-10 xs:px-8 sm:px-16 lg:px-6 rounded-xl bg-white'>
        <UniversityOverview />
      </div>
    </div>
  )
}

export default UniversityPage
