import { getBaseUrlConfig } from '@/configs/baseUrlConfig'
import { AxiosService } from '../utils/axios'
import { store } from '..'
import { logout } from '../auth/middleware/logout'
import { redirectTo401 } from '../auth/utils/redirectTo401'
import { IGetProfileApiResponse } from './types/api/IGetProfileApiResponse'
import { IProfile } from './types/IProfile'
import { IGetAssociatedUsersApiResponse } from '../associated-users/types/api/IGetAssociatedUsersApiResponse'
import { IGetProfileUniversitiesInquireApiResponse } from './types/api/IGetProfileUniversitiesApiResponse'

class ProfileService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig(''),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async getProfile() {
    const data = await this.httpRequest.get<IGetProfileApiResponse>('/user/api/user/mine')

    return data
  }

  async getAssociatedUniversity() {
    const data = await this.httpRequest.get<IGetAssociatedUsersApiResponse>('/user/api/users/universities/mine')

    return data
  }

  async getProfileUniversities() {
    const data = await this.httpRequest.get<IGetProfileUniversitiesInquireApiResponse>(
      '/inquire_university/api/inquires/university/mine'
    )

    return data
  }

  async updateProfile(arg: IProfile) {
    const data = await this.httpRequest.put('/user/api/user/data', arg)

    return data
  }
}

export const profileService = new ProfileService()
