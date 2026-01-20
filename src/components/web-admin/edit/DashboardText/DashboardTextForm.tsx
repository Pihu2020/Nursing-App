import { RootState, useAppDispatch } from '@/store'
import { updateDashboardContent } from '@/store/news/middleware/updateDashboardContent'
import { createDashboardContent } from '@/store/news/middleware/createDashboardContent'
import { useSelector } from 'react-redux'
import classNames from 'classnames'
import { FormBackdrop } from '@/components/shared/RHFFormBuilder/FormBackdrop'
import { dashboardTextFormDefinition } from './dashboardTextFormDefinition'
import {
  DashboardTextFormPayload,
  dashboardTextFormValidationSchema
} from './validation/dashboardTextFormValidationSchema'
import { RHFFormBuilder } from '@/components/shared/RHFFormBuilder/RHFFormBuilder'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'

interface IDashboardTextForm {
  position: 'public_main' | 'public_footer'
}

export const DashboardTextForm: React.FC<IDashboardTextForm> = ({ position }) => {
  const dispatch = useAppDispatch()
  const initialDashboardContent = useSelector((state: RootState) =>
    state.news.dashboardText.find(el => el.name === position)
  )
  const isLoading = useSelector((state: RootState) => state.news.dashboardLoading)
  const isLoadingUpdate = useSelector((state: RootState) => state.news.isLoadingUpdateDashboardText)

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<DashboardTextFormPayload>({
    defaultValues: {
      description: initialDashboardContent?.text_value ?? ''
    },

    resolver: zodResolver(dashboardTextFormValidationSchema)
  })

  console.log(errors)

  useEffect(() => {
    setValue('description', initialDashboardContent?.text_value ?? '')
  }, [initialDashboardContent?.text_value, setValue])

  const handleConfirm = (values: DashboardTextFormPayload) => {
    const description = values.description

    if (initialDashboardContent) {
      dispatch(
        updateDashboardContent({
          name: position,
          id: initialDashboardContent.id,
          text_value: description
        })
      )
    } else {
      dispatch(
        createDashboardContent({
          name: position,
          text_value: description
        })
      )
    }
  }

  return (
    <div className={classNames({ 'mt-5': position === 'public_footer' })} key={position}>
      <div className='flex flex-col w-full py-10 lg:py-5 px-4 lg:px-10 rounded-3xl bg-light-background-gray lg:bg-white overflow-hidden relative'>
        <FormBackdrop isLoading={isLoadingUpdate} />
        {isLoading ? (
          <div className='flex flex-col w-full'>
            <div className='w-full h-[200px] bg-gray-200 animate-pulse rounded-3xl' />
            <div className='self-end rounded-md w-[40%] lg:w-[25%] h-9 bg-gray-200 animate-pulse py-2 mt-5' />
          </div>
        ) : (
          <div>
            <p
              className={
                'text-[9px] xs:text-base text-text-secondary font-josefin mb-1 xs:mb-8 absolute font-josefin !text-stone !text-2xl font-semibold mt-6'
              }
            >
              {position === 'public_main' ? 'Main' : 'Bottom'} Text
            </p>
            <div className='mt-14'>
              <RHFFormBuilder
                handleSubmit={handleSubmit(handleConfirm)}
                formControls={dashboardTextFormDefinition}
                control={control}
                errors={errors}
                isLoading={isLoading}
                submitButton={
                  <div className='col-span-12 flex justify-center lg:justify-end'>
                    <button
                      type='submit'
                      className='rounded-md w-[40%] lg:w-[25%] bg-primary-rose py-2 mt-5 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                    >
                      Update
                    </button>
                  </div>
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
