import { AssociatedUsersDataGrid } from '@/components/associated-users/AssociatedUsersDataGrid'
import { InquiriesDataGrid } from '@/components/inquiries/InquiriesDataGrid'
import { InstitutionAdminDialog } from '@/components/institutionadmins/InstitutionAdminDialog/InstitutionAdminDialog'
import { InstitutionAdminsDataGrid } from '@/components/institutionadmins/InstitutionAdminsDataGrid'
import { AccessLabel } from '@/components/shared/AccessLabel'
import { AlertBox } from '@/components/shared/AlertBox'
import { RootState } from '@/store'
import React from 'react'
import { useSelector } from 'react-redux'

const AdminPanelPage = () => {
  const role = useSelector((state: RootState) => state.profile.data.profile?.role)
  const associatedUniversityName = useSelector((state: RootState) => state.profile.data.associatedUniversity?.name)
  const associatedUniversityId = useSelector((state: RootState) => state.profile.data.associatedUniversity?.id!)
  const associatedUniversityCityState = useSelector(
    (state: RootState) =>
      `${state.profile.data.associatedUniversity?.city}, ${state.profile.data.associatedUniversity?.state}`
  )

  const isInstitutionAdmin = role === 'admin'
  const isWebAdmin = role === 'webadmin'

  if (isInstitutionAdmin && !associatedUniversityId) {
    return (
      <AlertBox content='No university is associated to your account. Please contact the platform administrator.' />
    )
  }

  if (isWebAdmin) {
    return (
      <div className='lg:mt-40 mb-16'>
        <div className='flex flex-row mb-10 justify-end'>
          <AccessLabel label='Web Admin Portal' />
        </div>
        <InstitutionAdminsDataGrid />
        <InstitutionAdminDialog />
      </div>
    )
  }

  if (isInstitutionAdmin) {
    return (
      <div className='lg:mt-40 mb-16'>
        <div className='flex flex-row mb-10 justify-between'>
          <div className='flex flex-col'>
            <span className='font-josefin text-3xl font-semibold mb-3'>{associatedUniversityName}</span>
            <span className='font-josefin text-text-secondary'>{associatedUniversityCityState}</span>
          </div>
          <AccessLabel label={`Institution Admin Portal`} />
        </div>

        <AssociatedUsersDataGrid />

        <div className='mt-12'>
          <InquiriesDataGrid />
        </div>
      </div>
    )
  }
}

AdminPanelPage.authGuard = true
AdminPanelPage.roleRequired = ['webadmin', 'admin']

export default AdminPanelPage
