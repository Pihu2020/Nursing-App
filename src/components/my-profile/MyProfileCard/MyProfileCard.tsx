import React, { useCallback, useEffect, useMemo, useState } from 'react'
import EditSvg from '@/assets/icons/edit.svg'
import { MyProfileDataRow } from './MyProfileDataRow'
import { IconButton } from '@/components/shared/IconButton'
import dayjs from 'dayjs'
import { classNames } from '@/utils/classNames'
import { RootState, useAppDispatch } from '@/store'
import { fetchProfile } from '@/store/profile/middleware/fetchProfile'
import { useSelector } from 'react-redux'
import { toggleEdit } from '@/store/profile/profileSlice'
import { MyProfileForm } from './MyProfileForm/MyProfileForm'

export const MyProfileCard = () => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchProfile())
  }, [dispatch])

  const isLoading = useSelector((state: RootState) => state.profile.isLoadingProfile)
  const isEdit = useSelector((state: RootState) => state.profile.isEdit)
  const profile = useSelector((state: RootState) => state.profile.data.profile)

  const profileData = useMemo(() => {
    return [
      {
        title: 'First Name',
        value: profile?.first_name
      },
      {
        title: 'Last Name',
        value: profile?.last_name
      },

      {
        title: 'Program Start Date',
        value: profile?.program_start_date
          ? profile?.program_start_date
          : 'Not specified'
      },
      {
        title: 'Phone',
        value: profile?.phone_number
      },
      {
        title: 'Email',
        value: profile?.email
      }
    ]
  }, [profile?.program_start_date, profile?.email, profile?.first_name, profile?.last_name, profile?.phone_number])

  const handleToggleEdit = useCallback(() => {
    dispatch(toggleEdit())
  }, [dispatch])

  return (
    <div className='border bg-white border-gray-200 w-full pl-4 pr-4 xs:pr-5 2xl:px-10 py-3 xs:py-8 !rounded-2xl order-1 lg:border-0'>
      <div className='flex flex-col'>
        <div className='flex justify-between items-center mb-12'>
          <div className='xs:hidden'></div>
          {isLoading && !isEdit ? (
            <div className='h-[18px] xs:h-8 mb-1.5 mt-1 xs:mb-0.5 xs:mt-0.5 bg-gray-200 rounded-full w-[85px] xs:w-[140px] animate-pulse' />
          ) : (
            <h3 className='text-lg xs:text-3xl font-semibold font-josefin'>My profile</h3>
          )}

          <IconButton onClick={handleToggleEdit} disabled={isLoading || isEdit}>
            <EditSvg className='w-4 h-4 xs:w-7 xs:h-7' />
          </IconButton>
        </div>
        {isEdit ? (
          <MyProfileForm />
        ) : (
          <div
            className={classNames(
              'grid gap-y-4 xs:gap-y-16 gap-x-5 grid-cols-1 xs:grid-cols-2 ml-auto mr-auto 2xl:mr-36 w-full xl:w-8/12 mb-8 xs:mb-10',
              isLoading ? 'py-px xs:py-0' : null
            )}
          >
            {profileData.map(el => (
              <MyProfileDataRow key={el.title} title={el.title} value={el.value} isLoading={isLoading} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
