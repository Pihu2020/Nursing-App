import { useForm } from 'react-hook-form'
import { LoginFormPayload, loginFormValidationSchema } from './loginFormValidation'
import { zodResolver } from '@hookform/resolvers/zod'
import { RHFFormBuilder } from '../shared/RHFFormBuilder/RHFFormBuilder'
import { loginFormDefinition } from './loginFormDefinition'
import Link from 'next/link'
import { RootState, useAppDispatch } from '@/store'
import { login } from '@/store/auth/middleware/login'
import { useRouter } from 'next/router'
import { useSelector } from 'react-redux'
import { getRedirectUrl } from '@/utils/getRedirectUrl'
import { BaseSyntheticEvent, SyntheticEvent, useEffect } from 'react'

const defaultValues = {
  email: '',
  password: ''
}

export const LoginForm = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const role = useSelector((state: RootState) => state.profile.data.profile?.role)

  const {
    setError,
    handleSubmit,
    formState: { errors },
    control
  } = useForm<LoginFormPayload>({
    defaultValues,
    resolver: zodResolver(loginFormValidationSchema)
  })

  const onSubmit = async (data: LoginFormPayload) => {
    const { email: username, password } = data
    const result = await dispatch(login({ email: username, password }))
    if (result.type === 'auth/loginStatus/rejected') {
      setError('password', {
        type: 'manual',
        message: 'Wrong username or password'
      })

      return
    }
  }

  return (
    <div className='bg-white flex flex-col rounded-3xl items-center content-center py-0 mb-10 lg:mt-0 lg:mb-20'>
      <div className='w-full flex flex-col px-2 lg:px-32 pb-16 lg:pt-16'>
        <span className='font-josefin text-3xl font-semibold self-center mb-6 invisible lg:visible'>Login</span>
        <RHFFormBuilder
          handleSubmit={handleSubmit(onSubmit)}
          submitButton={
            <div className='col-span-8 col-start-3 col-end-11 mt-3'>
              <button
                type='submit'
                className='rounded-md w-full bg-primary-rose px-14 py-4 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                Login
              </button>
            </div>
          }
          formControls={loginFormDefinition}
          control={control}
          errors={errors}
        />
        <span className='font-josefin self-center font-normal text-stone text-base mt-16 lg:mt-10'>
          Don&apos;t have an account?{' '}
          <Link className='font-bold' href={'/sign-up'}>
            Signup
          </Link>
        </span>
        <span className='font-josefin self-center font-normal text-stone text-base mt-5'>
          Forgot Your Password?{' '}
          <Link className='font-bold' href={'/reset-password'}>
            Reset It Here
          </Link>
        </span>
      </div>
    </div>
  )
}
