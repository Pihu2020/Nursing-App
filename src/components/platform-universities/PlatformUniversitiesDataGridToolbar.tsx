import React, { useCallback } from 'react'
import { AppDispatch, useAppDispatch } from 'src/store'
import { openCreateUniversityDialogAction } from '@/store/universities/universitiesSlice'

export const PlatformUniversitiesDataGridToolbar: React.FC = () => {
  const dispatch: AppDispatch = useAppDispatch()

  const openCreateUniversityModal = useCallback(() => {
    dispatch(openCreateUniversityDialogAction({ open: true }))
  }, [dispatch])

  return (
    <div className='flex justify-between pt-6 pb-8 grow gap-5 items-center flex-row'>
      <h2 className='font-josefin font-semibold text-xl xs:text-2xl mr-auto md:mr-0'>Platform Universities</h2>

      <button
        onClick={openCreateUniversityModal}
        className='whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled px-3 xs:px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
      >
        Create University
      </button>
    </div>
  )
}
