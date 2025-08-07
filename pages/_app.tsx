import '../styles/globals.css'
import type { AppProps } from 'next/app'
import React from 'react'
import Head from 'next/head'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <React.StrictMode>
      <Head>
        <title>Retro 90s Birthday Card</title>
        <meta name="description" content="Retro Windows 95 style birthday card" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#000080" />
        
        {/* Preload font untuk performance */}
        <link 
          rel="preload"
          href="https://unpkg.com/98.css@0.1.17/dist/ms_sans_serif.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link 
          rel="preload"
          href="https://unpkg.com/98.css@0.1.17/dist/ms_sans_serif_bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link 
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=VT323&family=Press+Start+2P&display=swap"
          as="style"
          crossOrigin="anonymous"
        />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </React.StrictMode>
  )
} 