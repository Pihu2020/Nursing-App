import { RHFFormBuilder } from '@/components/shared/RHFFormBuilder/RHFFormBuilder'
import { RootState, useAppDispatch } from '@/store'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import { MainInformationFormPayload, mainInformationEditFormValidationSchema } from './MainInformationFormValidation'
import { zodResolver } from '@hookform/resolvers/zod'
import { mainInformationFormDefinition } from './MainInformationFormDefinition'
import { updateUniversity } from '@/store/universities/middleware/updateUniversity'
import { FormBackdrop } from '@/components/shared/RHFFormBuilder/FormBackdrop'

const defaultValues: MainInformationFormPayload = {
  name: '',
  address: '',
  state: '',
  city: '',
  description: '',
  program_distinctives: '',
  degree_programs: '',
  admission_date: '',
  NCLEX_pass_rate: '',
  contact_information: '',
  cost: '',
  curriculum_plans: '',
  admission_requirements: '',
  extra_curricular_activities: ''
}

export const MainInformationForm: React.FC = () => {
  const dispatch = useAppDispatch()
  const selectedUniversity = useSelector((state: RootState) => state.universities.selectedUniversity)
  const isLoading = useSelector((state: RootState) => state.universities.isLoadingDetails)
  const isLoadingUpdate = useSelector((state: RootState) => state.universities.isLoadingCreateUpdateUniversity)

  useEffect(() => {
    if (selectedUniversity) {
      Object.keys(selectedUniversity).forEach(key => {
        if (key === 'latitude' || key === 'longitude') {
          return
        }

        const value = selectedUniversity[key as keyof typeof selectedUniversity] as string | number

        if (key === 'admission_date_summer' && value === 1) {
          setValue('admission_date', 'summer')
        } else if (key === 'admission_date_spring' && value === 1) {
          setValue('admission_date', 'spring')
        } else if (key === 'admission_date_fall' && value === 1) {
          setValue('admission_date', 'fall')
        } else if (value) {
          setValue(key as keyof MainInformationFormPayload, (value as string) ?? '')
        }
      })
    }
  }, [selectedUniversity])

  const {
    handleSubmit,
    formState: { errors },
    control,
    setValue
  } = useForm<MainInformationFormPayload>({
    defaultValues: selectedUniversity ?? defaultValues,
    resolver: zodResolver(mainInformationEditFormValidationSchema)
  })

  const onSubmit = (data: MainInformationFormPayload) => {
    dispatch(updateUniversity(data))
  }

  return (
    <div>
      <div className='flex flex-col py-10 lg:py-10 px-6 lg:px-16 rounded-3xl bg-white ring-1 ring-inset ring-black ring-opacity-20 lg:ring-0'>
        {isLoading ? (
          <>
            <div className='h-9 w-[40%] bg-gray-200 animate-pulse rounded-full' />
            <div className='flex flex-col lg:grid lg:grid-cols-12 mt-5 gap-5'>
              <div className='col-span-12 grid grid-cols-12 gap-5'>
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-20 bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-[300px] bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-[300px] bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-[300px] bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-[300px] bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-span-12 w-full h-[300px] bg-gray-200 animate-pulse rounded-3xl' />
                <div className='col-start-8 col-end-13 w-full h-12 bg-gray-200 rounded-3xl animate-pulse' />
              </div>
            </div>
          </>
        ) : (
          <>
            <span className='font-josefin font-semibold text-3xl'>Institution Info</span>
            <div className='flex flex-col lg:grid lg:grid-cols-12 mt-5 gap-5 relative'>
              <FormBackdrop isLoading={isLoadingUpdate} />

              <div className='col-span-12'>
                <RHFFormBuilder
                  formControls={mainInformationFormDefinition}
                  control={control}
                  errors={errors}
                  handleSubmit={handleSubmit(onSubmit)}
                  submitButton={
                    <div className='col-start-8 col-end-13'>
                      <button
                        type='submit'
                        className='rounded-md w-full bg-primary-rose px-0 py-3 text-sm font-josefin text-white shadow-sm disabled:bg-primary-rose-disabled hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                      >
                        Update
                      </button>
                    </div>
                  }
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
