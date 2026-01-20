import { authSession } from '@/store/utils/axios/AuthSession'
import { createAsyncThunk } from '@reduxjs/toolkit'
import Router from 'next/router'

export const logout = createAsyncThunk('auth/logoutStatus', _arg => {
  if (authSession.getAccessToken()) {
    setTimeout(() => {
      authSession.destroy()
    }, 0)
  }

  if (!Router.pathname.includes('login')) {
    Router.push('/login')
  }
})
