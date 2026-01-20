import React, { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { RootState, useAppDispatch } from 'src/store'
import { FormBackdrop } from 'src/components/shared/RHFFormBuilder/FormBackdrop'
import { CreateUniversityForm } from './CreateUniversityForm'
import { Dialog } from '@/components/shared/Dialog'
import { openCreateUniversityDialogAction } from '@/store/universities/universitiesSlice'

export const CreateUniversityDialog = () => {
  const dispatch = useAppDispatch()

  const isDialogOpen = useSelector((state: RootState) => state.universities.openCreateUpdateUniversityDialog)
  const isLoading = useSelector((state: RootState) => state.universities.isLoadingCreateUpdateUniversity)

  const handleClose = useCallback(() => {
    dispatch(openCreateUniversityDialogAction({ open: false }))
  }, [dispatch])

  return (
    <>
      <Dialog title={'Create University'} onClose={handleClose} open={isDialogOpen}>
        <CreateUniversityForm />
      </Dialog>
      <FormBackdrop fixed isLoading={isLoading} />
    </>
  )
}
