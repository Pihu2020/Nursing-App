import { getBaseUrlConfig } from 'src/configs/baseUrlConfig'
import { redirectTo401 } from '../auth/utils/redirectTo401'
import { IGetInquiriesApiResponse } from './types/api/IGetInquiriesApiResponse'
import { AxiosService } from '../utils/axios'
import { store } from '..'
import { logout } from '../auth/middleware/logout'

class InquiriesService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig(''),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async getInquiries(params: { university_id: string; days: number }) {
    const data = await this.httpRequest.get<IGetInquiriesApiResponse>(
      `inquire_university/api/inquires_university/university/${params.university_id}`,
      { params: { days: params.days } }
    )

    return data
  }

  async applyInquire(arg: string) {
    const response = await this.httpRequest.post(`/inquire_university/api/inquires/university/${arg}`)

    return response.data
  }
}

export const inquiriesService = new InquiriesService()
