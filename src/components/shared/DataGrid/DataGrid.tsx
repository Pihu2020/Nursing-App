import { AgGridReact } from 'ag-grid-react'
import {
  ColDef,
  ColGroupDef,
  ModuleRegistry,
  IDatasource,
  GetRowIdParams,
  IGetRowsParams,
  GridReadyEvent,
  RowDoubleClickedEvent,
  InfiniteRowModelModule,
  ICellRendererParams
} from 'ag-grid-community'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { useAgGrid } from '@/providers/ag-grid'
import { useCallback, useEffect } from 'react'
import { AsyncThunk, unwrapResult } from '@reduxjs/toolkit'
import { useAppDispatch } from '@/store'

ModuleRegistry.registerModules([InfiniteRowModelModule])

interface IDataGridProps<T extends {}, K extends string | undefined> {
  columns: ColDef<T & { actions?: null }>[] | null
  getRowId?: (params: GetRowIdParams) => any
  onRowDoubleClick?: (event: RowDoubleClickedEvent<T>) => void
  title?: K
  getRows: K extends string
    ? AsyncThunk<{ [key in K]: T[] } & { count: number }, IGetRowsParams | undefined | any, any>
    : AsyncThunk<T[], IGetRowsParams | undefined | any, any>

  onGridReady?: (params: GridReadyEvent<T>) => void
  small?: boolean
  serverSidePagination?: boolean
  id?: string
}

export function DataGrid<T extends {}, K extends string | undefined>({
  columns,
  getRows,
  getRowId,
  onRowDoubleClick,
  onGridReady,
  small,
  serverSidePagination = false,
  title = 'items' as K,
  id
}: IDataGridProps<T, K>) {
  const dispatch = useAppDispatch()
  const { setGridApi } = useAgGrid()

  const handleGridReady = useCallback(
    (params: GridReadyEvent<T>) => {
      setGridApi(params.api, id)

      if (onGridReady) {
        onGridReady(params)
      }
    },
    [onGridReady, setGridApi, id]
  )

  const dataSource: IDatasource = {
    getRows: async params => {
      const getDataGridRows = getRows as AsyncThunk<
        T[] | { count: number; K: T[] },
        IGetRowsParams | undefined | any,
        any
      >
      const response = unwrapResult(await dispatch(getDataGridRows(params)))

      if (response) {
        if (serverSidePagination) {
          const paginatedResponse = response as { [key in K as string]: T[] } & { count: number }

          console.log(paginatedResponse)

          params.successCallback(paginatedResponse[title as K as string], paginatedResponse.count)
        } else {
          const unPaginatedResponse = response as T[]

          params.successCallback(unPaginatedResponse, unPaginatedResponse.length)
        }
      } else {
        // inform the grid request failed
        params.failCallback()
      }
    }
  }

  useEffect(() => {
    columns?.forEach(col => {
      if (!(col as ColDef<T, any>).cellRenderer) {
        ;(col as ColDef<T, any>).cellRenderer = (value: ICellRendererParams<T>) => {
          if (value.data === undefined) {
            return <div className=' bg-zinc-200 dark:bg-zinc-700 rounded-full h-3.5 w-20 mt-3 animate-pulse' />
          }

          return value.value
        }
      }
    })
  }, [columns])

  return (
    <div className={'ag-theme-alpine'} style={{ height: small ? 'auto' : 619 }}>
      <AgGridReact
        pagination
        suppressCellFocus
        rowHeight={52}
        rowClass={'flex'}
        rowModelType={'infinite'}
        //@ts-ignore
        datasource={dataSource}
        paginationPageSizeSelector={[10]}
        onGridReady={handleGridReady}
        cacheBlockSize={serverSidePagination ? 25 : 1000}
        cacheOverflowSize={2}
        serverSideInitialRowCount={small ? 1 : 10}
        maxConcurrentDatasourceRequests={1}
        infiniteInitialRowCount={small ? 1 : 10}
        maxBlocksInCache={30}
        paginationPageSize={10}
        columnDefs={columns as (ColDef<T> | ColGroupDef<T>)[]}
        defaultColDef={{
          flex: 1,
          filter: false,
          sortable: false,
          suppressHeaderMenuButton: true
        }}
        getRowId={getRowId}
        rowData={null}
        suppressRowClickSelection
        onRowDoubleClicked={onRowDoubleClick}
        domLayout={small ? 'autoHeight' : undefined}
        blockLoadDebounceMillis={200}
      />
    </div>
  )
}
