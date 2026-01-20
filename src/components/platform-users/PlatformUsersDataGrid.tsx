import React, { useCallback, useMemo } from 'react'
import { fetchPlatformUsers } from 'src/store/platform-users/middleware/fetchPlatformUsers'
import { IUser } from '@/store/platform-users/types/IUser'
import { PlatformUsersDataGridToolbar } from './PlatformUsersDataGridToolbar'
import { DataGrid } from '../shared/DataGrid/DataGrid'
import { ColDef, GetRowIdParams, GridReadyEvent,ICellRendererParams } from 'ag-grid-community'
import { useMediaQuery } from '@chakra-ui/react'
import { getRoleName } from '@/utils/getRoleName'
import { DataGridOptions } from '../shared/DataGrid/DataGridOptions'
import { openDeleteUserDialogAction, openUpdateUserDialogAction } from '@/store/platform-users/platformUsersSlice'
import { useAppDispatch } from '@/store'
export const PlatformUsersDataGrid = () => {
  const dispatch = useAppDispatch()
  const hideUserType = useMediaQuery('(max-width: 900px)')[0]
  const isMobile = useMediaQuery('(max-width: 750px)')[0]

  const openUserDeleteDialog = (user: IUser) => {
    dispatch(openDeleteUserDialogAction({ open: true, user }))
  }

  const openUserUpdateDialog = (user: IUser) => {
  dispatch(openUpdateUserDialogAction({ open: true, user }))
  }

  const columns: ColDef<IUser & { actions?: null }>[] = useMemo(
    () => [
      {
        flex: 1,
        minWidth: isMobile ? 100 : 150,
        valueGetter: el => `${el.data?.first_name} ${el.data?.last_name}`,
        headerName: 'Name'
      },

      {
        flex: isMobile ? 1 : 2,
        minWidth: isMobile ? 100 : 150,
        field: 'email',
        headerName: 'Email'
      },

      {
        flex: 1,
        minWidth: isMobile ? 100 : 150,
        field: 'phone_number',
        headerName: 'Phone'
      },
      {
        flex: 1,
        minWidth: 150,
        hide: hideUserType,
        field: 'role',
        valueGetter: el => getRoleName(el.data?.role),
        headerName: 'Role',
        width: 200,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['equals'],
          debounceMs: 0,
          maxNumConditions: 1
        }
      },
      {
        flex: 1,
        field: 'actions',
        minWidth: 90,
        headerName: 'Actions',
        cellRenderer: (value: ICellRendererParams<IUser>) => {
          if (value.data === undefined) {
            return (
              <div className='flex gap-3 ml-0 sm:ml-2 h-full items-center animate-pulse'>
                <div className='bg-zinc-200 dark:bg-zinc-700 rounded-md w-20 h-5 mt-2' />
              </div>
            )
          }

          return (
            <DataGridOptions
              deleteCallback={() => openUserDeleteDialog(value.data!)}
              updateCallback={() => openUserUpdateDialog(value.data!)}
            />
          )
        }
      }
    ],
    [isMobile, hideUserType]
  )

  const initialFilter = useCallback(async (params: GridReadyEvent<IUser>) => {
    const filterModel = {
      type: 'equals',
      filterType: 'string',
      filter: 'public_user'
    }

    await params.api?.setColumnFilterModel('role', filterModel)
    params.api?.onFilterChanged()
  }, [])

  return (
    <div className='md:mt-6 2xl:mt-7 px-4 pb-3 xs:px-8 bg-white rounded-3xl ring-gray-300 ring-1 lg:ring-0'>
      <PlatformUsersDataGridToolbar />
      <DataGrid
        columns={columns}
        getRowId={(params: GetRowIdParams<IUser>) => params.data.id}
        getRows={fetchPlatformUsers}
        onGridReady={initialFilter}
        title='items'
        serverSidePagination
      />
    </div>
  )
}
