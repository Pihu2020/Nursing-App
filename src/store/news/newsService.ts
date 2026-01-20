import { getBaseUrlConfig } from '@/configs/baseUrlConfig'
import { AxiosService } from '../utils/axios'
import { store } from '..'
import { logout } from '../auth/middleware/logout'
import { redirectTo401 } from '../auth/utils/redirectTo401'
import { IGetNewsApiResponse } from './types/api/IGetNewsApiResponse'
import { IIGetDashboardContentApiResponse } from './types/api/IGetDashboardContentApiResponse'

class NewsService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig(''),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async getNews() {
    const data = await this.httpRequest.get<IGetNewsApiResponse>('/news/get-news')

    return data
  }

  async addNews(arg: { text: string }) {
    const data = await this.httpRequest.post('/news/create-news', arg)

    return data
  }

  async deleteNews(arg: string) {
    const data = await this.httpRequest.delete(`/news/delete-news/${arg}`)

    return data
  }

  // createDashboardContent
  async createDashboardContent(arg: { text_value: string; name: string }) {
    const data = await this.httpRequest.post(`/text/api/text`, arg)

    return data
  }

  async updateDashboardContent(arg: { text_value: string; name: string; id: string }) {
    const data = await this.httpRequest.put(`/text/api/text`, arg)

    return data
  }

  async fetchDashboardContent(arg: { name: string }) {
    const data = await this.httpRequest.get<IIGetDashboardContentApiResponse>(`/text/api/text/${arg.name}`)

    return data
  }
}

export const newsService = new NewsService()
