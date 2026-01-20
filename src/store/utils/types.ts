export interface IPaginationMode {
  pageSize: number
  page: number
}

export interface IFetchParams {
  offset: number
}

export type PaginatedMeta = {
  paginated: boolean
  pagination: {
    total_count: number
    count: number
  }
}

export type GenericResponse<T, M> = {
  data: T
  meta: M
  errors: any[] | null
}

export interface IServiceUrlSettings {
  apiUrlProtocol: string
  apiUrlDomain: string
  apiUrlSubPath?: string
  path?: string
}

export interface IServiceConfig {
  urlSettings: IServiceUrlSettings
  isMock?: boolean
  onDeauthentify?: () => void
  onUnauthorized?: () => void
}
