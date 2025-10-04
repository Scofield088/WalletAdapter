import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL } from "@solana/web3.js"
import { useState } from "react"
export function Airdrop(){
    const wallet=useWallet()
    const [balance,setbalance]=useState("");
    const {connection}=useConnection()
    async function sendAirdropToUser(){
            let amount=document.getElementById("amount").value
        await connection.requestAirdrop(wallet.publicKey,amount*LAMPORTS_PER_SOL)
        alert("airdroped sol")
    }
    async function getbalance() {
        setbalance(await connection.getBalance(wallet.publicKey)/LAMPORTS_PER_SOL)
    }
    return <div>
        <input id="amount" type="text" placeholder="Amount"></input>
        <button onClick={sendAirdropToUser}>Send Airdrop</button>
        <button onClick={getbalance}>Get Balance</button>
        <p>SOL Balance:{balance}</p>
    </div>
}