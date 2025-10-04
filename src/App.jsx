import './App.css';
import React from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import '@solana/wallet-adapter-react-ui/styles.css';
import { Airdrop } from './Airdrop';
import { SendTokens } from './SendTokens';
import { SignMessage } from './SignMessage';

function App() {
    const endpoint = import.meta.env.VITE_SOLANA_RPC_ENDPOINT || "https://api.devnet.solana.com"
    console.log("Endpoint loaded:", endpoint);
  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
             <div>Solana Wallet Adapter</div>
          {/* 🔹 Top bar with wallet buttons on opposite sides */}
          <div className="top-bar">
            <WalletMultiButton />
            <WalletDisconnectButton />
          </div>

          {/* 🔹 Horizontal feature layout */}
          <div className="wallet-container">
            <div className="wallet-section"><Airdrop /></div>
            <div className="wallet-section"><SendTokens /></div>
            <div className="wallet-section"><SignMessage /></div>
          </div>

        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;
