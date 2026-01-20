import { RootState } from '@/store'
import useIsLoading from '@/utils/useIsLoading'
import classNames from 'classnames'
import { useSelector } from 'react-redux'

interface IDashboardTextForm {
  position: 'public_main' | 'public_footer'
}

export const DashboardContent: React.FC<IDashboardTextForm> = ({ position }) => {
  const dashboardContent = useSelector(
    (state: RootState) => state.news.dashboardText.find(el => el.name === position)?.text_value ?? ''
  )
  const isLoading = useSelector((state: RootState) => state.news.dashboardLoading)

  return (
    <>
      {isLoading ? (
        <div className='lg:mt-3 flex flex-col gap-2 pr-5 lg:pr-10'>
          <div
            className={classNames(
              'self-center animate-pulse w-[40%] h-2 rounded-2xl',
              position === 'public_footer' ? 'bg-blue-200' : 'bg-red-400'
            )}
          />
          <div
            className={classNames(
              'animate-pulse w-full h-2 rounded-2xl',
              position === 'public_footer' ? 'bg-blue-200' : 'bg-red-400'
            )}
          />
          <div
            className={classNames(
              'animate-pulse w-full h-2 rounded-2xl',
              position === 'public_footer' ? 'bg-blue-200' : 'bg-red-400'
            )}
          />
          <div
            className={classNames(
              'animate-pulse w-full h-2 rounded-2xl',
              position === 'public_footer' ? 'bg-blue-200' : 'bg-red-400'
            )}
          />
          <div
            className={classNames(
              'animate-pulse w-full h-2 rounded-2xl',
              position === 'public_footer' ? 'bg-blue-200' : 'bg-red-400'
            )}
          />
        </div>
      ) : position === 'public_footer' ? (
        <div
          className='text-center lg:mt-10 ck ck-content prose max-w-full !font-josefin font-normal text-white  text-xs pr-5 lg:pr-10 text-ellipsis overflow-hidden w-screen dashboard-porse'
          dangerouslySetInnerHTML={{ __html: dashboardContent }}
        />
      ) : (
        <div
          className='text-center lg:mt-10 ck ck-content prose max-w-full !font-josefin !font-normal [&>p>*]:text-white text-white text-xs pr-5 lg:pr-10 text-ellipsis overflow-hidden dashboard-porse'
          dangerouslySetInnerHTML={{ __html: dashboardContent }}
        />
      )}
    </>
  )
}
