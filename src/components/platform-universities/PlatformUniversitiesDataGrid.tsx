import React, { useMemo } from 'react'
import { fetchUniversities } from 'src/store/universities/middleware/fetchUniversities'
import { IUniversity } from '@/store/universities/types/IUniversity'
import { PlatformUniversitiesDataGridToolbar } from './PlatformUniversitiesDataGridToolbar'
import { DataGrid } from '../shared/DataGrid/DataGrid'
import { ColDef, GetRowIdParams, ICellRendererParams } from 'ag-grid-community'
import { useMediaQuery } from '@chakra-ui/react'
import { DataGridOptions } from '../shared/DataGrid/DataGridOptions'
import { useAppDispatch } from '@/store'
import {
  openDeleteUniversityDialogAction,
  openUpdateUniversityDialogAction
} from '@/store/universities/universitiesSlice'
import { htmlToString } from '@/utils/htmlToString'

export const PlatformUniversitiesDataGrid = () => {
  const dispatch = useAppDispatch()

  const hideDescription = useMediaQuery('(max-width: 750px)')[0]
  const isSmallScreen = useMediaQuery('(max-width: 400px)')[0]
  const isMobile = useMediaQuery('(max-width: 550px)')[0]

  const openUniversityDeleteDialog = (university: IUniversity) => {
    dispatch(openDeleteUniversityDialogAction({ open: true, university }))
  }

  const openUniversityUpdateDialog = (university: IUniversity) => {
    dispatch(openUpdateUniversityDialogAction({ open: true, university }))
  }

  const columns: ColDef<IUniversity & { actions?: null }>[] = useMemo(
    () => [
      {
        flex: 2,
        minWidth: isMobile ? 100 : 150,
        field: 'name',
        headerName: 'Name'
      },
      {
        minWidth: isMobile ? 100 : 150,
        hide: isSmallScreen,
        flex: 2,
        field: 'city',
        headerName: 'City'
      },
      // {
      //   hide: hideDescription,
      //   flex: 2,
      //   minWidth: 200,
      //   field: 'description',
      //   headerName: 'Description',
      //   valueGetter: el => htmlToString(el.data?.description)
      // },
      {
        flex: 1,
        field: 'actions',
        minWidth: 90,
        headerName: 'Actions',
        cellRenderer: (value: ICellRendererParams<IUniversity>) => {
          if (value.data === undefined) {
            return (
              <div className='flex gap-3 ml-0 sm:ml-2 h-full items-center animate-pulse'>
                <div className='bg-zinc-200 dark:bg-zinc-700 rounded-md w-20 h-5 mt-2' />
              </div>
            )
          }

          return (
            <DataGridOptions
              deleteCallback={() => openUniversityDeleteDialog(value.data!)}
              updateCallback={() => openUniversityUpdateDialog(value.data!)}
            />
          )
        }
      }
    ],
    [isMobile, isSmallScreen, hideDescription]
  )

  return (
    <div className='md:mt-6 2xl:mt-7 px-4 pb-3 xs:px-8 bg-white rounded-3xl ring-gray-300 ring-1 lg:ring-0'>
      <PlatformUniversitiesDataGridToolbar />
      <DataGrid
        columns={columns}
        getRowId={(params: GetRowIdParams<IUniversity>) => params.data.id}
        getRows={fetchUniversities}
      />
    </div>
  )
}
