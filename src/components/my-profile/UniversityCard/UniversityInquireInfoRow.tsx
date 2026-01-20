interface ICourseInfoRowProps {
  title: string
  value: string
}

export const UniversityInquireInfoRow: React.FC<ICourseInfoRowProps> = ({ title, value }) => {
  return (
    <div className='flex flex-col overflow-hidden'>
      <h6 className='!text-xl xs:text-base font-semibold font-josefin -mb-0.5 xs:mb-2'>{title}</h6>
      <div className='font-josefin font-semibold text-xs xs:text-2xl text-ellipsis overflow-hidden w-full'>
        <p
          className='ck ck-content prose max-w-full !font-josefin text-text-secondary font-normal text-xs text-ellipsis overflow-hidden'
          dangerouslySetInnerHTML={{ __html: value }}
        />
      </div>
    </div>
  )
}
