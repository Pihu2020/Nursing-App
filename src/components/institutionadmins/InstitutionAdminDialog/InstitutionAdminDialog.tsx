import React, { useCallback, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState, useAppDispatch } from 'src/store'
import { FormBackdrop } from 'src/components/shared/RHFFormBuilder/FormBackdrop'
import { openAddInstitutionAdminDialogAction } from 'src/store/institutionadmins/institutionadminsSlice'
import { InstitutionAdminForm } from './InstitutionAdminForm'
import { Dialog } from '@/components/shared/Dialog'
import { fetchAllUsers } from '@/store/institutionadmins/middleware/fetchAllUsers'
import { fetchUniversities } from '@/store/institutionadmins/middleware/fetchUniversities'

export const InstitutionAdminDialog = () => {
  const dispatch = useAppDispatch()

  const isDialogOpen = useSelector((state: RootState) => state.institutionadmins.openAddInstitutionAdminDialog)
  const isLoading = useSelector(
    (state: RootState) =>
      state.institutionadmins.isLoadingCreate ||
      state.institutionadmins.isLoadingAllUniversities ||
      state.institutionadmins.isLoadingAllUsers
  )

  useEffect(() => {
    if (isDialogOpen) {
      dispatch(fetchAllUsers())
      dispatch(fetchUniversities())
    }
  }, [isDialogOpen])

  const handleClose = useCallback(() => {
    dispatch(openAddInstitutionAdminDialogAction({ open: false }))
  }, [dispatch])

  return (
    <>
      <Dialog title={'Add User'} onClose={handleClose} open={isDialogOpen}>
        <InstitutionAdminForm />
      </Dialog>
      <FormBackdrop fixed isLoading={isLoading} />
    </>
  )
}
