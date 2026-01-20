import { IUniversity } from '../IUniversity'

export type IPostFilteredUniversitiesApiResponse = {
  universities: IUniversity[]
  count: number
}
