import { CreateUserDialog } from '@/components/platform-users/CreateUserDialog/CreateUserDialog'
import { PlatformUserDeleteDialog } from '@/components/platform-users/PlatformUserDeleteDialog'
import { AccessLabel } from '@/components/shared/AccessLabel'
import React from 'react'

import { PlatformUsersDataGrid } from 'src/components/platform-users/PlatformUsersDataGrid'

const PlatformUsersPage = () => {
  return (
    <div className='lg:mt-40 mb-16'>
      <div className='flex flex-row mb-10 justify-end'>
        <AccessLabel label='Web Admin Portal' />
      </div>
      <PlatformUsersDataGrid />
      <CreateUserDialog />
      <PlatformUserDeleteDialog/>
    </div>
  )
}

PlatformUsersPage.authGuard = true
PlatformUsersPage.roleRequired = ['webadmin']

export default PlatformUsersPage
