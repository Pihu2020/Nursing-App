import { useForm } from 'react-hook-form'
import { MyProfileFormPayload, myProfileFormValidationSchema } from './myProfileFormValidation'
import { zodResolver } from '@hookform/resolvers/zod'
import { myProfileFormDefinition } from './myProfileFormDefinition'
import { useCallback } from 'react'
import { RootState, useAppDispatch } from '@/store'
import { RHFFormBuilder } from '@/components/shared/RHFFormBuilder/RHFFormBuilder'
import { RequiredNonNullable } from '@/utils/validationUtils'
import { useSelector } from 'react-redux'
import { toggleEdit } from '@/store/profile/profileSlice'
import { updateProfile } from '@/store/profile/middleware/updateProfile'
import { FormBackdrop } from '@/components/shared/RHFFormBuilder/FormBackdrop'
import { userProfileFormDefinition } from './userProfileFormDefinition'

export const MyProfileForm = () => {
  const dispatch = useAppDispatch()
  const profile = useSelector((state: RootState) => state.profile.data.profile)
  const isUpdating = useSelector((state: RootState) => state.profile.isUpdating)

  const defaultValues = {
    first_name: profile?.first_name,
    last_name: profile?.last_name,
    program_start_date: profile?.program_start_date,
    email: profile?.email,
    phone_number: profile?.phone_number
  }

  const {
    handleSubmit,
    formState: { errors, isDirty },
    control
  } = useForm<MyProfileFormPayload>({
    defaultValues: defaultValues as MyProfileFormPayload,
    resolver: zodResolver(myProfileFormValidationSchema)
  })

  const onSubmit = useCallback(
    async (data: MyProfileFormPayload) => {
      const payload = data as RequiredNonNullable<MyProfileFormPayload>

      dispatch(updateProfile(payload))
    },
    [dispatch]
  )

  const handleCancel = useCallback(() => {
    dispatch(toggleEdit())
  }, [dispatch])

  return (
    <div className='relative'>
      <RHFFormBuilder
        isLoading={true}
        containerClassName='relative grid gap-y-1.5 xs:gap-y-[45px] px-4 xs:px-0 gap-x-5 grid-cols-1 xs:grid-cols-2 ml-auto mr-auto 2xl:mr-36 w-full xl:w-8/12 xs:-mt-0.5 mb-8 xs:mb-10 xl:mb-11'
        handleSubmit={handleSubmit(onSubmit)}
        formControls={profile?.role=="public_user" ? userProfileFormDefinition: myProfileFormDefinition}
        control={control}
        errors={errors}
        submitButton={
          <div className='col-span-2 flex flex-col xs:flex-row justify-center gap-3 xs:justify-start xs:gap-0 mt-5 xs:mt-0'>
            <button
              disabled={!isDirty}
              type={'submit'}
              className={
                'whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled px-3 xs:px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              }
            >
              Save changes
            </button>
            <button
              type='button'
              onClick={handleCancel}
              className='xs:ml-8 px-3 xs:px-14 py-2 rounded-md ring-1 ring-inset ring-gray-300 text-sm bg-white font-josefin text-gray-900 disabled:text-gray-400 shadow-sm hover:bg-gray-50 disabled:hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
            >
              Cancel
            </button>
          </div>
        }
      />
      <FormBackdrop isLoading={isUpdating} />
    </div>
  )
}
