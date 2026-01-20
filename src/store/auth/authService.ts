import { LoginFormPayload } from '@/components/login/loginFormValidation'
import { ILoginApiResponse } from './types/api/ILoginApiResponse'
import { SignUpFormPayload } from '@/components/sign-up/signUpFormValidation'
import { getBaseUrlConfig } from '@/configs/baseUrlConfig'
import { AxiosService } from '../utils/axios'
import { store } from '..'
import { logout } from './middleware/logout'
import { redirectTo401 } from './utils/redirectTo401'
import { ResetPasswordFormPayload } from '@/components/reset-password/resetPasswordFormValidation'
import { CreateUserFormPayload } from '@/components/platform-users/CreateUserDialog/validation/createUserFormValidationSchema'

class AuthService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig('/auth/api'),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async login(arg: LoginFormPayload) {
    const response = await this.httpRequest.post<ILoginApiResponse>('/login', {
      email: arg.email,
      password: arg.password
    })

    return response
  }

  async resetPassword(arg: ResetPasswordFormPayload) {
    const response = await this.httpRequest.post('/reset_password', {
      email: arg.email
    })

    return response
  }

  async signUp(arg: SignUpFormPayload) {
    const response = await this.httpRequest.post('/register', {
      ...arg,
      role: ''
    })

    return response
  }
}

export const authService = new AuthService()
