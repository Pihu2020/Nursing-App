export class AuthUser {
  public id: string = ''
  public email?: string
  public expireAt: Date | null = null
  public accessToken = ''

  /**
   * Check if the current user has a valid authentication
   * @returns {Boolean} True wether authenticated, False otherwise
   */
  isAuthenticated(): boolean {
    if (!this.expireAt) {
      return false
    }

    const currentdate = new Date()

    return this.expireAt > currentdate
  }
}
