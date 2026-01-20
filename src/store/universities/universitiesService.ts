import { getBaseUrlConfig } from '@/configs/baseUrlConfig'
import { AxiosService } from '../utils/axios'
import { store } from '..'
import { logout } from '../auth/middleware/logout'
import { redirectTo401 } from '../auth/utils/redirectTo401'
import { IGetUniversitiesApiResponse } from './types/api/IGetUniversitiesApiResponse'
import { IGetUniversityApiResponse } from './types/api/IGetUniversityApiResponse'
import { FilterFormPayload } from '@/components/search-universities/FilterForm/filterFormValidation'
import { CreateUniversityFormPayload } from '@/components/platform-universities/CreateUserDialog/validation/createUniversityFormValidationSchema'
import { IPostFilteredUniversitiesApiResponse } from './types/api/IPostFilteredUniversitiesApiResponse'
import { IGetMapApiResponse } from './types/api/IGetMapApiResponse'

class UniversitiesService extends AxiosService {
  constructor() {
    super({
      urlSettings: getBaseUrlConfig(''),
      onDeauthentify: () => {
        store.dispatch(logout())
      },
      onUnauthorized: redirectTo401
    })
  }

  async getUniversities(arg?: Partial<FilterFormPayload>) {
    const data = await this.httpRequest.get<IGetUniversitiesApiResponse>('/university/api/universities', {
      data: {
        ...arg
      }
    })
    return data.data
  }

  async getMap() {
    const data = await this.httpRequest.get<IGetMapApiResponse>('/university/api/universities/map')

    return data.data
  }

  async getFiltredUniversities(arg?: {
    name?: string
    term?: string
    location?: string
    admission_date?: string
    page: number
  }) {
    const offset = arg!.page * 25
    const data = await this.httpRequest.post<IPostFilteredUniversitiesApiResponse>(
      `/university/api/universities/search?offset=${offset}`,
      {
        name: arg?.name ?? null,
        term: arg?.term ?? null,
        location: arg?.location ?? null,
        admission_date: arg?.admission_date ?? null
      }
    )

    return data.data
  }

  async getUniversity(universityId: string) {
    const data = await this.httpRequest.get<IGetUniversityApiResponse>(`/university/api/universities/${universityId}`)

    return data.data
  }

  async createUniversity(
    arg: Omit<CreateUniversityFormPayload, 'admission_date'> & {
      admission_date_summer: number
      admission_date_spring: number
      admission_date_fall: number
    }
  ) {
    const response = await this.httpRequest.post('/university/api/universities', arg)

    return response
  }

  async updateUniversity(arg: Omit<CreateUniversityFormPayload, 'admission_date'> & { id: string }) {
    const response = await this.httpRequest.put('/university/api/universities', arg)

    return response
  }

  async deleteUniversity(arg: { university_id: string }) {
    const response = await this.httpRequest.delete(`/university/api/universities/${arg.university_id}`)

    return response.data
  }

  // async getDegrees() {
  //   const data = await this.httpRequest.get<string[]>('/course/api/courses/degree')

  //   return data.data
  // }
}

export const universitiesService = new UniversitiesService()
