import getConfig from 'next/config';
import { Html, Head, Main, NextScript } from 'next/document'

const { publicRuntimeConfig } = getConfig()
const GA_MEASUREMENT_ID = publicRuntimeConfig.GOOGLE_ANALYTICS_MEASUREMENT_ID;

export default function Document() {
  return (
    <Html lang='en' className='h-full bg-bg '>
      <Head>
        <meta name='msapplication-TileColor' content='#603cba' />
        <meta name='theme-color' content='#ffffff' />
        <meta name='description' content={'Welcome to Iowa Hospital Association'} />
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='' />
        <link href="https://fonts.googleapis.com/css2?family=Tinos:wght@700&display=swap" rel="stylesheet"/>
        {/* <link
          href='https://fonts.googleapis.com/css2?family=Josefin+Sans:ital,wght@0,100..700;1,100..700&display=swap'
          rel='stylesheet'
        /> */}
       {/* <link href="https://fonts.cdnfonts.com/css/georgia?styles=27676" rel="stylesheet"/> */}
        <meta charSet='UTF-8'></meta>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=6, user-scalable=1'
        />

        {/* Favicon config */}
        <link rel='apple-touch-icon' sizes='180x180' href='/icons/apple-touch-icon.png' />
        <link rel='icon' type='image/png' sizes='32x32' href='/icons/favicon-32x32.png' />
        <link rel='icon' type='image/png' sizes='16x16' href='/icons/favicon-16x16.png' />
        {/* Decomment following line if you want to enable PWA support */}
        {/* <link rel='manifest' href='/icons/site.webmanifest' /> */}
        <link rel='mask-icon' href='/icons/safari-pinned-tab.svg' color='#005596' />
        <link rel='shortcut icon' href='/icons/favicon.ico' />
        <meta name='msapplication-TileColor' content='#ffffff' />
        <meta name='msapplication-config' content='/icons/browserconfig.xml' />
        <meta name='theme-color' content='#ffffff' />

        {/* SEO Configuration */}
        <meta
          name='description'
          content='The Iowa Hospital Association is a leading healthcare advocate and educational provider in hospital certification, leadership and more.'
        />
        <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />

        {/* Twitter SEO Configuration */}
        {/* <meta property='og:locale' content='en_US' />
        <meta property='og:type' content='website' />

        <meta
          property='og:description'
          content='The Iowa Hospital Association is a leading healthcare advocate and educational provider in hospital certification, leadership and more.'
        />
        <meta property='og:url' content='https://www.ihaonline.org/' />
        <meta property='og:site_name' content='Iowa Health Ed Portal' />
        <meta property='article:publisher' content='https://www.facebook.com/iowahospital' />
        <meta property='article:modified_time' content={new Date().toISOString()} />
        <meta property='og:image' content='/assets/logocolored_big.webp' />
        <meta property='og:image:width' content='1200' />
        <meta property='og:image:height' content='537' />
        <meta property='og:image:type' content='image/png' />
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@iowahospital' /> */}

         {/* Google Analytics Script */}
         <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `,
          }}
        />
      </Head>
      <body className='h-full'>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
