import { AccessLabel } from '@/components/shared/AccessLabel'
import { AlertBox } from '@/components/shared/AlertBox'
import { RootState } from '@/store'
import React from 'react'
import { useSelector } from 'react-redux'

import { InquiriesDataGrid } from 'src/components/inquiries/InquiriesDataGrid'

const InquiriesPage = () => {
  const associatedUniversityId = useSelector((state: RootState) => state.profile.data.associatedUniversity?.id!)
  const associatedUniversityName = useSelector((state: RootState) => state.profile.data.associatedUniversity?.name)
  const associatedUniversityCityState = useSelector(
    (state: RootState) =>
      `${state.profile.data.associatedUniversity?.city}, ${state.profile.data.associatedUniversity?.state}`
  )

  if (!associatedUniversityId) {
    return (
      <AlertBox content='No university is associated to your account. Please contact the platform administrator.' />
    )
  }

  return (
    <div className='lg:mt-40 mb-16'>
      <div className='flex flex-row mb-10 justify-between'>
        <div className='flex flex-col'>
          <span className='font-josefin text-3xl font-semibold mb-3'>{associatedUniversityName}</span>
          <span className='font-josefin text-text-secondary'>{associatedUniversityCityState}</span>
        </div>
        <AccessLabel label='Recruiter Portal' />
      </div>
      <InquiriesDataGrid />
    </div>
  )
}

InquiriesPage.authGuard = true
InquiriesPage.roleRequired = ['recruiter']

export default InquiriesPage
