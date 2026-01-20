import jwt from 'jsonwebtoken'
import { IAuthData, IIdentityData } from './types'
import { LocalStorage } from '../storage'
import { AuthUser } from './AuthUser'

export const authDataKey = 'pandoro-user'

/**
 * Authentication storage.
 */
class AuthSession {
  #localStorage = new LocalStorage()

  #getAuthData(): IAuthData | null {
    let authData = this.#localStorage.getItem(authDataKey, true) as IAuthData

    if (!authData) {
      return null
    }

    return authData
  }

  /**
   * Check if there are auth data.
   */
  hasAuthData() {
    const authData = this.#getAuthData()

    return Boolean(authData)
  }

  /**
   * Get the access token.
   */
  getAccessToken() {
    const authData = this.#getAuthData()
    if (!authData) {
      return null
    }

    return authData['access_token']
  }

  /**
   * Set the access token.
   * @param {String} accessToken Access token.
   */
  setAccessToken(accessToken: string) {
    this.destroy()

    const authData: IAuthData = {
      access_token: accessToken
    }

    this.#localStorage.setItem(authDataKey, authData)
  }

  /**
   * Get che current AuthUser.
   */
  getAuthUser(): AuthUser | null {
    let authUser = null
    let isAuthenticated = true
    const authData = this.#getAuthData()

    const access_token = authData ? authData['access_token'] : null

    if (!access_token || access_token == undefined) {
      this.destroy()
      return null
    }

    const decodedToken = jwt.decode(access_token, { complete: true })

    if (!decodedToken) {
      this.destroy()
      return null
    }

    const payload = decodedToken.payload as jwt.JwtPayload

    authUser = new AuthUser()
    authUser.id = payload.sub!
    authUser.email = authData!.email
    authUser.expireAt = new Date((payload.exp || 0) * 1000)
    authUser.accessToken = access_token
    isAuthenticated = authUser.isAuthenticated()

    if (!isAuthenticated) {
      this.destroy()
      return null
    }

    return authUser
  }

  /**
   * Upsert the AuthUser.
   * @param {*} identityData
   */
  upsertAuthUser(identityData?: IIdentityData) {
    const authData = this.#getAuthData()

    if (authData) {
      authData.email = identityData?.email

      this.#localStorage.setItem(authDataKey, authData)
    }

    return this.getAuthUser()
  }

  /**
   * Is authenticated.
   */
  isAuthenticated() {
    const authUser = this.getAuthUser()
    if (authUser) {
      return authUser.isAuthenticated()
    }

    return false
  }

  /**
   * Destroy the current auth sesssion
   */
  destroy() {
    if (this.hasAuthData()) {
      this.#localStorage.removeItem(authDataKey)
    }
  }
}

export const authSession = new AuthSession()
