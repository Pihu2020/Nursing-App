import { Map } from '../components/dashboard/map/Map'
import { News } from '@/components/dashboard/news/News'
import { useEffect } from 'react'
import { fetchDashboardContent } from '@/store/news/middleware/fetchDashboardContent'
import { useAppDispatch } from '@/store'
import Head from 'next/head'
import 'ckeditor5/ckeditor5.css'
import { DashboardContent } from '@/components/dashboard/content/DashboardContent'

export default function DashboardPage() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchDashboardContent())
  }, [])

  return (
    <>
      <Head>
        <meta property='og:title' content='Home' />
      </Head>
      <div className='lg:mt-20'>
        <div className='bg-[#0072CE] !text-white lg:px-16 px-5'>
          <div className='max-w-[1440px] mr-auto ml-auto lg:px-16 p-6'>
            <DashboardContent position='public_main' />
          </div>
        </div>
        <div className='max-w-[1440px] mr-auto ml-auto flex flex-col px-5 lg:px-16 lg:grid lg:grid-cols-12 lg:flex-row lg:justify-between gap-9 lg:gap-5 mb-5 lg:mb-32 mt-5 lg:mt-10'>
          <div className='col-span-12'>
            <Map />
          </div>
          {/* <div className='col-span-5'>
            <News />
          </div> */}
        </div>
      </div>
    </>
  )
}
