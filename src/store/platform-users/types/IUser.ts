import { PLATFORM_ROLE } from '@/utils/types'

export interface IUser {
  id: string
  first_name: string
  last_name: string
  role: PLATFORM_ROLE
  email: string
  phone_number: string
  program_start_date: string | null
}
