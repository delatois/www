/* eslint-disable react/jsx-filename-extension */
// import React from 'react'
import Document, { Html, Head, Main, NextScript } from 'next/document'
// import { ServerStyleSheets } from '@material-ui/core/styles'

// メイン ページとソーシャル ネットワークのサムネイルからのすべての情報がここに表示されます
export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta name="description" content="The Native Liquidity Ensemble of Somnia." />
          <meta itemProp="name" content="Okaswap" />
          <meta itemProp="description" content="The Native Liquidity Ensemble of Somnia." />
          <meta itemProp="image" content="https://raw.githubusercontent.com/okaswap/tokenlist/refs/heads/main/assets/oka.png" />
          <meta name="og:title" content="Okaswap" />
          <meta name="og:description" content="The Native Liquidity Ensemble of Somnia." />
          <meta name="og:image" content="https://raw.githubusercontent.com/okaswap/tokenlist/refs/heads/main/assets/oka.png" />
          <meta name="og:url" content="https://okaswap.vercel.app" />
          <meta property="og:type" content="dApp" />
          <meta name="twitter:title" content="Okaswap" />
          <meta name="twitter:description" content="The Native Liquidity Ensemble of Somnia." />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@okaswap" />
          <meta name="twitter:creator" content="@okaswap" />
          <meta name="twitter:image" content="https://raw.githubusercontent.com/okaswap/tokenlist/refs/heads/main/assets/oka.png" />
          <link rel="icon" href="/favicon.png" />
        </Head>
        <body className="bg-black text-white font-normal">
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
