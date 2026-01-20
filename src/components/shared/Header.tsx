import { Bars3Icon } from '@heroicons/react/20/solid'
import { useState } from 'react'
import Link from 'next/link'
import { SidebarMobile } from './Sidebar/SidebarMobile'
import { useRouter } from 'next/router'
import { SearchCourses } from './SearchCourses'
import { ChevronLeftIcon } from '@heroicons/react/24/outline'
import { useSelector } from 'react-redux'
import { RootState, useAppDispatch } from '@/store'
import { Icon } from '@iconify/react/dist/iconify.js'
import { openLogoutDialogAction } from '@/store/auth/authSlice'
import { DashboardContent } from '../dashboard/content/DashboardContent'

export const Header = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const role = useSelector((state: RootState) => state.profile.data.profile?.role)
  const isAuthentified = useSelector((state: RootState) => state.auth.isAuthentified)

  const displaySearchCoursesBox =
    !router.pathname.includes('/search-universities') && !router.pathname.includes('/universities/')
  const isInstitutionAdmin = role === 'admin'
  const isPublicUser = role === 'public_user'
  const isRecruiter = role === 'recruiter'
  const isWebAdmin = role === 'webadmin'
  const isPublicPage = router.asPath === '/'

  const uuidRegex = /\/universities\/[0-9a-fA-F-]{36}$/
  const displayBackButton = uuidRegex.test(router.asPath)

  const handleBackPressed = () => {
    router.back()
  }

  const handleLogout = () => {
    dispatch(openLogoutDialogAction({ open: true }))
  }

  return (
    <header className='lg:fixed lg:shadow-sm inset-x-0 top-0 bg-white lg:z-40'>
      <div className='max-w-[1440px] ml-auto mr-auto'>
        <SidebarMobile
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          content={
            <div className='flex flex-col gap-3 flex-1 z-50'>
              {(isWebAdmin || isInstitutionAdmin) && (
                <Link className='text-white text-center font-semibold hover:text-white/70 ' href='/admin-panel'>
                  Admin Panel
                </Link>
              )}
              {isWebAdmin && (
                <>
                  <Link className='text-white text-center font-semibold hover:text-white/70 ' href='/content-panel'>
                    Content Panel
                  </Link>
                  <Link className='text-white text-center font-semibold hover:text-white/70 ' href='/platform-users'>
                    Users
                  </Link>
                  <Link
                    className='text-white text-center font-semibold hover:text-white/70 '
                    href='/platform-universities'
                  >
                    Universities
                  </Link>
                </>
              )}
              {isInstitutionAdmin && (
                <Link className='text-white text-center font-semibold hover:text-white/70 ' href='/institution-edit'>
                  Institution
                </Link>
              )}
              {isRecruiter && (
                <>
                  <Link className='text-white text-center font-semibold hover:text-white/70 ' href='/inquiries'>
                    Inquiries
                  </Link>
                  <Link className='text-white text-center font-semibold hover:text-white/70 ' href='/institution'>
                    Institution
                  </Link>
                </>
              )}
            {(isPublicUser || !isAuthentified) ?  <Link href='/'>
              <button
                type='button'
                className='rounded-md w-full bg-white px-14 py-2 text-sm font-josefin text-primary-rose shadow-sm hover:bg-primary-rose-hover hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
               Home
              </button>
            </Link> : null}
            {displaySearchCoursesBox && (isPublicUser || !isAuthentified) ?  <Link href='/search-universities'>
              <button
                type='button'
                className='rounded-md w-full bg-white px-14 py-2 text-sm font-josefin text-primary-rose shadow-sm hover:bg-primary-rose-hover hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
               Search
              </button>
            </Link> : null}
              <Link href={isAuthentified ? '/my-profile' : '/login'}>
                <button
                  type='button'
                  className='rounded-md w-full bg-white px-14 py-2 text-sm font-josefin text-primary-rose shadow-sm hover:bg-primary-rose-hover hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                >
                  {isAuthentified ? 'My account' : 'Sign in'}
                </button>
              </Link>

              {isAuthentified && (
                <button
                  onClick={handleLogout}
                  className='mt-auto -ml-12 text-white hover:text-white/70 ml-4 flex justify-center items-center'
                >
                  <Icon icon='material-symbols:logout' fontSize={20} />
                  <span className='text-white text-center font-semibold hover:text-white/70 ml-2'>Log out</span>
                </button>
              )}
            </div>
          }
        />
        <nav className='flex flex-row p-6 justify-between lg:px-16 flex-wrap xs:flex-nowrap' aria-label='Global'>
          {displayBackButton ? (
            <button onClick={handleBackPressed} className='block lg:hidden'>
              <ChevronLeftIcon className='h-7 w-7' />
            </button>
          ) : (
            <div className='lg:hidden' />
          )}
          <div className='flex self-center xs:mr-1 basis-24'>
          <img className='h-height-logo w-width-logo' src='/assets/logo.png' alt='Nursing portal logo' />
          
          </div>
          {/* {displaySearchCoursesBox && (isPublicUser || !isAuthentified) ? <SearchCourses /> : null} */}
          <div className='flex lg:hidden xs:ml-3'>
            <button
              type='button'
              className='-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700'
              onClick={() => setSidebarOpen(true)}
            >
              <span className='sr-only'>Open main menu</span>
              <Bars3Icon className='h-6 w-6' aria-hidden='true' />
            </button>
          </div>
          <div className='hidden lg:flex lg:justify-end gap-3 items-center ml-3'>
            {(isWebAdmin || isInstitutionAdmin) && (
              <Link className='text-gray-500 font-semibold hover:text-gray-600 mr-4' href='/admin-panel'>
                Admin Panel
              </Link>
            )}
            {isWebAdmin && (
              <>
                <Link className='text-gray-500 font-semibold hover:text-gray-600 mr-4' href='/content-panel'>
                  Content Panel
                </Link>
                <Link className='text-gray-500 font-semibold hover:text-gray-600 mr-4' href='/platform-users'>
                  Users
                </Link>
                <Link className='text-gray-500 font-semibold hover:text-gray-600 mr-4' href='/platform-universities'>
                  Universities
                </Link>
              </>
            )}
            {isInstitutionAdmin && (
              <Link className='text-gray-500 font-semibold hover:text-gray-600 mr-4' href='/institution-edit'>
                Institution
              </Link>
            )}
            {isRecruiter && (
              <>
                <Link className='text-gray-500 font-semibold hover:text-gray-600 mr-4' href='/inquiries'>
                  Inquiries
                </Link>
                <Link className='text-gray-500 font-semibold hover:text-gray-600 mr-4' href='/institution'>
                  Institution
                </Link>
              </>
            )}
             {(isPublicUser || !isAuthentified) ?  <Link href='/'>
              <button
                type='button'
                className='whitespace-nowrap rounded-md bg-primary-rose px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
               Home
              </button>
            </Link> : null}
            {displaySearchCoursesBox && (isPublicUser || !isAuthentified) ?  <Link href='/search-universities'>
              <button
                type='button'
                className='whitespace-nowrap rounded-md bg-primary-rose px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
               Search
              </button>
            </Link> : null}
            <Link href={isAuthentified ? '/my-profile' : '/login'}>
              <button
                type='button'
                className='whitespace-nowrap rounded-md bg-primary-rose px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                {isAuthentified ? 'My account' : 'Sign in'}
              </button>
            </Link>
            {isAuthentified && (
              <button onClick={handleLogout} className='text-gray-600 hover:text-gray-700 ml-4'>
                <Icon icon='material-symbols:logout' fontSize={20} />
              </button>
            )
            }
          </div>
        </nav>
      </div>
    </header>
  )
}
