import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="preconnect" href="https://unpkg.com" />
        <link rel="preconnect" href="https://fonts.cdnfonts.com" />
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=VT323&family=Press+Start+2P&display=swap"
          crossOrigin="anonymous"
        />
        <link 
          href="https://unpkg.com/98.css@0.1.17/dist/98.css" 
          rel="stylesheet"
          crossOrigin="anonymous"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
} 