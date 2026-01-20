import getConfig from 'next/config'

const { publicRuntimeConfig } = getConfig()

export const getBaseUrlConfig = (path: string) => ({
  apiUrlProtocol: publicRuntimeConfig.apiUrlProtocol,
  apiUrlDomain: publicRuntimeConfig.apiUrlDomain,
  path: `${publicRuntimeConfig.apiUrlPath}/${path}`
})
