import { RootState, useAppDispatch } from '@/store'
import { applyInquire } from '@/store/inquiries/middleware/applyInquire'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/router'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import { classNames } from '@/utils/classNames'
import { CheckIcon, XMarkIcon } from '@heroicons/react/20/solid'
export const OverviewCard = () => {
  const selectedUniversity = useSelector((state: RootState) => state.universities.selectedUniversity)
  const isAuthentified = useSelector((state: RootState) => state.auth.isAuthentified)
  const role = useSelector((state: RootState) => state.profile.data.profile?.role)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const showInquireButton = role === 'public_user'
  const searchParams = useSearchParams()
  const isSubmit=searchParams.get('submitted')
  let admissionDate: string | null = null

  if (selectedUniversity?.admission_date_spring === 1) {
    admissionDate = 'Spring'
  }
  if (selectedUniversity?.admission_date_summer === 1) {
    admissionDate = admissionDate==null?'Summer':admissionDate+', Summer'
  }
  if (selectedUniversity?.admission_date_fall === 1) {
    admissionDate = admissionDate==null?'Fall':admissionDate+', fall'
  }
  if(showInquireButton && isSubmit=='true')
  {
    dispatch(applyInquire(selectedUniversity?.id as string))
    router.replace('/universities/'+selectedUniversity?.id)
  }
  const handleInquire = (id: string) => {
    if (!isAuthentified) {
      toast.custom(
        <div className='flex max-width-toast w-full max-w-xs items-center rounded-lg p-4 text-gray-500 shadow-2xl bg-red-100 '>
        <div
          className={classNames(
            'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500 text-white')}
        >
         <XMarkIcon width={25} />
        </div>
        <div className='ml-3 text-sm font-bold font-josefin text-black '>Please log in or create an account to complete your inquiry</div>
        <button
                  onClick={() => {
                    toast.dismiss()
                  }}
                  type='button'
                  className='-m-1.5 ml-auto inline-flex h-8 w-8 rounded-lg bg-white p-1.5 hover:bg-gray-100 hover:text-gray-900 focus:ring-2 focus:ring-gray-300 '
                >
                  <XMarkIcon width={'100%'} />
                </button>
      </div>
      );
      const originalReturnUrl = router.asPath
      router.push({
        pathname: '/login',
        query: { returnUrl: originalReturnUrl }
      })
    } else {
      dispatch(applyInquire(id))
    }
  }

  return (
    <div className='lg:px-40 flex flex-col'>
      <div className='flex flex-col border-b pb-10'>
        {showInquireButton || !isAuthentified ? (
          <button title="click here to if you would like the college to provide you additional information"
            type='button'
            onClick={() => {
              handleInquire(selectedUniversity?.id as string)
            }}
            className='rounded-md w-[30%] lg:w-[20%] self-end py-1 xl:py-2 bg-primary-rose text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover hover:text-white'
          >
            Inquire
          </button>
        ) : null}
        <div className='self-center text-center lg:self-start lg:text-left flex flex-col mt-8'>
          <h3 className='font-josefin font-bold text-2xl'>{selectedUniversity?.name}</h3>
          <span className='font-josefin font-normal text-text-secondary mt-2'>
            {selectedUniversity?.city}, {selectedUniversity?.state}
          </span>
        </div>
      </div>
      <div className='flex flex-col lg:pb-24'>
        {/* <h3 className='font-josefin font-bold text-xl mt-16 lg:mt-8'>Overview</h3> */}

        {/* <div className='prose max-w-full'>
          <div dangerouslySetInnerHTML={{ __html: selectedUniversity?.description as string }}
            className='ck ck-content mt-2 !font-josefin border border-gray-200 rounded-md shadow-sm p-5'
          />
        </div> */}
        <div className='grid grid-cols-12 mt-10 gap-3'>
          <div className='col-span-12 lg:col-span-6 border-text-secondary mt-5'>
            <h3 className='font-josefin font-bold text-xl border-b-2 py-2'>
              Program distinctives :
              <span className='font-normal text-zinc-500 text-base'>
                {' '}
                {selectedUniversity?.program_distinctives || ''}
              </span>
            </h3>
          </div>
          <div className='col-span-12 lg:col-span-6 mt-5'>
            <h3 className='font-josefin font-bold text-xl border-b-2 py-2'>
              Degree programs :
              <span className='font-normal text-zinc-500 text-base'> {selectedUniversity?.degree_programs || ''}</span>
            </h3>
          </div>

          <div className='col-span-12 lg:col-span-6 mt-5'>
            <h3 className='font-josefin font-bold text-xl border-b-2 py-2'>
              Admission date :<span className='font-normal text-zinc-500 text-base'> {admissionDate || ''}</span>
            </h3>
          </div>

          <div className='col-span-12 lg:col-span-6 mt-5'>
            <h3 className='font-josefin font-bold text-xl border-b-2 py-2'>
            Nursing Board Exam Pass Rates :
              <span className='font-normal text-zinc-500 text-base'> {selectedUniversity?.NCLEX_pass_rate || ''}</span>
            </h3>
          </div>

          <div className='col-span-12 mt-5'>
            <h3 className='font-josefin font-bold text-xl border-b-2 py-2'>
              Contact information:{' '}
              <span className='font-normal text-zinc-500 text-base'
                dangerouslySetInnerHTML={{ __html: selectedUniversity?.contact_information as string }}>
                {/* {' '}
                {selectedUniversity?.contact_information || ''} */}
              </span>
            </h3>
          </div>

          <div className='col-span-12 lg:col-span-6 mt-5'>
            <h3 className='font-josefin font-bold text-xl'>Curriculum/Plans of study</h3>

            <div className='prose max-w-full border rounded-md p-5 mt-3 min-h-24 university-wrap'>
              <div
                dangerouslySetInnerHTML={{ __html: selectedUniversity?.curriculum_plans as string }}
                className='ck ck-content mt-2 text-md !font-josefin text-zinc-500'
              />
            </div>
          </div>

          <div className='col-span-12 lg:col-span-6 mt-5'>
            <h3 className='font-josefin font-bold text-xl'>Financial Information</h3>

            <div className='prose max-w-full border rounded-md p-5 mt-3 min-h-24 university-wrap'>
              <div
                dangerouslySetInnerHTML={{ __html: selectedUniversity?.cost as string }}
                className='ck ck-content mt-2 !font-josefin text-zinc-500'
              />
            </div>
          </div>
          <div className='col-span-12 lg:col-span-6 mt-5'>
            <h3 className='font-josefin font-bold text-xl'>Admission Requirements</h3>

            <div className='prose max-w-full border rounded-md p-5 mt-3 min-h-24 university-wrap'>
              <div
                dangerouslySetInnerHTML={{ __html: selectedUniversity?.admission_requirements as string }}
                className='ck ck-content mt-2 text-md !font-josefin text-zinc-500'
              />
            </div>
          </div>

          <div className='col-span-12 lg:col-span-6 mt-5'>
            <h3 className='font-josefin font-bold text-xl'>Extra curricular activities</h3>

            <div className='prose max-w-full border rounded-md p-5 mt-3 min-h-24'>
              <div
                dangerouslySetInnerHTML={{ __html: selectedUniversity?.extra_curricular_activities as string }}
                className='ck ck-content mt-2 !font-josefin text-zinc-500'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
