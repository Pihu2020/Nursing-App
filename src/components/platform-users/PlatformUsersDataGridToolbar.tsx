import React, { useCallback } from 'react'
import { AppDispatch, useAppDispatch } from 'src/store'
import { UserRoleSelector } from './UserRoleSelector'
import { openCreateUserDialogAction } from '@/store/platform-users/platformUsersSlice'

export const PlatformUsersDataGridToolbar: React.FC = () => {
  const dispatch: AppDispatch = useAppDispatch()

  const openCreateUserModal = useCallback(() => {
    dispatch(openCreateUserDialogAction({ open: true }))
  }, [dispatch])

  return (
    <div className='flex justify-between pt-6 pb-8 grow gap-5 items-center flex-col md:flex-row'>
      <h2 className='font-josefin font-semibold text-xl xs:text-2xl mr-auto md:mr-0'>Platform Users</h2>

      <div className='flex items-center gap-4 mr-auto md:mr-0'>
        <button
          onClick={openCreateUserModal}
          className='whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled px-3 xs:px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
        >
          Create User
        </button>
        <UserRoleSelector />
      </div>
    </div>
  )
}
