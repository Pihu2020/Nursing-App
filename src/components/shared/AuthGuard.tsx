import { RootState, useAppDispatch } from '@/store'
import { initAuth } from '@/store/auth/middleware/initAuth'
import { PLATFORM_ROLE } from '@/utils/types'
import { useRouter } from 'next/router'
import { ReactNode, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

type AuthGuardProps = {
  children: ReactNode
  fallback: ReactNode
  roleRequired?: PLATFORM_ROLE[]
}

const AuthGuard = ({ children, fallback, roleRequired }: AuthGuardProps) => {
  const router = useRouter()

  const role = useSelector((state: RootState) => state.profile.data.profile?.role)
  const isLoading = useSelector((state: RootState) => state.auth.isInitiallyLoading)
  const isAuthentificated = useSelector((state: RootState) => state.auth.isAuthentified)

  const hasCorrespondingRole = roleRequired?.includes(role as PLATFORM_ROLE) ?? true

  useEffect(
    () => {
      if (!router.isReady || isLoading) {
        return
      }

      if (!isAuthentificated) {
        const originalReturnUrl = router.query.returnUrl || router.asPath
        router.push({
          pathname: '/login',
          query: { returnUrl: originalReturnUrl }
        })
      } else if (!hasCorrespondingRole) {
        router.push({
          pathname: '/'
        })
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.route, isAuthentificated, isLoading]
  )

  if (isLoading || !isAuthentificated || !hasCorrespondingRole) {
    return fallback
  }

  return <>{children}</>
}

export default AuthGuard
