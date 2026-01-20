import React, { useCallback, useMemo } from 'react'
import { fetchInquiries } from 'src/store/inquiries/middleware/fetchInquiries'
import { IInquiry } from 'src/store/inquiries/types/IInquiry'
import { InquiriesDataGridToolbar } from './InquiriesDataGridToolbar'
import { DataGrid } from '../shared/DataGrid/DataGrid'
import { ColDef, ICellRendererParams, GetRowIdParams, GridReadyEvent } from 'ag-grid-community'
import dayjs from 'dayjs'
import { useMediaQuery } from '@chakra-ui/react'

export const InquiriesDataGrid = () => {
  const hideAnticipatedStartDate = useMediaQuery('(max-width: 890px)')[0]
  const hideInquiryDate = useMediaQuery('(max-width: 750px)')[0]
  const isMobile = useMediaQuery('(max-width: 600px)')[0]

  const columns: ColDef<IInquiry>[] = useMemo(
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
        minWidth: isMobile ? 100 : 150,
        hide: hideAnticipatedStartDate,
        headerName: 'Program start date',
        cellRenderer: (value: ICellRendererParams<IInquiry>) => {
          if (value.data === undefined) {
            return <div className=' bg-zinc-200 dark:bg-zinc-700 rounded-full h-3.5 w-20 mt-3 animate-pulse' />
          }

          return (
            <span className='capitalize'>
              {value.data?.user.program_start_date
                ? dayjs(value.data?.user.program_start_date).format('MMM DD, YYYY')
                : 'Not set'}
            </span>
          )
        },
        width: 200
      },
      {
        minWidth: isMobile ? 100 : 150,
        hide: hideInquiryDate,
        field: 'date',
        headerName: 'Date of Inquiry',
        filter: 'agNumberColumnFilter',
        filterParams: {
          filterOptions: ['equals'],
          debounceMs: 200,
          maxNumConditions: 1
        },
        cellRenderer: (value: ICellRendererParams<IInquiry>) => {
          if (value.data === undefined) {
            return <div className=' bg-zinc-200 dark:bg-zinc-700 rounded-full h-3.5 w-20 mt-3 animate-pulse' />
          }

          return (
            <span className='capitalize'>
              {value.data?.date ? dayjs(value.data?.date).format('MMM DD, YYYY') : 'Not set'}
            </span>
          )
        },
        width: 200
      }
    ],
    [isMobile, hideInquiryDate, hideAnticipatedStartDate]
  )

  const initialFilter = useCallback(async (params: GridReadyEvent<IInquiry>) => {
    const filterModel = {
      type: 'equals',
      filterType: 'number',
      filter: 7
    }

    await params.api?.setColumnFilterModel('date', filterModel)
    params.api?.onFilterChanged()
  }, [])

  return (
    <div className='md:mt-6 2xl:mt-7 px-4 pb-3 xs:px-8 bg-white rounded-3xl ring-gray-300 ring-1 lg:ring-0'>
      <InquiriesDataGridToolbar />
      <DataGrid
        columns={columns}
        getRowId={(params: GetRowIdParams<IInquiry>) => params.data.id}
        getRows={fetchInquiries}
        onGridReady={initialFilter}
        serverSidePagination
        title='inquires'
        id='inquires'
      />
    </div>
  )
}
