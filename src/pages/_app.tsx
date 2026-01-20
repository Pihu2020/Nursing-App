import Layout from '@/layout/Layout'
import '@/styles/globals.css'
import '@/styles/georgia.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import type { Page } from '../../page'
import { Provider } from 'react-redux'
import { AgGridProvider } from '@/providers/ag-grid'
import { NotificationBar } from '@/components/shared/Notification'

// ** Fake-DB Import
import { store } from '@/store'
import { NextPage } from 'next'
import AuthGuard from '@/components/shared/AuthGuard'
import GuestGuard from '@/components/shared/GuestGuard'
import { FallBackSpinner } from '@/components/shared/Spinner/Spinner'
import { PLATFORM_ROLE } from '@/utils/types'
import { initAuth } from '@/store/auth/middleware/initAuth'
import { useEffect } from 'react'
import AuthRoleGuard from '@/components/shared/AuthRoleGuard'
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3'
import getConfig from 'next/config'
import { useRouter } from 'next/router';
import * as gtag from '../utils/gtag';

const { publicRuntimeConfig } = getConfig()
type Props = AppProps & {
  Component: Page & NextPage
}

type GuardProps = {
  authGuard?: boolean
  guestGuard?: boolean
  authRoleGuard?: boolean
  roleRequired?: PLATFORM_ROLE[]
  children: JSX.Element
}

const Guard = ({ children, authGuard, authRoleGuard, guestGuard, roleRequired }: GuardProps) => {
  if (authGuard) {
    return (
      <AuthGuard roleRequired={roleRequired} fallback={<FallBackSpinner />}>
        {children}
      </AuthGuard>
    )
  }

  if (authRoleGuard) {
    return (
      <AuthRoleGuard roleRequired={roleRequired} fallback={<FallBackSpinner />}>
        {children}
      </AuthRoleGuard>
    )
  }

  if (guestGuard) {
    return <GuestGuard fallback={<FallBackSpinner />}>{children}</GuestGuard>
  }

  return <>{children}</>
}

export default function App({ Component, pageProps }: Props) {
  const getLayout = Component.getLayout ?? (page => <Layout>{page}</Layout>)
  const authGuard = Component.authGuard
  const guestGuard = Component.guestGuard
  const roleRequired = Component.roleRequired
  const authRoleGuard = Component.authRoleGuard
  const router = useRouter();
  useEffect(() => {
    store.dispatch(initAuth())
  }, []);

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      gtag.pageview(url);
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    router.events.on('hashChangeComplete', handleRouteChange);

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
      router.events.off('hashChangeComplete', handleRouteChange);
    };
  }, [router.events]);
  
  return (
    <GoogleReCaptchaProvider reCaptchaKey={publicRuntimeConfig.RECAPTCHA_SITE_KEY || ''} scriptProps={{
      async: false, // optional, default to false,
      defer: true, // optional, default to false
      appendTo: "body", // optional, default to "head", can be "head" or "body",
      nonce: undefined,
    }}>   
    <Provider store={store}>
      <Head>
        <title>{`Iowa Health Education Portal`}</title>
      </Head>

      <NotificationBar />
      <Guard authGuard={authGuard} authRoleGuard={authRoleGuard} guestGuard={guestGuard} roleRequired={roleRequired}>
        <AgGridProvider>{getLayout(<Component {...pageProps} />)}</AgGridProvider>
      </Guard>
    </Provider>
    </GoogleReCaptchaProvider>
  )
}
