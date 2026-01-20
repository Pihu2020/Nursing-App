export interface IPaginationMode {
  pageSize: number
  page: number
}

export type SelectOption = { label: string; value: string }

export type SelectOptions = SelectOption[]
export interface ILabelValue<T = any> {
  label: string
  value: T
}

export enum PLATFORM_ROLE {
  public_user = 'public_user',
  admin = 'admin',
  recruiter = 'recruiter',
  webadmin = 'webadmin'
}
