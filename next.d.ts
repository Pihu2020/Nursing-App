import type { ReactElement, ReactNode } from 'react'
import type { NextComponentType, NextPageContext } from 'next/dist/shared/lib/utils'
import { PLATFORM_ROLE } from './src/utils/types'

declare module 'next' {
  export declare type NextPage<P = {}, IP = P> = NextComponentType<NextPageContext, IP, P> & {
    authGuard?: boolean
    guestGuard?: boolean
    authRoleGuard?: boolean
    roleRequired?: PLATFORM_ROLE[]
  }
}
