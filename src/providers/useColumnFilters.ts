/* eslint-disable react-hooks/exhaustive-deps */
import { FilterModel } from 'ag-grid-community'
import { useCallback, useEffect, useState } from 'react'
import { useAgGrid } from './ag-grid'

export const useColumnFilters = (id = 'one') => {
  const { gridApiRef } = useAgGrid()
  const [columnFilters, setColumnFilters] = useState<FilterModel>({})

  const onFilterModified = useCallback(() => {
    setColumnFilters(gridApiRef[id]!.getFilterModel())
  }, [gridApiRef])

  useEffect(() => {
    const api = gridApiRef

    api[id]?.addEventListener('filterChanged', onFilterModified)

    return () => {
      api[id]?.removeEventListener('filterChanged', onFilterModified)
    }
  }, [gridApiRef, onFilterModified])

  return columnFilters
}
