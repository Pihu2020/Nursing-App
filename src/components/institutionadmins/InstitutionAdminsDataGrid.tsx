import React, { useMemo } from 'react'
import { fetchInstitutionAdmins } from 'src/store/institutionadmins/middleware/fetchInstitutionAdmins'
import { IInstitutionAdmin } from 'src/store/institutionadmins/types/IInstitutionAdmin'
import { InstitutionAdminsDataGridToolbar } from './InstitutionAdminsDataGridToolbar'
import { DataGrid } from '../shared/DataGrid/DataGrid'
import { ColDef } from 'ag-grid-community'
import { useMediaQuery } from '@chakra-ui/react'
import { getRoleName } from '@/utils/getRoleName'

export const InstitutionAdminsDataGrid = () => {
  const hideInstitutionAdminType = useMediaQuery('(max-width: 900px)')[0]
  const isMobile = useMediaQuery('(max-width: 750px)')[0]

  const columns: ColDef<IInstitutionAdmin>[] = useMemo(
    () => [
      {
        flex: 1,
        minWidth: isMobile ? 100 : 150,
        valueGetter: el => `${el.data?.user?.first_name} ${el.data?.user?.last_name}`,
        headerName: 'Name'
      },

      {
        flex: isMobile ? 1 : 2,
        minWidth: isMobile ? 100 : 150,
        valueGetter: el => el.data?.user?.email,
        headerName: 'Email'
      },

      {
        flex: 1,
        minWidth: isMobile ? 100 : 150,
        valueGetter: el => el.data?.user?.phone_number,
        headerName: 'Phone'
      },
      {
        flex: 1,
        minWidth: 150,
        hide: hideInstitutionAdminType,
        valueGetter: el => el.data?.university?.name,
        headerName: 'Institution',
        width: 200
      },
      {
        flex: 1,
        minWidth: 150,
        hide: hideInstitutionAdminType,
        valueGetter: el => getRoleName(el.data?.user?.role),
        headerName: 'User Type',
        width: 200
      }
    ],
    [isMobile, hideInstitutionAdminType]
  )

  return (
    <div className='md:mt-6 2xl:mt-7 px-4 pb-3 xs:px-8 bg-white rounded-3xl ring-gray-300 ring-1 lg:ring-0'>
      <InstitutionAdminsDataGridToolbar />
      <DataGrid columns={columns} getRows={fetchInstitutionAdmins} serverSidePagination title='items' />
    </div>
  )
}
