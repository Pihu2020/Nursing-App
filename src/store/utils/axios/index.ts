import axios, { AxiosInstance } from 'axios'
import { IServiceConfig } from '../types'
import { buildUrl } from '../buildUrl'
import { authSession } from './AuthSession'
import {
  UnsupportedMediaTypeError,
  MisdirectedRequestError,
  UnprocessableEntitiyError,
  LockedError,
  GenericHttpError
} from './errors/client'
import { UnauthorizedError, InternalServerError, ServiceUnavailableError } from './errors/server'

class AxiosService {
  // TODO: remove static httpRequest in productino (created for MOCK API testing purpose)
  static httpRequest: AxiosInstance
  public httpRequest: AxiosInstance

  /**
   * Base service class
   * @param {*} config Path to be added to the the api base url
   * @param {*} storage Storage strategy
   */
  constructor(config: IServiceConfig) {
    const axiosInstance = axios.create({
      baseURL: buildUrl(config.urlSettings)
    })

    this.httpRequest = axiosInstance
    AxiosService.httpRequest = this.httpRequest

    addAuthToken(this.httpRequest)
    errorInterceptor(this.httpRequest, {
      onDeauthentify: config.onDeauthentify,
      onUnauthorized: config.onUnauthorized
    })
  }
}

/**
 * Interceptor to add the authorization token
 * @param {*} httpRequest
 * @param {*} access_token
 */
function addAuthToken(httpRequest: AxiosInstance) {
  httpRequest.interceptors.request.use(async config => {
    const access_token = authSession.getAccessToken()

    if (access_token) {
      config.headers.Authorization = `Bearer ${access_token}`
    }

    return config
  })
}

interface IErrorInterceptorOptions {
  onDeauthentify?: () => void
  onUnauthorized?: () => void
}

/**
 * Response Interceptor to handle errors
 * @param {*} httpRequest
 */
function errorInterceptor(httpRequest: AxiosInstance, { onDeauthentify, onUnauthorized }: IErrorInterceptorOptions) {
  httpRequest.interceptors.response.use(
    response => response,
    async (error: any) => {
      const responseURL = error?.response?.request?.responseURL
      const name = error?.name

      if (name === 'TokenExpiredError' || name === 'JsonWebTokenError') {
        // Handle 401
        UnauthorizedError(error.message, responseURL, onDeauthentify, onUnauthorized)

        return Promise.reject(error)
      }

      switch (error.response.status) {
        case 401:
          UnauthorizedError(error.message, responseURL, onDeauthentify, onUnauthorized)
          break

        case 415:
          UnsupportedMediaTypeError(error.message, responseURL)
          break

        case 421:
          MisdirectedRequestError(error.message, responseURL)
          break

        case 422:
          UnprocessableEntitiyError(error.message, responseURL)
          break

        case 423:
          LockedError(error.message, responseURL)
          break

        case 500:
          InternalServerError(error.message, responseURL)
          break

        case 503:
          ServiceUnavailableError(error.message, responseURL)
          break

        default:
          GenericHttpError(error.response.status, error.message, responseURL)
          break
      }

      return Promise.reject(error)
    }
  )
}

export { AxiosService }
