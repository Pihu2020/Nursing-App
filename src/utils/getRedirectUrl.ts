import { PLATFORM_ROLE } from './types'

export const getRedirectUrl = (role: string) => {
  if (role === PLATFORM_ROLE.public_user) {
    return '/search-universities'
  }
  if (role === PLATFORM_ROLE.admin) {
    return '/admin-panel'
  }
  if (role === PLATFORM_ROLE.recruiter) {
    return '/inquiries'
  }
  if (role === PLATFORM_ROLE.webadmin) {
    return '/admin-panel'
  }
  return '/'
}
