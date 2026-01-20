/** @type {import('next').NextConfig} */
const nextConfig = {
  output: process.env.OUTPUT === 'export' ? 'export' : 'standalone',
  reactStrictMode: false,
  publicRuntimeConfig: {
    apiMode: process.env.API_MODE,
    apiUrlProtocol: process.env.API_URL_PROTOCOL,
    apiUrlDomain: process.env.API_URL_DOMAIN,
    apiUrlPath: process.env.API_URL_PATH,
    googleApiKey: process.env.API_GOOGLE_KEY,
    RECAPTCHA_SITE_KEY:process.env.RECAPTCHA_SITE_KEY,
    GOOGLE_ANALYTICS_MEASUREMENT_ID :process.env.GOOGLE_ANALYTICS_MEASUREMENT_ID 
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      },
      {
        protocol: 'http',
        hostname: '**'
      }
    ]
  },
  webpack(config) {
    // Grab the existing rule that handles SVG imports
    const fileLoaderRule = config.module.rules.find(rule => rule.test?.test?.('.svg'))

    config.module.rules.push(
      // Reapply the existing rule, but only for svg imports ending in ?url
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/ // *.svg?url
      },
      // Convert all other *.svg imports to React components
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] }, // exclude if *.svg?url
        use: [{ loader: '@svgr/webpack', options: { icon: true } }]
      }
    )

    // Modify the file loader rule to ignore *.svg, since we have it handled now.
    fileLoaderRule.exclude = /\.svg$/i

    return config
  }
}

export default nextConfig
