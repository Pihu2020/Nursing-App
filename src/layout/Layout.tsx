import React from 'react'
import { Footer } from '@/components/shared/Footer'
import { Header } from '@/components/shared/Header'
import { LogoutDialog } from '@/components/shared/LogoutDialog'
import { PublicFooter } from '@/components/shared/PublicFooter'
import { useRouter } from 'next/router'

interface ILayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<ILayoutProps> = ({ children }) => {
  const router = useRouter()

  const isDashboardPage = router.asPath === '/'

  return (
    <>
      <div className='flex flex-col min-h-screen bg-white lg:bg-light-primary-gray'>
        <Header />
        <div>
          <div className={`${!isDashboardPage && 'max-w-[1440px]'} ml-auto mr-auto`}>
            <main className={`flex-grow ${!isDashboardPage && 'px-5 lg:px-16'}`}>{children}</main>
          </div>
        </div>
        <div className='mt-auto'>
          <Footer isDashboardPage={isDashboardPage} />
        </div>
      </div>
      <LogoutDialog />
    </>
  )
}

export default Layout
