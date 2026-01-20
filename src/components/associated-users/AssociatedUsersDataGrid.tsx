import React, { useMemo } from 'react'
import { UsersDataGridToolbar } from './AssociatedUsersDataGridToolbar'
import { DataGrid } from '../shared/DataGrid/DataGrid'
import { ColDef, GetRowIdParams } from 'ag-grid-community'
import { useMediaQuery } from '@chakra-ui/react'
import { getRoleName } from '@/utils/getRoleName'
import { fetchAssociatedUsers } from '@/store/associated-users/middleware/fetchAssociatedUsers'
import { IAssociatedUser } from '@/store/associated-users/types/IAssociatedUser'

export const AssociatedUsersDataGrid = () => {
  const hideUserType = useMediaQuery('(max-width: 900px)')[0]
  const isMobile = useMediaQuery('(max-width: 750px)')[0]

  const columns: ColDef<IAssociatedUser>[] = useMemo(
    () => [
      {
        flex: 1,
        minWidth: isMobile ? 100 : 150,
        valueGetter: el => `${el.data?.user.first_name} ${el.data?.user.last_name}`,
        headerName: 'Name'
      },

      {
        flex: isMobile ? 1 : 2,
        minWidth: isMobile ? 100 : 150,
        valueGetter: el => el.data?.user.email,
        headerName: 'Email'
      },

      {
        flex: 1,
        minWidth: isMobile ? 100 : 150,
        valueGetter: el => el.data?.user.phone_number,
        headerName: 'Phone'
      },
      {
        flex: 1,
        minWidth: 150,
        hide: hideUserType,
        valueGetter: el => getRoleName(el.data?.user.role),
        headerName: 'User Type',
        width: 200
      }
    ],
    [isMobile, hideUserType]
  )

  return (
    <div className='md:mt-6 2xl:mt-7 px-4 pb-3 xs:px-8 bg-white rounded-3xl ring-gray-300 ring-1 lg:ring-0'>
      <UsersDataGridToolbar />
      <DataGrid
        id='associatedUsers'
        columns={columns}
        getRowId={(params: GetRowIdParams<IAssociatedUser>) => params.data.user.email}
        getRows={fetchAssociatedUsers}
      />
    </div>
  )
}
