import { getBaseUrlConfig } from 'src/configs/baseUrlConfig'
import { redirectTo401 } from '../auth/utils/redirectTo401'
import { IGetAssociatedUsersApiResponse } from './types/api/IGetAssociatedUsersApiResponse'
import { store } from '..'
import { AxiosService } from '../utils/axios'
import { logout } from '../auth/middleware/logout'
import { IGetAllUsersApiResponse } from './types/api/IGetAllUsersApiResponse'

class AssociatedUsersService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig('/user/api'),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async getAssociatedUsers(params: { university_id: string }) {
    const data = await this.httpRequest.get<IGetAssociatedUsersApiResponse>(
      `/users/universities/admins/${params.university_id}`
    )

    return data
  }

  async getAllUsers() {
    const data = await this.httpRequest.get<IGetAllUsersApiResponse>(`/users/system/platform`)

    return data
  }
}

export const associatedUsersService = new AssociatedUsersService()
