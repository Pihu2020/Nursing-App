import React, { useEffect } from 'react'
import { UniversityInquireDataRow } from './UniversityInquireDataRow'
import { RootState, useAppDispatch } from '@/store'
import { useSelector } from 'react-redux'
import { UniversityInquireDataRowSkeleton } from './UniversityInquireDataRowSkeleton'
import { fetchInquireUniversity } from '@/store/profile/middleware/fetchInquireUniversities'

export const UniversityInquireCard = () => {
  const dispatch = useAppDispatch()

  const role = useSelector((state: RootState) => state.profile.data.profile?.role)
  const isLoading = useSelector((state: RootState) => state.profile.isLoadingCourses)
  const inquireUniversities = useSelector((state: RootState) => state.profile.data?.universityInquires ?? [])

  useEffect(() => {
    if (role === 'public_user') {
      dispatch(fetchInquireUniversity())
    }
  }, [dispatch, role])

  if (role !== 'public_user') {
    return null
  }

  return (
    <div className='w-full mt-4 xs:mt-5 xs:pl-4 2xl:pl-10 py-3 xs:py-8 rounded-2xl bg-white'>
      <div className='flex flex-col'>
        <div className='flex justify-center xs:justify-start mb-6 xs:mb-12'>
          {isLoading ? (
            <div className='h-[18px] xs:h-8 mb-1.5 mt-1 xs:mb-0.5 xs:mt-0.5 bg-gray-200 rounded-full w-[203px] xs:w-[340px] animate-pulse' />
          ) : (
            <h3 className='text-lg xs:text-3xl font-semibold font-josefin'>Universities I inquired about</h3>
          )}
        </div>
        <div>
          {isLoading ? (
            <>
              <UniversityInquireDataRowSkeleton />
            </>
          ) : (
            <>
              {inquireUniversities.length == 0 ? (
                <div className='flex w-full justify-center'>
                  <span className='font-josefin text-text-secondary'>No universities inquired yet</span>
                </div>
              ) : (
                inquireUniversities.map((el, index) => (
                  <UniversityInquireDataRow
                    key={`${el.id}-${index}`}
                    name={el.name}
                    id={el.id}
                    address={el.address}
                    curriculumPlans={el.curriculum_plans as string}
                    degreePrograms={el.degree_programs as string}
                    description={el.description}
                  />
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
