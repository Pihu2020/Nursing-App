import { useForm } from 'react-hook-form'
import { SignUpFormPayload, signUpFormValidationSchema } from './signUpFormValidation'
import { zodResolver } from '@hookform/resolvers/zod'
import { RHFFormBuilder } from '../shared/RHFFormBuilder/RHFFormBuilder'
import { signUpFormDefinition } from './signUpFormDefinition'
import Link from 'next/link'
import { useCallback, useEffect } from 'react'
import { useAppDispatch } from '@/store'
import { signUp } from '@/store/auth/middleware/signUp'
import { useRouter } from 'next/router'
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"
const defaultValues = {
  first_name: '',
  last_name: '',
  email: '',
  phone_number: '',
  password: '',
  confirm_password: '',
  token:'1'
}
let token="";
export const SingUpForm = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  var { executeRecaptcha } = useGoogleReCaptcha()

  const handleReCaptchaVerify = useCallback(async () => {
    if (!executeRecaptcha) {
      console.log('Execute recaptcha not yet available');
      return;
    }
     token = await executeRecaptcha();
  }, [executeRecaptcha]);

  if(token==""){
    handleReCaptchaVerify();
  }

  useEffect(() => {
    handleReCaptchaVerify();
  }, [handleReCaptchaVerify]);

  
  const {
    handleSubmit,
    formState: { errors },
    control,
    watch
  } = useForm<SignUpFormPayload>({
    defaultValues,
    resolver: zodResolver(signUpFormValidationSchema)
  })

  const onSubmit = useCallback(
    async (data: SignUpFormPayload) => {
      let _token = token
      if (executeRecaptcha) {
        // receive a token
         _token = await executeRecaptcha();
      }
      const {
        first_name: firstName,
        last_name: lastName,
        email,
        phone_number: phoneNumber,
        password,
        confirm_password: confirmPassword,
        program_start_date
      } = data
      await dispatch(
        signUp({
          first_name: firstName,
          last_name: lastName,
          email,
          phone_number: phoneNumber,
          password,
          confirm_password: confirmPassword,
          program_start_date,
          token: _token
        })
      )
      handleReCaptchaVerify(); 
    },
    [dispatch]
  )

  const termsOfUseAccepted = watch('termsOfUse')

  return (
    <div className='bg-white flex flex-col rounded-3xl items-center content-center py-0 mb-10 lg:mt-0 lg:mb-20'>
      <div className='w-full flex flex-col px-0 lg:px-14 pb-16 lg:pt-16'>
        <span className='font-josefin text-3xl font-semibold self-center mb-6 invisible lg:visible'>
          Create Account
        </span>
        <RHFFormBuilder
          handleSubmit={handleSubmit(onSubmit)}
          submitButton={
            <div className='col-span-6 col-start-4 col-end-10 mt-3'>
              <button
                disabled={!termsOfUseAccepted}
                type='submit'
                className='rounded-md w-full bg-primary-rose px-14 py-4 text-sm font-josefin text-white shadow-sm disabled:bg-primary-rose-disabled hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                Create
              </button>
            </div>
          }
          formControls={signUpFormDefinition}
          control={control}
          errors={errors}
        />
        <span className='font-josefin self-center font-normal text-stone text-base mt-16 lg:mt-10'>
          Already have an account?{' '}
          <Link className='font-bold' href={'/login'}>
            Login
          </Link>
        </span>
      </div>
    </div>
  )
}
