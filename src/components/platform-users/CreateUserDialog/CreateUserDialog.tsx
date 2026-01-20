import React, { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { RootState, useAppDispatch } from 'src/store'
import { FormBackdrop } from 'src/components/shared/RHFFormBuilder/FormBackdrop'
import { CreateUserForm } from './CreateUserForm'
import { Dialog } from '@/components/shared/Dialog'
import { openCreateUserDialogAction } from '@/store/platform-users/platformUsersSlice'

export const CreateUserDialog = () => {
  const dispatch = useAppDispatch()

  const isDialogOpen = useSelector((state: RootState) => state.platformUsers.openCreateUserDialog)
  const isLoading = useSelector((state: RootState) => state.platformUsers.isLoadingCreateUser)

  const handleClose = useCallback(() => {
    dispatch(openCreateUserDialogAction({ open: false }))
  }, [dispatch])

  return (
    <>
      <Dialog title={'Create User'} onClose={handleClose} open={isDialogOpen}>
        <CreateUserForm />
      </Dialog>
      <FormBackdrop fixed isLoading={isLoading} />
    </>
  )
}
