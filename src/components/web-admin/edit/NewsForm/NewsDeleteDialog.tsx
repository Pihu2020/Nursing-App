import { RootState, useAppDispatch } from '@/store'
import { openDeleteNewsDialogAction } from '@/store/news/newsSlice'
import React from 'react'
import { useSelector } from 'react-redux'
import { fetchNews } from '@/store/news/middleware/fetchNews'
import { deleteNews } from '@/store/news/middleware/deleteNews'
import { DeleteDialog } from '@/components/shared/DeleteDialog'

export const NewsDeleteDialog = () => {
  const dispatch = useAppDispatch()

  const isDeleteDialogOpen = useSelector((state: RootState) => state.news.isDeleteDialogOpen)
  const selectedCourse = useSelector((state: RootState) => state.news.selectedNewsId)
  const isLoadingDelete = useSelector((state: RootState) => state.news.isLoadingDelete)

  const handleClose = () => {
    dispatch(openDeleteNewsDialogAction({ open: false, newsId: null }))
  }

  const handleConfirm = async () => {
    await dispatch(deleteNews(selectedCourse as string))
    dispatch(fetchNews())
  }

  return (
    <>
      <DeleteDialog
        isLoading={isLoadingDelete}
        onCancel={handleClose}
        onConfirm={handleConfirm}
        open={isDeleteDialogOpen}
        title='Are you sure you want to delete these news article?'
        confirmLabel='Confirm'
      />
    </>
  )
}
