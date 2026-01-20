import { getBaseUrlConfig } from 'src/configs/baseUrlConfig'
import { redirectTo401 } from '../auth/utils/redirectTo401'
import { IGetInstitutionAdminsApiResponse } from './types/api/IGetInstitutionAdminsApiResponse'
import { ICreateInstitutionAdminApiRequest } from './types/api/ICreateInstitutionAdminApiRequest'
import { store } from '..'
import { AxiosService } from '../utils/axios'
import { logout } from '../auth/middleware/logout'
import { IFetchParams } from '../utils/types'

class InstitutionAdminsService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig('/user/api'),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async getInstitutionAdmins(params: IFetchParams) {
    const data = await this.httpRequest.get<IGetInstitutionAdminsApiResponse>(`/users/universities/admins`, { params })

    return data
  }

  async createInstitutionAdmin(arg: ICreateInstitutionAdminApiRequest) {
    const payload = arg

    const data = await this.httpRequest.post(`/user/university_admin_associate`, payload)
    // const data = await this.httpRequest.post(`/user/university_admin_associate`, null, { params: payload })

    return data
  }
}

export const institutionadminsService = new InstitutionAdminsService()
