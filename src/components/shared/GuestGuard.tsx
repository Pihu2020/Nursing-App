import { RootState, useAppDispatch } from '@/store'
import { initAuth } from '@/store/auth/middleware/initAuth'
import { getRedirectUrl } from '@/utils/getRedirectUrl'
import { PLATFORM_ROLE } from '@/utils/types'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/router'
import { ReactNode, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

type AuthGuardProps = {
  children: ReactNode
  fallback: ReactNode
}

const AuthGuard = ({ children, fallback }: AuthGuardProps) => {
  const router = useRouter()
  const isLoading = useSelector((state: RootState) => state.auth.isInitiallyLoading)
  const isAuthentificated = useSelector((state: RootState) => state.auth.isAuthentified)
  const role = useSelector((state: RootState) => state.profile.data.profile?.role)
  const searchParams = useSearchParams()
  const returnUrl=searchParams.get('returnUrl')
  
  useEffect(
    () => {
      if (!router.isReady || isLoading) {
        return
      }
      if (isAuthentificated) {
        if(role === PLATFORM_ROLE.public_user && returnUrl!=null && returnUrl!='' && returnUrl.indexOf('/universities/') > -1)
          {
            router.push({
              pathname: returnUrl,
              query: { submitted: 'true'}
            })
          } else {
            router.push({
              pathname: getRedirectUrl(role || '')
            })
          }
        
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.route, isAuthentificated, isLoading]
  )

  if (isLoading || isAuthentificated) {
    return fallback
  }

  return <>{children}</>
}

export default AuthGuard
