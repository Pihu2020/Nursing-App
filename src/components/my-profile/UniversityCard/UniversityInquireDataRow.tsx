import { UniversityInquireInfoRow } from './UniversityInquireInfoRow'

interface ICourseDataRowDataRowProps {
  name: string
  address: string
  curriculumPlans: string
  degreePrograms: string
  description: string
  id: string
}

export const UniversityInquireDataRow: React.FC<ICourseDataRowDataRowProps> = ({
  name,
  address,
  curriculumPlans,
  degreePrograms,
  description
}) => {
  const universityData = [
    {
      title: 'Address',
      value: address
    },
    {
      title: 'Curriculum Plans',
      value: curriculumPlans
    },
    {
      title: 'Degree Programs',
      value: degreePrograms
    }
  ]

  return (
    <div className='!rounded-2xl flex flex-col xs:border-0 shadow-none mb-7 xs:mb-0 pr-2 ring-1 ring-gray-300 xs:ring-0'>
      <p className='flex flex-row gap-3 items-center font-josefin font-semibold text-xs xs:text-2xl mb-4 ml-10 xs:ml-12 mt-5 xs:mt-0'>
        {name}
      </p>

      <div className='border-gray-200 !rounded-2xl shadow-none mb-12 xs:mb-1.50 xs:mr-6 2xl:mr-20 xs:border'>
        <div
          className={
            'grid grid-cols-1 gap-5 xs:mr-auto xs:w-11/12 xl:w-10/12 mt-5 xs:mt-14 ml-10 xs:ml-8 xl:ml-14 mb-5 xs:mb-12'
          }
        >
          {universityData.map((el, index) => (
            <div key={`university_${index}`} className='border-b-2'>
              <UniversityInquireInfoRow key={el.title} title={el.title} value={el.value} />
            </div>
          ))}
        </div>

        <div className='text-text-secondary px-8 xs:px-14 mb-5 xs:mb-12 text-xs xs:text-sm'>
          <p
            className='ck ck-content prose max-w-full !font-josefin font-normal text-text-secondary text-xs text-ellipsis overflow-hidden max-h-48'
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
            }}
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>
      </div>
    </div>
  )
}
