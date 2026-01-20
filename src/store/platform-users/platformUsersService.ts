import { getBaseUrlConfig } from 'src/configs/baseUrlConfig'
import { IGetRowsParams } from 'ag-grid-community'
import { redirectTo401 } from '../auth/utils/redirectTo401'
import { IGetPlatformUsersApiResponse } from './types/api/IGetPlatformUsersApiResponse'
import { AxiosService } from '../utils/axios'
import { store } from '..'
import { logout } from '../auth/middleware/logout'
import { CreateUserFormPayload } from '@/components/platform-users/CreateUserDialog/validation/createUserFormValidationSchema'
import { UpdateUserFormPayload } from '@/components/platform-users/CreateUserDialog/validation/updateUserFormValidationSchema'

class PlatformUsersService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig(''),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async getPlatformUsers(params: { role: string; offset: string }) {
    const data = await this.httpRequest.get<IGetPlatformUsersApiResponse>(`/user/api/users/${params.role}?offset=${params.offset}`)
    return data
  }

  async createUser(arg: CreateUserFormPayload) {
    const response = await this.httpRequest.post('/auth/api/create', arg)

    return response
  }

  async deleteUser(arg: { user_email: string }) {
    const response = await this.httpRequest.delete(`/user/api/user/${arg.user_email}`)
    return response.data
  }

  async updateUser(arg: UpdateUserFormPayload) {
    const response = await this.httpRequest.put('/user/api/user/data', arg)
    return response
  }
}

export const platformUsersService = new PlatformUsersService()
