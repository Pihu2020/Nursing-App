import React, { useCallback } from 'react'
import { AppDispatch, useAppDispatch } from 'src/store'
import { openAddInstitutionAdminDialogAction } from '@/store/institutionadmins/institutionadminsSlice'

export const InstitutionAdminsDataGridToolbar: React.FC = () => {
  const dispatch: AppDispatch = useAppDispatch()

  const createInstitutionAdmin = useCallback(() => {
    dispatch(openAddInstitutionAdminDialogAction({ open: true }))
  }, [dispatch])

  return (
    <div className='flex justify-between pt-6 pb-4 grow gap-5'>
      <h2 className='font-josefin font-semibold text-xl xs:text-2xl'>Institution Admins</h2>

      <button
        onClick={createInstitutionAdmin}
        className='whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled px-3 xs:px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
      >
        Add User
      </button>
    </div>
  )
}
