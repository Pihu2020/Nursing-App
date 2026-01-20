export const OverviewCardSkeleton = () => {
  return (
    <>
      <div className='flex flex-col '>
        <div className='w-[30%] h-10 bg-gray-200 animate-pulse rounded-full' />
        <div className='w-[20%] h-5 bg-gray-200 animate-pulse rounded-full mt-2' />
      </div>
      <div className='flex flex-col mt-12'>
        <div className='w-[20%] h-10 bg-gray-200 animate-pulse rounded-full' />
        <div className='w-full h-5 bg-gray-200 animate-pulse rounded-full mt-2' />
        <div className='w-full h-5 bg-gray-200 animate-pulse rounded-full mt-2' />
        <div className='w-full h-5 bg-gray-200 animate-pulse rounded-full mt-2' />
      </div>
    </>
  )
}
