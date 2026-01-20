import { RHFFormBuilder } from '@/components/shared/RHFFormBuilder/RHFFormBuilder'
import { useForm } from 'react-hook-form'
import { FilterFormPayload, filterFormValidationSchema } from './filterFormValidation'
import { zodResolver } from '@hookform/resolvers/zod'
import { getFilterFormDefinition } from './filterFormDefinition'
import { useEffect, useRef } from 'react'
import useFilters from '@/utils/useFilters'
import { useRouter } from 'next/router'
import { RootState, useAppDispatch } from '@/store'
import { useSelector } from 'react-redux'
//import { fetchDegrees } from '@/store/universities/middleware/fetchDegreesAndTerms'

let defaultValues: FilterFormPayload = {
  name: '',
  location: null,
  admission_date: null,
  term: null
}

export const FilterForm = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const isLoadingFilterForm = useSelector((state: RootState) => state.universities.isLoadingFilterForm)
  const dataFetched = useSelector(
    (state: RootState) => !state.universities.isLoadingFilterForm && state.universities.degrees
  )

  const {
    control,
    formState: { errors },
    watch,
    reset,
    setValue
  } = useForm<FilterFormPayload>({
    defaultValues,
    resolver: zodResolver(filterFormValidationSchema)
  })

  const allFilterValues = watch()
  const previousFilterValue = useRef(allFilterValues)

  const { setFilterValues } = useFilters()

  useEffect(() => {
    if (JSON.stringify(previousFilterValue.current) !== JSON.stringify(allFilterValues)) {
      previousFilterValue.current = allFilterValues

      const timeoutID = setTimeout(() => {
        setFilterValues(allFilterValues)
      }, 350)

      return () => clearTimeout(timeoutID)
    }
  }, [allFilterValues, setFilterValues])

  // useEffect(() => {
  //   dispatch(fetchDegrees())
  // }, [dispatch])

  useEffect(() => {
    if (router.isReady && router.query && dataFetched) {
      Object.entries(router.query).forEach(([key, value]) => {
        if (key in defaultValues) {
          const fieldDefinition = getFilterFormDefinition().find(item => item.name == key)
          if (fieldDefinition && (fieldDefinition.type == 'select' || fieldDefinition.type == 'chipselect')) {
            setValue(
              key as keyof typeof defaultValues,
              fieldDefinition.options?.find(item => item.value == (value as string))!
            )
          } else {
            setValue(key as keyof typeof defaultValues, value as string)
          }
        }
      })
    }
  }, [
    router.isReady,
    router.query?.name,
    router.query?.term,
    router.query?.location,
    router.query?.admission_date,
    dataFetched
  ])

  const clearFilter = () => {
    reset()
    setFilterValues(defaultValues)
  }

  return (
    <div className='py-10 lg:py-10 px-8 sm:px-16 lg:px-6 rounded-3xl bg-white ring-1 ring-inset ring-black ring-opacity-20 lg:ring-0'>
      <div className='flex justify-between'>
        <span className='font-josefin text-2xl font-semibold'>Add filters</span>
        <button className='font-josefin text-primary-rose text-sm' onClick={clearFilter}>
          Clear filters
        </button>
      </div>
      <hr className='my-6' />
      {isLoadingFilterForm ? (
        <div className='flex flex-col gap-3'>
          <div>
            <div className='h-4 w-28 bg-gray-200 animate-pulse rounded-3xl mt-1' />
            <div className='grid grid-cols-12 gap-2 mt-1'>
              <div className='w-full col-span-5 h-8 bg-gray-200 animate-pulse rounded-3xl mt-2' />
              <div className='w-full col-span-5 h-8 bg-gray-200 animate-pulse rounded-3xl mt-2' />
              <div className='w-full col-span-4 h-8 bg-gray-200 animate-pulse rounded-3xl' />
            </div>
          </div>
          <div>
            <div className='h-4 w-20 bg-gray-200 animate-pulse rounded-3xl mt-1' />
            <div className='grid grid-cols-12 gap-2 mt-1'>
              <div className='w-full col-span-4 h-8 bg-gray-200 animate-pulse rounded-3xl mt-2' />
              <div className='w-full col-span-4 h-8 bg-gray-200 animate-pulse rounded-3xl mt-2' />
              <div className='w-full col-span-4 h-8 bg-gray-200 animate-pulse rounded-3xl mt-2' />
              <div className='w-full col-span-4 h-8 bg-gray-200 animate-pulse rounded-3xl' />
              <div className='w-full col-span-4 h-8 bg-gray-200 animate-pulse rounded-3xl' />
              <div className='w-full col-span-4 h-8 bg-gray-200 animate-pulse rounded-3xl' />
            </div>
          </div>
          <div>
            <div className='h-4 w-24 bg-gray-200 animate-pulse rounded-3xl mt-1' />
            <div className='grid grid-cols-12 gap-2 mt-1'>
              <div className='w-full col-span-5 h-8 bg-gray-200 animate-pulse rounded-3xl mt-2' />
              <div className='w-full col-span-5 h-8 bg-gray-200 animate-pulse rounded-3xl mt-2' />
              <div className='w-full col-span-5 h-8 bg-gray-200 animate-pulse rounded-3xl' />
            </div>
          </div>
        </div>
      ) : (
        <RHFFormBuilder
          control={control}
          errors={errors}
          formControls={getFilterFormDefinition()}
          handleSubmit={() => {}}
          submitButton={<></>}
        />
      )}
    </div>
  )
}
