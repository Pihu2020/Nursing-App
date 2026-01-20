import React, { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { RootState, useAppDispatch } from '@/store'
import { deleteUniversity } from '@/store/universities/middleware/deleteUniversity'
import { openDeleteUniversityDialogAction } from '@/store/universities/universitiesSlice'
import { DeleteDialog } from '@/components/shared/DeleteDialog'
import { useAgGrid } from '@/providers/ag-grid'

export const UniversityDeleteDialog = () => {
  const isDeleteDialogOpen = useSelector((state: RootState) => state.universities.openDeleteUniversityDialog)
  const isLoading = useSelector((state: RootState) => state.universities.isLoadingDeleteUniversity)

  const { gridApiRef } = useAgGrid()

  const dispatch = useAppDispatch()

  const handleConfirmDelete = useCallback(async () => {
    await dispatch(deleteUniversity())
    gridApiRef.one?.purgeInfiniteCache()
  }, [dispatch, gridApiRef])

  const handleCancelDelete = useCallback(() => {
    dispatch(openDeleteUniversityDialogAction({ open: false }))
  }, [dispatch])

  return (
    <DeleteDialog
      isLoading={isLoading}
      open={isDeleteDialogOpen}
      title={'Are you sure you want to delete this university?'}
      onConfirm={handleConfirmDelete}
      onCancel={handleCancelDelete}
    />
  )
}
