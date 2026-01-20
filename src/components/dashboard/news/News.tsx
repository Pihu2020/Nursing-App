import { RootState, useAppDispatch } from '@/store'
import { fetchNews } from '@/store/news/middleware/fetchNews'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'

export const News = () => {
  const dispatch = useAppDispatch()
  const news = useSelector((state: RootState) => state.news.data)
  const isLoading = useSelector((state: RootState) => state.news.isLoading)

  useEffect(() => {
    dispatch(fetchNews())
  }, [dispatch])

  return (
    <>
      <div className={`py-14 lg:py-6 px-12 lg:px-6 bg-light-background-gray lg:bg-white rounded-3xl`}>
        {isLoading ? (
          <div className='flex flex-col h-full w-full rounded-3xl lg:bg-white mb-10'>
            <div className='w-[50%] bg-gray-300 lg:bg-gray-200 animate-pulse h-[40px] lg:h-[36px] self-center lg:self-start rounded-full mb-14 lg:mb-6' />
            {Array(5)
              .fill(null)
              .map((_, index) => (
                <div key={index}>
                  <div className='w-full bg-gray-300 lg:bg-gray-200 animate-pulse h-[16px] rounded-3xl mb-3' />
                  <div className='w-full bg-gray-300 lg:bg-gray-200 animate-pulse h-[16px] rounded-3xl mb-3' />
                  <div className='w-full bg-gray-300 lg:bg-gray-200 animate-pulse h-[16px] rounded-3xl mb-3' />
                  {index != 4 ? (
                    <hr className='mt-10 mb-10 lg:mt-4 lg:mb-4 border-[1.5px] border-black opacity-20' />
                  ) : null}
                </div>
              ))}
          </div>
        ) : (
          <>
            <p className='font-josefin font-semibold text-4xl text-center lg:text-2xl lg:text-left mb-14 lg:mb-3'>
              News feed
            </p>
            <ul className='flex flex-col'>
              {news?.map((item, index) => (
                <div key={item.id}>
                  <li>
                    <span className='font-josefin font-medium font-xl text-justify lg:text-left'>
                      <div
                        className='ck ck-content prose max-w-full font-josefin font-normal text-text-secondary text-xs pr-5 lg:pr-10 text-ellipsis overflow-hidden'
                        dangerouslySetInnerHTML={{ __html: item.text }}
                      />
                    </span>
                  </li>
                  {index != news.length - 1 ? (
                    <hr className='mt-10 mb-10 lg:mt-4 lg:mb-4 border-[1.5px] border-black opacity-20' />
                  ) : null}
                </div>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  )
}
