import { AccessLabel } from '@/components/shared/AccessLabel'
import { AlertBox } from '@/components/shared/AlertBox'
import { UniversityOverview } from '@/components/universities/[universityId]/OverviewSection'
import { RootState, useAppDispatch } from '@/store'
import { fetchUniversity } from '@/store/universities/middleware/fetchUniversity'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'

const UniversityPage = () => {
  const associatedUniversityName = useSelector((state: RootState) => state.profile.data.associatedUniversity?.name)
  const associatedUniversityCityState = useSelector(
    (state: RootState) =>
      `${state.profile.data.associatedUniversity?.city}, ${state.profile.data.associatedUniversity?.state}`
  )
  const associatedUniversityId = useSelector((state: RootState) => state.profile.data.associatedUniversity?.id!)
  const isLoadingDetails = useSelector((state: RootState) => state.universities.isLoadingDetails)
  const error = useSelector((state: RootState) => state.universities.error)

  const dispatch = useAppDispatch()

  useEffect(() => {
    if (associatedUniversityId) {
      dispatch(fetchUniversity(associatedUniversityId))
    }
  }, [dispatch, associatedUniversityId])

  if (!associatedUniversityId) {
    return (
      <AlertBox content='No university is associated to your account. Please contact the platform administrator.' />
    )
  }

  if (error && !isLoadingDetails) {
    return <AlertBox content='Error during fetch university' />
  }

  return (
    <div className='lg:mt-28 mb-10 lg:mb-32'>
      <div className='flex flex-row mb-10 justify-between'>
        <div className='flex flex-col'>
          <span className='font-josefin text-3xl font-semibold mb-3'>{associatedUniversityName}</span>
          <span className='font-josefin text-text-secondary'>{associatedUniversityCityState}</span>
        </div>
        <AccessLabel label='Recruiter Portal' />
      </div>

      <div className='py-10 lg:py-10 xs:px-8 sm:px-16 lg:px-6 rounded-3xl bg-white'>
        <UniversityOverview />
      </div>
    </div>
  )
}

UniversityPage.authGuard = true
UniversityPage.roleRequired = ['recruiter']

export default UniversityPage
