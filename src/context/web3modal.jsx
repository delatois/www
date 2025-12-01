import { createWeb3Modal, defaultConfig } from '@web3modal/ethers/react'

// 1. Get projectId at https://cloud.walletconnect.com
const projectId = process.env.NEXT_PUBLIC_WC_PROJECT_ID

// 2. Set chains
const somnia = {
  chainId: parseInt(process.env.NEXT_PUBLIC_CHAINID, 16),
  name: process.env.NEXT_PUBLIC_CHAIN_NAME,
  currency: 'STT',
  explorerUrl: process.env.NEXT_PUBLIC_ETHERSCAN_URL,
  rpcUrl: process.env.NEXT_PUBLIC_CHAIN_RPC,
}

// 3. Create a metadata object
const metadata = {
  name: 'Okaswap',
  description: "The Heartbeat of Somnia's Liquidity",
  url: 'https://okaswap.com', // origin must match your domain & subdomain
  icons: ['https://raw.githubusercontent.com/okaswap/tokenlist/refs/heads/main/assets/oka.png'],
}
// 4. Create Ethers config
const ethersConfig = defaultConfig({
  /*Required*/
  metadata,

  /*Optional*/
  enableEIP6963: true, // true by default
  enableInjected: true, // true by default
  enableCoinbase: true, // true by default
  rpcUrl: process.env.NEXT_PUBLIC_CHAIN_RPC, // used for the Coinbase SDK
  defaultChainId: parseInt(process.env.NEXT_PUBLIC_CHAINID, 16), // used for the Coinbase SDK
})

// 5. Create a Web3Modal instance
createWeb3Modal({
  ethersConfig,
  chains: [somnia],
  projectId,
  enableAnalytics: true, // Optional - defaults to your Cloud configuration
  enableOnramp: true, // Optional - false as default
  allowUnsupportedChain: false,
  allWallets: 'ONLY_MOBILE',
  themeVariables: {
    '--w3m-color-mix': '#000000',
    '--w3m-color-mix-strength': 10,
    '--w3m-accent': '#FF5D00',
    '--w3m-font-family': 'NTSomic',
    '--w3m-border-radius-master': '2px',
    '--w3m-logo-image-url': 'https://raw.githubusercontent.com/okaswap/tokenlist/refs/heads/main/assets/somi.png',
  },
  featuredWalletIds: [
    '5d9f1395b3a8e848684848dc4147cbd05c8d54bb737eac78fe103901fe6b01a1', // OKX
    '38f5d18bd8522c244bdd70cb4a68e0e718865155811c043f052fb9f1c51de662', // Bitget
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96', // metamask
    'e7c4d26541a7fd84dbdfa9922d3ad21e936e13a7a0e44385d44f006139e44d3b', // walletconnect
  ],
  chainImages: {
    5031: 'https://raw.githubusercontent.com/okaswap/tokenlist/refs/heads/main/assets/somi.png',
    50312: 'https://raw.githubusercontent.com/okaswap/tokenlist/refs/heads/main/assets/somi.png',
  },
})

export function Web3Modal({ children }) {
  return children
}
