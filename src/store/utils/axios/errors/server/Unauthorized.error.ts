import jwt from 'jsonwebtoken'
import { authSession } from '../../AuthSession'

export function UnauthorizedError(
  message: string,
  url: string,
  onDeauthentify?: () => void,
  onUnauthorized?: () => void
) {
  console.log(`Server error 401 (Unauthorized): ${message} at ${url}`)

  const accessToken = authSession.getAccessToken()

  if (!accessToken) {
    return
  }

  const decodedToken = jwt.decode(accessToken, { complete: true })
  const payload = decodedToken?.payload as jwt.JwtPayload

  const expireAt = new Date((payload?.exp || 0) * 1000)
  const expired = expireAt < new Date()

  if (!expired && onUnauthorized) {
    onUnauthorized()
  }

  if (expired) {
    if (onDeauthentify) {
      onDeauthentify()
    }

    authSession.destroy()
  }
}
