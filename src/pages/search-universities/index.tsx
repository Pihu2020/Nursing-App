import { FilterForm } from '@/components/search-universities/FilterForm'
import { SearchFeed } from '@/components/search-universities/SearchFeed'
import { ChevronLeftIcon } from '@heroicons/react/20/solid'
import 'ckeditor5/ckeditor5.css'
import router from 'next/router'

const SearchPage = () => {
  
  const handleBackPressed = () => {
    router.back()
  }
  return (
    <><div className='flex flex-col lg:grid lg:grid-cols-12 lg:mt-32'>
      <button className='hidden lg:flex flex-row items-center mb-5 cursor-pointer' onClick={handleBackPressed}>
          <ChevronLeftIcon className='h-6 w-6 mr-2 mb-1' />
          <span className='text-stone font-josefin text-2xl'>Back</span>
        </button>
    </div>
    <div className='flex flex-col lg:grid lg:grid-cols-12 mb-10 gap-3'>
        <div className='lg:col-span-4 xl:col-span-3'>
          <FilterForm />
        </div>
        <div className='lg:col-span-8 xl:col-span-9'>
          <SearchFeed />
        </div>
      </div></>
  )
}

SearchPage.authRoleGuard = true
SearchPage.roleRequired = ['public_user']

export default SearchPage
