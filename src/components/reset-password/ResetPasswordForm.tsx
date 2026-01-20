import { useForm } from 'react-hook-form'
import { ResetPasswordFormPayload, resetPasswordFormValidationSchema } from './resetPasswordFormValidation'
import { zodResolver } from '@hookform/resolvers/zod'
import { RHFFormBuilder } from '../shared/RHFFormBuilder/RHFFormBuilder'
import { resetPasswordFormDefinition } from './resetPasswordFormDefinition'
import { useAppDispatch } from '@/store'
import { resetPassword } from '@/store/auth/middleware/resetPassword'
import { useRouter } from 'next/router'

const defaultValues = {
  email: ''
}

export const ResetPasswordForm = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()

  const {
    setError,
    handleSubmit,
    formState: { errors },
    control
  } = useForm<ResetPasswordFormPayload>({
    defaultValues,
    resolver: zodResolver(resetPasswordFormValidationSchema)
  })

  const onSubmit = async (data: ResetPasswordFormPayload) => {
    const { email } = data
    const result = await dispatch(resetPassword({ email }))
    if (result.type === 'auth/resetPasswordStatus/rejected') {
      setError('email', {
        type: 'manual',
        message: 'Wrong email'
      })

      return
    }

    router.replace('/login')
  }

  return (
    <div className='bg-white flex flex-col rounded-3xl items-center content-center py-0 mb-10 lg:mt-0 lg:mb-20'>
      <div className='w-full flex flex-col px-2 lg:px-32 pb-16 pt-16'>
        <span className='self-center text-center font-bold font-josefin text-2xl xs:text-3xl mb-0 lg:mb-6'>
          Reset password?
        </span>
        <RHFFormBuilder
          handleSubmit={handleSubmit(onSubmit)}
          submitButton={
            <div className='col-span-8 col-start-3 col-end-11 mt-3'>
              <button
                type='submit'
                className='rounded-md w-full bg-primary-rose px-14 py-4 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                Submit
              </button>
            </div>
          }
          formControls={resetPasswordFormDefinition}
          control={control}
          errors={errors}
        />
      </div>
    </div>
  )
}
