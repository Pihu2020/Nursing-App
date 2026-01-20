import SearchSvg from '@/assets/icons/search.svg'
import SearchFilterSvg from '@/assets/icons/search-filter.svg'
import Router from 'next/router'
import { FormEvent } from 'react'

export const SearchCourses = () => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const searchCourseName = ((e.target as HTMLFormElement)[0] as HTMLInputElement).value
    Router.push(`/search-universities${searchCourseName ? `?name=${searchCourseName}` : ''}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='flex justify-center align-center mx-auto order-last basis-full xs:order-[0] xs:basis-auto flex-1 mt-5 xs:mt-0'
    >
      <label htmlFor='courses-search' className='mb-2 text-sm font-medium text-gray-900 sr-only'>
        Search
      </label>
      <div className='relative w-full sm:w-[402px]'>
        <div className='absolute inset-y-0 start-0 flex items-center ps-5 pointer-events-none'>
          <SearchSvg />
        </div>
        <input
          type='search'
          id='courses-search'
          className='block w-full p-3 ps-12 font-josefin font-semibold leading-[14px] xs:leading-4 text-sm xs:text-base border border-gray-300 rounded-xl bg-bg focus:ring-primary-rose focus:border-primary-rose'
          placeholder='Search Courses'
        />
        <button
          type='submit'
          className='text-white absolute end-2.5 bottom-[5px] bg-primary-rose hover:bg-primary-rose-hover font-medium rounded-lg text-sm px-1 py-1'
        >
          <SearchFilterSvg className='w-6 h-6' width={25} />
        </button>
      </div>
    </form>
  )
}
