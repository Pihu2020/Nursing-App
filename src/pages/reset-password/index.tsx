import { ResetPasswordForm } from '@/components/reset-password/ResetPasswordForm'

const ResetPasswordPage = () => {
  return (
    <div className='flex flex-col px-4 lg:px-40 lg:mt-32'>
      <span className='self-center text-center font-bold font-josefin text-2xl mt-16 mb-0 lg:mb-16'>
      Iowa Health Education Portal
      </span>
      <ResetPasswordForm />
    </div>
  )
}

ResetPasswordPage.guestGuard = true

export default ResetPasswordPage
