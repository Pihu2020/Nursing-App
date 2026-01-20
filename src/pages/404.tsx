import BlankLayout from '@/layout/BlankLayout'
import Link from 'next/link'
import { ReactNode } from 'react'

const NotFound = () => {
  return (
    <div className={'sm:px-8 flex h-full items-center'}>
      <div className='mx-auto w-full max-w-7xl lg:px-8'>
        <div className='relative px-4 sm:px-8 lg:px-12'>
          <div className='mx-auto max-w-2xl lg:max-w-5xl'>
            <div className='flex flex-col items-center'>
              <p className='text-base font-semibold text-white-400 '>404</p>
              <h1 className='mt-4 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl '>Page not found</h1>
              <p className='mt-4 text-base text-zinc-600 '>Sorry, we couldn’t find the page you’re looking for.</p>
              <Link
                href='/'
                className="'whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled mt-4 px-3 xs:px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Go back home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

NotFound.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

export default NotFound
