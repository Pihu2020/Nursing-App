import { isNullOrEmptyString } from '@/utils/strings'
import { IServiceUrlSettings } from './types'

export function buildUrl({ apiUrlProtocol, path, apiUrlDomain, apiUrlSubPath }: IServiceUrlSettings) {
  apiUrlProtocol = apiUrlProtocol.toLowerCase() === 'https' ? 'https' : 'http'
  path = isNullOrEmptyString(path) ? '' : `/${path}`.replace(/^\/+/, '/');
  apiUrlSubPath = isNullOrEmptyString(apiUrlSubPath) ? '' : `/${apiUrlSubPath}`.replace(/^\/+/, '/');
  path = path.replace(/\/+$/, '');
  apiUrlSubPath = apiUrlSubPath.replace(/\/+$/, '');
  const url = `${apiUrlProtocol}://${apiUrlDomain}${path}${apiUrlSubPath}`
  return url
}
