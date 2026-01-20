import { Dialog } from '@/components/shared/Dialog'
import { FormBackdrop } from '@/components/shared/RHFFormBuilder/FormBackdrop'
import { RootState, useAppDispatch } from '@/store'
import { openAddNewsDialogAction } from '@/store/news/newsSlice'
import React from 'react'
import { useSelector } from 'react-redux'
import { NewsAddForm } from './NewsAddForm/NewsAddForm'

export const NewsAddNewDialog = () => {
  const dispatch = useAppDispatch()

  const isLoadingAddNews = useSelector((state: RootState) => state.news.isLoadingAddNews)
  const isDialogOpen = useSelector((state: RootState) => state.news.addNewDialog)

  const handleClose = () => {
    dispatch(openAddNewsDialogAction({ open: false }))
  }

  return (
    <>
      <Dialog title={'Add News'} onClose={handleClose} open={isDialogOpen}>
        <NewsAddForm />
      </Dialog>
      <FormBackdrop fixed isLoading={isLoadingAddNews} />
    </>
  )
}
