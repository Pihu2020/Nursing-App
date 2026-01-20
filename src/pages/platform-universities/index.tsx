import { CreateUniversityDialog } from '@/components/platform-universities/CreateUserDialog/CreateUniversityDialog'
import { UniversityDeleteDialog } from '@/components/platform-universities/UniversityDeleteDialog'
import { AccessLabel } from '@/components/shared/AccessLabel'
import React from 'react'

import { PlatformUniversitiesDataGrid } from 'src/components/platform-universities/PlatformUniversitiesDataGrid'

const PlatformUniversitiesPage = () => {
  return (
    <div className='lg:mt-40 mb-16'>
      <div className='flex flex-row mb-10 justify-end'>
        <AccessLabel label='Web Admin Portal' />
      </div>
      <PlatformUniversitiesDataGrid />
      <CreateUniversityDialog />
      <UniversityDeleteDialog />
    </div>
  )
}

PlatformUniversitiesPage.authGuard = true
PlatformUniversitiesPage.roleRequired = ['webadmin']

export default PlatformUniversitiesPage
