import { PLATFORM_ROLE } from '@/utils/types'

export interface IProfile {
  first_name: string
  last_name: string
  program_start_date: string | null
  role: PLATFORM_ROLE
  email: string
  update_timestamp: string
  create_timestamp: string
  phone_number: string
}
