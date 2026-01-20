import { RootState } from '@/store'
import useIsLoading from '@/utils/useIsLoading'
import { useState } from 'react'
import { useSelector } from 'react-redux'

interface IMyProfileDataRowProps {
  title: string
  value?: string
  isLoading: boolean
}

export const MyProfileDataRow: React.FC<IMyProfileDataRowProps> = ({ title, value, isLoading }) => {
  const profile = useSelector((state: RootState) => state.profile.data.profile)
  if (isLoading) {
    return (
      <div className='flex flex-col items-center xs:items-start'>
        <div className='h-2 xs:h-4 xs:mb-2 bg-gray-200 rounded-full w-[60px] animate-pulse' />
        <div className='h-3.5 xs:h-6 mt-1 xs:mt-2 mb-px xs:mb-2 bg-gray-200 rounded-full w-[120px] xs:w-[150px] sm:w-[250px]  animate-pulse' />
      </div>
    )
  }
  if(profile?.role!="public_user" && title=="Program Start Date")
  {
    return null
  }
  return (
    <div className='flex flex-col items-center xs:items-start overflow-hidden'>
      <h6 className='text-[9px] xs:text-base text-text-secondary font-josefin -mb-0.5 xs:mb-2'>{title}</h6>
      <p className='font-josefin font-semibold text-xs xs:text-2xl text-ellipsis overflow-hidden xs:w-full whitespace-nowrap'>
        {value}
      </p>
    </div>
  )
}
