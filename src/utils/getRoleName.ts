const rolesMap = {
  public_user: 'User',
  admin: 'Institution Admin',
  recruiter: 'Recruiter',
  webadmin: 'Web Admin'
}

export const getRoleName = (role?: string) => rolesMap[role as keyof typeof rolesMap] ?? null
