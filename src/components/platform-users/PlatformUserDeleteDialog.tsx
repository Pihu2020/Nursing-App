import React, { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { RootState, useAppDispatch } from '@/store'
import { DeleteDialog } from '@/components/shared/DeleteDialog'
import { useAgGrid } from '@/providers/ag-grid'
import { deleteUser } from '@/store/platform-users/middleware/deleteUser'
import { openDeleteUserDialogAction } from '@/store/platform-users/platformUsersSlice'

export const PlatformUserDeleteDialog = () => {
  const isDeleteDialogOpen = useSelector((state: RootState) => state.platformUsers.openDeleteUserDialog)
  const isLoading = useSelector((state: RootState) => state.platformUsers.isLoadingCreateUser)

  const { gridApiRef } = useAgGrid()

  const dispatch = useAppDispatch()

  const handleConfirmDelete = useCallback(async () => {
    await dispatch(deleteUser())
    gridApiRef.one?.purgeInfiniteCache()
  }, [dispatch, gridApiRef])

  const handleCancelDelete = useCallback(() => {
    dispatch(openDeleteUserDialogAction({ open: false }))
  }, [dispatch])

  return (
    <DeleteDialog
      isLoading={isLoading}
      open={isDeleteDialogOpen}
      title={'Are you sure you want to delete this user?'}
      onConfirm={handleConfirmDelete}
      onCancel={handleCancelDelete}
    />
  )
}
