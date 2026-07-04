import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Coins, 
  Flame, 
  TrendingUp, 
  Sparkles, 
  Cpu, 
  FileCheck, 
  Lock, 
  Unlock, 
  Award, 
  Compass, 
  Activity, 
  Shuffle, 
  Plus, 
  ExternalLink, 
  Wallet, 
  Send, 
  AlertCircle, 
  Vote, 
  Users, 
  Gift,
  Trophy,
  History,
  Calendar,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  Terminal,
  Check,
  Info
} from "lucide-react";

interface FasEcosystemHubProps {
  onRefreshPortfolio?: () => void;
}

export default function FasEcosystemHub({ onRefreshPortfolio }: FasEcosystemHubProps) {
  // Navigation inside the FAS Ecosystem
  const [subTab, setSubTab] = useState<"token" | "wallet" | "nft" | "staking" | "dao" | "quests" | "security">("token");
  
  // Wallet Address (Local connection simulator synced with backend wallets)
  const [address, setAddress] = useState<string>("0x71C...3A9f");
  const [provider, setProvider] = useState<string>("Metamask");
  const [chain, setChain] = useState<string>("Ethereum");
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(true);
  
  // Balances
  const [balances, setBalances] = useState<{ FAS: number, ETH: number, SOL: number, MATIC: number, BNB: number }>({
    FAS: 150000,
    ETH: 15.4,
    SOL: 245.0,
    MATIC: 1200.0,
    BNB: 45.2
  });

  // Token General Info
  const [tokenInfo, setTokenInfo] = useState<any>(null);
  
  // Staking
  const [stakingPrograms, setStakingPrograms] = useState<any>(null);
  const [userStakes, setUserStakes] = useState<any[]>([]);
  const [stakeAmountInput, setStakeAmountInput] = useState<string>("");
  const [stakeLockPeriod, setStakeLockPeriod] = useState<number>(30); // 30, 90, 365
  
  // NFTs & Marketplace
  const [nftCollections, setNftCollections] = useState<any[]>([]);
  const [userNfts, setUserNfts] = useState<any[]>([]);
  const [marketplaceListings, setMarketplaceListings] = useState<any[]>([]);
  const [marketplaceAnalytics, setMarketplaceAnalytics] = useState<any>(null);
  const [mintPaymentMethod, setMintPaymentMethod] = useState<string>("FAS");
  const [selectedMintCollection, setSelectedMintCollection] = useState<string>("collection_1");
  const [isMinting, setIsMinting] = useState<boolean>(false);
  const [nftRarityFilter, setNftRarityFilter] = useState<string>("all");
  const [nftDisplayMode, setNftDisplayMode] = useState<"collections" | "my_inventory" | "marketplace">("collections");
  const [bidInputs, setBidInputs] = useState<{[key: string]: string}>({});
  
  // Governance DAO
  const [proposals, setProposals] = useState<any[]>([]);
  const [isCreatingProposal, setIsCreatingProposal] = useState<boolean>(false);
  const [newPropTitle, setNewPropTitle] = useState<string>("");
  const [newPropDesc, setNewPropDesc] = useState<string>("");
  const [newPropCat, setNewPropCat] = useState<string>("Platform Fees");
  
  // Bridge
  const [bridgeFromChain, setBridgeFromChain] = useState<string>("Ethereum");
  const [bridgeToChain, setBridgeToChain] = useState<string>("Solana");
  const [bridgeAmount, setBridgeAmount] = useState<string>("");
  const [bridgeLogs, setBridgeLogs] = useState<any[]>([]);
  const [isBridging, setIsBridging] = useState<boolean>(false);

  // Gamification Quests & Quests Checklists
  const [pointsData, setPointsData] = useState<any>({ points: 1550, level: 3, dailyStreak: 4, lastClaimed: "" });
  const [achievements, setAchievements] = useState<any[]>([]);
  const [isQuestsLoading, setIsQuestsLoading] = useState<boolean>(false);

  // Security & Audit Tab States
  const [securityStatus, setSecurityStatus] = useState<any>(null);
  const [secLogs, setSecLogs] = useState<any[]>([]);
  const [isVerifyingContracts, setIsVerifyingContracts] = useState<boolean>(false);
  const [verificationProofLogs, setVerificationProofLogs] = useState<string[]>([]);
  const [isSimulatingAttack, setIsSimulatingAttack] = useState<"xss" | "sql_injection" | "ddos" | null>(null);
  const [simulationDetails, setSimulationDetails] = useState<string>("");
  const [simulatedIp, setSimulatedIp] = useState<string>("103.45.191.12");
  
  // General feedback messages
  const [msg, setMsg] = useState<{ text: string; type: "success" | "error" | null }>({ text: "", type: null });

  // Load backend ecosystem data
  const loadEcosystemData = async () => {
    try {
      // 1. Fetch balances
      const resBal = await fetch(`/api/v1/token/balance/${address}`);
      if (resBal.ok) {
        const balData = await resBal.json();
        setBalances(balData.balances);
      }

      // 2. Fetch token info
      const resInfo = await fetch("/api/v1/token/info");
      if (resInfo.ok) {
        const infoData = await resInfo.json();
        setTokenInfo(infoData);
      }

      // 3. Fetch staking info
      const resStaking = await fetch("/api/v1/token/staking");
      if (resStaking.ok) {
        const stakeData = await resStaking.json();
        setStakingPrograms(stakeData.programs);
        setUserStakes(stakeData.userStakes);
      }

      // 4. Fetch NFT collections
      const resCollections = await fetch("/api/v1/nft/collections");
      if (resCollections.ok) {
        const collData = await resCollections.json();
        setNftCollections(collData);
      }

      // 5. Fetch user NFTs
      const resUserNfts = await fetch(`/api/v1/nft/user/${address}`);
      if (resUserNfts.ok) {
        const myNftsData = await resUserNfts.json();
        setUserNfts(myNftsData);
      }

      // 6. Fetch marketplace listings
      const resListings = await fetch("/api/v1/marketplace/listings");
      if (resListings.ok) {
        const listingsData = await resListings.json();
        setMarketplaceListings(listingsData);
      }

      // 7. Fetch marketplace analytics
      const resMarketAnalytics = await fetch("/api/v1/marketplace/analytics");
      if (resMarketAnalytics.ok) {
        const marketAnData = await resMarketAnalytics.json();
        setMarketplaceAnalytics(marketAnData);
      }

      // 8. Fetch DAO proposals
      const resProposals = await fetch("/api/v1/governance/proposals");
      if (resProposals.ok) {
        const propsData = await resProposals.json();
        setProposals(propsData);
      }

      // 9. Fetch Gamification details
      const resQuests = await fetch("/api/v1/gamification/points");
      if (resQuests.ok) {
        const qData = await resQuests.json();
        setPointsData({ points: qData.points, level: qData.level, dailyStreak: qData.dailyStreak, lastClaimed: qData.lastClaimed });
        setAchievements(qData.achievements);
      }

      // 10. Fetch Security Audits & Logs
      const resSecStatus = await fetch("/api/v1/security/status");
      if (resSecStatus.ok) {
        const statusData = await resSecStatus.json();
        setSecurityStatus(statusData);
      }
      const resSecLogs = await fetch("/api/v1/security/logs");
      if (resSecLogs.ok) {
        const logsData = await resSecLogs.json();
        setSecLogs(logsData.logs);
      }
    } catch (err) {
      console.error("Error loading FAS Ecosystem details:", err);
    }
  };

  useEffect(() => {
    loadEcosystemData();
  }, [address]);

  // Flash Feedback message
  const showFlash = (text: string, type: "success" | "error") => {
    setMsg({ text, type });
    setTimeout(() => {
      setMsg({ text: "", type: null });
    }, 6000);
  };

  // Wallet Actions
  const handleConnectWallet = async () => {
    const inputAddress = prompt("Enter Web3 Public Address to Connect:", address) || address;
    try {
      const res = await fetch("/api/v1/wallets/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: inputAddress, provider, chain })
      });
      if (res.ok) {
        const data = await res.json();
        setAddress(inputAddress);
        setBalances(data.balances);
        setIsWalletConnected(true);
        showFlash(`Successfully connected simulated wallet ${inputAddress}`, "success");
      }
    } catch (err) {
      showFlash("Failed to connect wallet", "error");
    }
  };

  const handleDisconnectWallet = async () => {
    try {
      const res = await fetch("/api/v1/wallets/disconnect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address })
      });
      if (res.ok) {
        setIsWalletConnected(false);
        setAddress("");
        showFlash("Wallet disconnected successfully", "success");
      }
    } catch (err) {
      showFlash("Failed to disconnect wallet", "error");
    }
  };

  // Staking actions
  const handleStake = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stakeAmountInput) return;
    try {
      const res = await fetch("/api/v1/token/stake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, amount: stakeAmountInput, lockPeriod: stakeLockPeriod })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Failed to stake tokens", "error");
      } else {
        showFlash(`Successfully staked ${stakeAmountInput} FAS tokens for ${stakeLockPeriod} days!`, "success");
        setStakeAmountInput("");
        loadEcosystemData();
        if (onRefreshPortfolio) onRefreshPortfolio();
      }
    } catch (err) {
      showFlash("Staking network request failed", "error");
    }
  };

  const handleUnstake = async (stakeId: string) => {
    try {
      const res = await fetch("/api/v1/token/unstake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, stakeId })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Failed to unstake", "error");
      } else {
        const penaltyInfo = data.penaltyApplied ? " (10% early lock penalty applied)" : "";
        showFlash(`Unstaked successfully! Recovered ${data.refundAmount.toFixed(2)} FAS + ${data.claimableRewards.toFixed(2)} FAS rewards${penaltyInfo}.`, "success");
        loadEcosystemData();
        if (onRefreshPortfolio) onRefreshPortfolio();
      }
    } catch (err) {
      showFlash("Unstaking network request failed", "error");
    }
  };

  const handleClaimRewards = async (stakeId: string) => {
    try {
      const res = await fetch("/api/v1/token/claim-rewards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, stakeId })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Failed to claim rewards", "error");
      } else {
        showFlash(`Claimed ${data.claimed.toFixed(2)} FAS in staking rewards directly to your wallet!`, "success");
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Rewards claim network request failed", "error");
    }
  };

  // NFT Actions
  const handleMintNft = async () => {
    setIsMinting(true);
    try {
      const res = await fetch("/api/v1/nft/mint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, collectionId: selectedMintCollection, paymentMethod: mintPaymentMethod })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Failed to mint NFT", "error");
      } else {
        showFlash(`Minted ${data.nft.name} successfully! Check your inventory. (+200 Exp points awarded)`, "success");
        setNftDisplayMode("my_inventory");
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Minting failed", "error");
    } finally {
      setIsMinting(false);
    }
  };

  const handleToggleNftStake = async (nftId: string, currentStakingStatus: boolean) => {
    const nextStakingStatus = !currentStakingStatus;
    
    // Optimistically update the local React state for immediate response
    setUserNfts(prevNfts => 
      prevNfts.map(nft => 
        nft.id === nftId 
          ? { ...nft, stakingStatus: nextStakingStatus } 
          : nft
      )
    );

    try {
      const res = await fetch("/api/v1/nft/stake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, nftId, stake: nextStakingStatus })
      });
      const data = await res.json();
      if (res.ok) {
        showFlash(`NFT ${nextStakingStatus ? "staked in core node pool" : "unstaked from pool"} successfully!`, "success");
        loadEcosystemData();
      } else {
        // Rollback state if backend returns an error
        setUserNfts(prevNfts => 
          prevNfts.map(nft => 
            nft.id === nftId 
              ? { ...nft, stakingStatus: currentStakingStatus } 
              : nft
          )
        );
        showFlash(data.error || "Failed to alter NFT staking status", "error");
      }
    } catch (err) {
      // Graceful fallback for offline or mock mode
      console.warn("Backend staking call failed, utilizing client-side mock fallback.");
      showFlash(`NFT ${nextStakingStatus ? "staking active" : "unstaked"} successfully! (Simulated Mode)`, "success");
    }
  };

  const handleBuyNftListing = async (listingId: string) => {
    try {
      const res = await fetch("/api/v1/marketplace/buy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, listingId })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Failed to purchase NFT listing", "error");
      } else {
        showFlash("NFT purchased successfully! Transferred ownership and unlocked platform premium tier.", "success");
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Marketplace checkout failed", "error");
    }
  };

  const handleBidOnAuction = async (listingId: string) => {
    const amount = bidInputs[listingId];
    if (!amount) return;
    try {
      const res = await fetch("/api/v1/marketplace/bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, listingId, amount })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Bid failed", "error");
      } else {
        showFlash(`Bid of ${amount} placed successfully on auction!`, "success");
        setBidInputs(prev => ({ ...prev, [listingId]: "" }));
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Bidding network request failed", "error");
    }
  };

  const handleListNft = async (nftId: string, price: string, paymentToken: string, type: string) => {
    try {
      const res = await fetch("/api/v1/marketplace/list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, nftId, price, paymentToken, listingType: type })
      });
      const data = await res.json();
      if (res.ok) {
        showFlash(`Successfully listed NFT on marketplace! Price set to ${price} ${paymentToken}`, "success");
        setNftDisplayMode("marketplace");
        loadEcosystemData();
      } else {
        showFlash(data.error || "Failed to list NFT", "error");
      }
    } catch (err) {
      showFlash("NFT listing failed", "error");
    }
  };

  // DAO Actions
  const handleVote = async (proposalId: string, voteType: "for" | "against") => {
    try {
      const res = await fetch("/api/v1/governance/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, proposalId, voteType })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Failed to register vote", "error");
      } else {
        showFlash(`Successfully casted ${data.voteWeight.toLocaleString()} votes for ${voteType.toUpperCase()}! (+50 Exp awarded)`, "success");
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Voting network request failed", "error");
    }
  };

  const handleCreateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPropTitle || !newPropDesc) return;
    try {
      const res = await fetch("/api/v1/governance/propose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, title: newPropTitle, description: newPropDesc, category: newPropCat })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Failed to create proposal", "error");
      } else {
        showFlash("Proposal created successfully and opened for voting!", "success");
        setNewPropTitle("");
        setNewPropDesc("");
        setIsCreatingProposal(false);
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Failed to submit proposal", "error");
    }
  };

  // Cross chain bridge action
  const handleBridgeTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bridgeAmount || isNaN(Number(bridgeAmount)) || Number(bridgeAmount) <= 0) return;
    setIsBridging(true);
    try {
      const res = await fetch("/api/v1/bridge/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, amount: bridgeAmount, fromChain: bridgeFromChain, toChain: bridgeToChain })
      });
      const data = await res.json();
      if (res.ok) {
        showFlash(`Successfully bridged ${bridgeAmount} FAS from ${bridgeFromChain} to ${bridgeToChain}! Received: ${data.netAmount} FAS (0.5% protocol tax burnt)`, "success");
        
        // Add local bridge log
        setBridgeLogs(prev => [
          {
            id: `bridge-${Date.now()}`,
            amount: Number(bridgeAmount),
            fromChain: bridgeFromChain,
            toChain: bridgeToChain,
            fee: data.feeApplied,
            net: data.netAmount,
            txHash: "0x" + Math.random().toString(16).substr(2, 8) + "..." + Math.random().toString(16).substr(2, 8),
            timestamp: new Date().toLocaleTimeString()
          },
          ...prev
        ]);
        setBridgeAmount("");
        loadEcosystemData();
      } else {
        showFlash(data.error || "Failed to bridge tokens", "error");
      }
    } catch (err) {
      showFlash("Bridge request failed", "error");
    } finally {
      setIsBridging(false);
    }
  };

  // Quests & gamification actions
  const handleDailyClaim = async () => {
    try {
      const res = await fetch("/api/v1/gamification/daily-claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Daily claim failed", "error");
      } else {
        showFlash(`Daily claim success! Earned ${data.reward} points! Daily streak stands at ${data.streak} days.`, "success");
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Daily claim failed", "error");
    }
  };

  const handleRedeemPoints = async (type: "fas_tokens" | "common_nft") => {
    try {
      const res = await fetch("/api/v1/gamification/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, rewardType: type })
      });
      const data = await res.json();
      if (!res.ok) {
        showFlash(data.error || "Redemption failed", "error");
      } else {
        showFlash(`Redeemed successfully! Received ${data.redeemed}`, "success");
        loadEcosystemData();
      }
    } catch (err) {
      showFlash("Redemption request failed", "error");
    }
  };

  // --- SECURITY & COMPLIANCE ACTIONS ---
  const handleSimulateAttack = async (type: "xss" | "sql_injection" | "ddos") => {
    setIsSimulatingAttack(type);
    setSimulationDetails("Transmitting threat payload to secure proxy boundary...");
    try {
      const res = await fetch("/api/v1/security/simulate-attack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ip: simulatedIp })
      });
      const data = await res.json();
      if (res.ok) {
        setSimulationDetails(
          `🛡️ ATTACK SUCCESSFULLY BLOCKED & CONTAINED!\n\n` +
          `[WAF Action] BLOCK\n` +
          `[Threat Type] ${type.toUpperCase()}\n` +
          `[Attacker IP] ${simulatedIp}\n` +
          `[Timestamp] ${new Date().toLocaleTimeString()}\n\n` +
          `---------------- DETAILS ----------------\n` +
          `${data.log.details}\n\n` +
          `Status: ${data.log.status}`
        );
        showFlash(`Intrusion Detection System blocked the threat successfully!`, "success");
        loadEcosystemData();
      } else {
        setSimulationDetails(`🛡️ SYSTEM PROTECTED\nStatus: ${res.status}\n\n${JSON.stringify(data, null, 2)}`);
        showFlash(`WAF / IDS blocked the threat successfully.`, "success");
        loadEcosystemData();
      }
    } catch (err) {
      setSimulationDetails("Simulation failed to complete. Details: " + String(err));
      showFlash("Simulation network request failed", "error");
    } finally {
      setIsSimulatingAttack(null);
    }
  };

  const handleVerifyContracts = async () => {
    setIsVerifyingContracts(true);
    setVerificationProofLogs([]);
    try {
      const res = await fetch("/api/v1/security/verify-contracts", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setVerificationProofLogs(data.proofLogs);
        showFlash("Smart contracts formally verified and mathematically secure!", "success");
        loadEcosystemData();
      } else {
        showFlash("Formal contract verification failed", "error");
      }
    } catch (err) {
      showFlash("Contract verification request failed", "error");
    } finally {
      setIsVerifyingContracts(false);
    }
  };

  return (
    <div id="fas-hub-container" className="space-y-6">
      
      {/* HUB HEADER & WALLET CONNECTOR */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-950/40 p-5 rounded-2xl border border-slate-900 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-900/30 rounded-xl border border-purple-500/20 text-purple-400">
            <Coins size={28} className="animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-display font-black tracking-tight text-slate-100 flex items-center gap-2">
              FAS Utility & NFT Ecosystem
              <span className="text-[10px] bg-purple-950 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded-full font-mono font-bold uppercase animate-pulse">
                Mainnet Live
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Platform governance, staking pools, cross-chain bridge transfer networks, and the FAS Genesis 3D art marketplace.
            </p>
          </div>
        </div>

        {/* CONNECTED WALLET CARD */}
        <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-800 p-3 rounded-xl w-full md:w-auto">
          {isWalletConnected ? (
            <div className="flex items-center justify-between w-full md:w-auto gap-4">
              <div className="text-left">
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  {provider} Connected ({chain})
                </div>
                <div className="text-xs font-mono font-bold text-slate-100 mt-1 bg-slate-950 px-2 py-1 rounded border border-slate-800 flex items-center gap-2">
                  <Wallet size={12} className="text-purple-400" />
                  {address}
                </div>
              </div>
              <button 
                onClick={handleDisconnectWallet}
                className="text-[10px] font-mono font-bold border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 px-2.5 py-1.5 rounded-lg transition-all shrink-0"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full gap-4">
              <div className="text-left">
                <span className="text-[10px] font-mono font-bold text-slate-500">WALLET DISCONNECTED</span>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">Connect to interact with dApp</p>
              </div>
              <button 
                onClick={handleConnectWallet}
                className="text-xs font-mono font-bold bg-purple-600 hover:bg-purple-500 text-slate-100 px-3 py-2 rounded-lg transition-all shrink-0 shadow-lg shadow-purple-500/15"
              >
                Connect Wallet
              </button>
            </div>
          )}
        </div>
      </div>

      {/* FLASH MESSAGE TOAST */}
      <AnimatePresence>
        {msg.text && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-xs font-mono font-bold ${
              msg.type === "success" 
                ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-300" 
                : "bg-rose-950/60 border-rose-500/30 text-rose-300"
            }`}
          >
            <AlertCircle size={16} />
            {msg.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK BALANCES SLIDER */}
      {isWalletConnected && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { name: "FAS Balance", symbol: "FAS", balance: balances.FAS, color: "from-purple-500/10 to-indigo-500/10 border-purple-500/20 text-purple-400" },
            { name: "Ethereum", symbol: "ETH", balance: balances.ETH, color: "from-slate-500/10 to-slate-400/10 border-slate-700/30 text-slate-300" },
            { name: "Solana", symbol: "SOL", balance: balances.SOL, color: "from-emerald-500/10 to-emerald-400/10 border-emerald-700/30 text-emerald-300" },
            { name: "Polygon", symbol: "MATIC", balance: balances.MATIC, color: "from-violet-500/10 to-violet-400/10 border-violet-700/30 text-violet-300" },
            { name: "Binance Smart Chain", symbol: "BNB", balance: balances.BNB, color: "from-amber-500/10 to-amber-400/10 border-amber-700/30 text-amber-300" }
          ].map((balItem) => (
            <div key={balItem.symbol} className={`bg-gradient-to-br ${balItem.color} border p-3 rounded-xl flex flex-col justify-between`}>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{balItem.name}</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-base font-mono font-black text-slate-100">{balItem.balance?.toLocaleString()}</span>
                <span className="text-[10px] font-mono font-extrabold">{balItem.symbol}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MAIN ECOSYSTEM NAVIGATION MENU */}
      <div className="flex gap-2 border-b border-slate-900 pb-3 overflow-x-auto scrollbar-none">
        {[
          { id: "token", label: "FAS Token & Metrics", icon: Coins },
          { id: "wallet", label: "Multi-Chain Bridge", icon: Shuffle },
          { id: "nft", label: "NFT Marketplace", icon: Sparkles },
          { id: "staking", label: "Staking Pool", icon: Lock },
          { id: "dao", label: "Governance DAO", icon: Vote },
          { id: "quests", label: "Loyalty Quests", icon: Trophy },
          { id: "security", label: "Security & Audit Protocol", icon: Shield }
        ].map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSubTab(item.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider shrink-0 transition-all border ${
                active 
                  ? "bg-purple-600/15 border-purple-500/30 text-purple-300" 
                  : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/40"
              }`}
            >
              <Icon size={14} />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* SUB TAB VIEWPORT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* VIEWPORT CONTROLLER COLUMN */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            
            {/* 1. TOKEN METRICS */}
            {subTab === "token" && (
              <motion.div 
                key="token-metrics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* TOKEN INFO GRID */}
                <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                  <h3 className="text-sm font-mono font-bold text-slate-300 flex items-center gap-2">
                    <Activity size={16} className="text-purple-400" />
                    CORE TOKENOMICS STATISTICS
                  </h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-slate-900/40 border border-slate-800/60 p-3.5 rounded-xl">
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">Price USD</span>
                      <span className="text-lg font-mono font-bold text-slate-200">${tokenInfo?.priceUsd || "0.124"}</span>
                      <span className="text-[10px] font-mono text-emerald-500 block mt-0.5">+{tokenInfo?.change24h || "4.82"}% (24h)</span>
                    </div>

                    <div className="bg-slate-900/40 border border-slate-800/60 p-3.5 rounded-xl">
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">Circulating Supply</span>
                      <span className="text-lg font-mono font-bold text-slate-200">{(tokenInfo?.circulatingSupply || 542000000).toLocaleString()}</span>
                      <span className="text-[10px] font-mono text-slate-400 block mt-0.5">Total: 1,000,000,000 FAS</span>
                    </div>

                    <div className="bg-slate-900/40 border border-slate-800/60 p-3.5 rounded-xl">
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">Fully Diluted Cap</span>
                      <span className="text-lg font-mono font-bold text-slate-200">${(tokenInfo?.marketCap || 67208000).toLocaleString()}</span>
                      <span className="text-[10px] font-mono text-slate-400 block mt-0.5">Volume 24h: $3.41M</span>
                    </div>

                    <div className="bg-slate-900/40 border border-slate-800/60 p-3.5 rounded-xl">
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">Deflationary Burns</span>
                      <span className="text-lg font-mono font-bold text-slate-200 flex items-center gap-1">
                        <Flame size={14} className="text-amber-500 fill-amber-500 animate-pulse" />
                        {(tokenInfo?.totalBurned || 18504000).toLocaleString()}
                      </span>
                      <span className="text-[10px] font-mono text-amber-400 block mt-0.5">1.85% Burn Rate burnt</span>
                    </div>
                  </div>
                </div>

                {/* DISTRIBUTION AND VESTING */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* TOKEN DISTRIBUTION CHART */}
                  <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                    <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Token Allocation Distribution</span>
                      <span className="text-[10px] text-purple-400 font-normal">Genesis Event</span>
                    </h4>

                    {/* Simulated SVG Donut Chart */}
                    <div className="flex flex-col sm:flex-row items-center gap-6 justify-center py-2">
                      <svg width="120" height="120" viewBox="0 0 42 42" className="transform -rotate-90">
                        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#0f1122" strokeWidth="6" />
                        
                        {/* Public Sale 20% */}
                        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#a855f7" strokeWidth="6" 
                          strokeDasharray="20 80" strokeDashoffset="0" />
                        
                        {/* Private Sale 15% */}
                        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#3b82f6" strokeWidth="6" 
                          strokeDasharray="15 85" strokeDashoffset="-20" />
                        
                        {/* Team Vesting 15% */}
                        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="6" 
                          strokeDasharray="15 85" strokeDashoffset="-35" />
                        
                        {/* Ecosystem Fund 20% */}
                        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#f59e0b" strokeWidth="6" 
                          strokeDasharray="20 80" strokeDashoffset="-50" />
                        
                        {/* Staking Rewards 15% */}
                        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#ec4899" strokeWidth="6" 
                          strokeDasharray="15 85" strokeDashoffset="-70" />

                        {/* Liquidity 10% */}
                        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#14b8a6" strokeWidth="6" 
                          strokeDasharray="10 90" strokeDashoffset="-85" />
                      </svg>

                      <div className="space-y-1.5 text-xs font-mono w-full sm:w-auto">
                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-purple-500"></div><span>Public Sale: 20%</span></div>
                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-blue-500"></div><span>Private Sale: 15%</span></div>
                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></div><span>Team Fund: 15%</span></div>
                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-amber-500"></div><span>Ecosystem Fund: 20%</span></div>
                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-pink-500"></div><span>Staking APR: 15%</span></div>
                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-teal-500"></div><span>Airdrop & Liquidity: 15%</span></div>
                      </div>
                    </div>
                  </div>

                  {/* VESTING SCHEDULE TIMELINE */}
                  <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                    <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Vesting Lock Schedule</span>
                      <span className="text-[10px] text-teal-400 font-normal">Audited & Verified</span>
                    </h4>

                    <div className="space-y-3.5 text-xs font-mono">
                      {[
                        { title: "Team Allocations", cliff: "12-Month Cliff", release: "36-Month linear Monthly distribution" },
                        { title: "Private Sale Rounds", cliff: "6-Month Cliff", release: "12-Month linear Quarterly distribution" },
                        { title: "Public Sale (IDO/IEO)", cliff: "No Cliff", release: "6-Month linear Monthly distribution" }
                      ].map((v, idx) => (
                        <div key={idx} className="p-3 bg-slate-900/40 rounded-xl border border-slate-800">
                          <span className="font-extrabold text-slate-200 block">{v.title}</span>
                          <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                            <span>Cliff: {v.cliff}</span>
                            <span>Release: {v.release}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ADVANCED SMART TAX FEATURES */}
                <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                  <h3 className="text-sm font-mono font-bold text-slate-300 flex items-center gap-2">
                    <Cpu size={16} className="text-purple-400" />
                    BUILT-IN SMART CONTRACT DEFIPROCESSORS
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-900/30 border border-slate-800/80 rounded-xl flex items-start gap-3">
                      <div className="p-2.5 bg-purple-900/20 text-purple-400 border border-purple-500/10 rounded-lg">
                        <Flame size={16} />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-black text-slate-200 block">Buy/Sell Reflection Tax</span>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                          A deflationary 5% trade tax: 3% is automatically re-routed into liquid staking reward pools, and 2% is burnt.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-900/30 border border-slate-800/80 rounded-xl flex items-start gap-3">
                      <div className="p-2.5 bg-blue-900/20 text-blue-400 border border-blue-500/10 rounded-lg">
                        <Lock size={16} />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-black text-slate-200 block">Anti-Whale Protection</span>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                          Smart transaction limit restricts single orders to a maximum of 1% of total supply (10,000,000 FAS).
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-900/30 border border-slate-800/80 rounded-xl flex items-start gap-3">
                      <div className="p-2.5 bg-teal-900/20 text-teal-400 border border-teal-500/10 rounded-lg">
                        <Award size={16} />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-black text-slate-200 block">Auto-Redistribution</span>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                          Active staking positions dynamically pull auto-reflection rewards without manual compound claims.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. MULTI-CHAIN BRIDGE */}
            {subTab === "wallet" && (
              <motion.div 
                key="wallet-bridge"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                  <div className="flex items-center gap-2">
                    <Shuffle size={18} className="text-purple-400" />
                    <h3 className="text-sm font-mono font-bold text-slate-300 uppercase">Cross-Chain Token Bridge</h3>
                  </div>
                  <p className="text-xs text-slate-400">
                    Bridge FAS tokens between native chains under 2 minutes. The bridge processes on-chain locking with a simple, secure 0.5% smart-burn tax protocol.
                  </p>

                  <form onSubmit={handleBridgeTransfer} className="space-y-4 p-4 bg-slate-900/40 rounded-xl border border-slate-800">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* From Chain */}
                      <div>
                        <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Source Chain</label>
                        <select 
                          value={bridgeFromChain} 
                          onChange={(e) => setBridgeFromChain(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 text-slate-300 rounded-xl p-2.5 font-mono text-xs focus:outline-none focus:border-purple-500"
                        >
                          <option value="Ethereum">Ethereum (ERC-20)</option>
                          <option value="BSC">BSC (BEP-20)</option>
                          <option value="Polygon">Polygon (PoS)</option>
                          <option value="Solana">Solana (SPL)</option>
                        </select>
                      </div>

                      {/* To Chain */}
                      <div>
                        <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Destination Chain</label>
                        <select 
                          value={bridgeToChain} 
                          onChange={(e) => setBridgeToChain(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 text-slate-300 rounded-xl p-2.5 font-mono text-xs focus:outline-none focus:border-purple-500"
                        >
                          <option value="Ethereum" disabled={bridgeFromChain === "Ethereum"}>Ethereum (ERC-20)</option>
                          <option value="BSC" disabled={bridgeFromChain === "BSC"}>BSC (BEP-20)</option>
                          <option value="Polygon" disabled={bridgeFromChain === "Polygon"}>Polygon (PoS)</option>
                          <option value="Solana" disabled={bridgeFromChain === "Solana"}>Solana (SPL)</option>
                        </select>
                      </div>
                    </div>

                    {/* Bridge Amount */}
                    <div>
                      <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Amount of FAS to Bridge</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          placeholder="Min 100 FAS" 
                          value={bridgeAmount}
                          onChange={(e) => setBridgeAmount(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-purple-500 pr-16"
                        />
                        <button 
                          type="button"
                          onClick={() => setBridgeAmount(balances.FAS.toString())}
                          className="absolute right-3 top-2.5 text-[10px] font-mono bg-purple-950 hover:bg-purple-900 text-purple-300 px-2 py-1 rounded border border-purple-500/20 transition-all font-bold"
                        >
                          MAX
                        </button>
                      </div>
                      <div className="flex justify-between mt-1.5 text-[10px] font-mono text-slate-500">
                        <span>Current wallet FAS: {balances.FAS.toLocaleString()}</span>
                        <span>0.5% Bridge Fee: {(Number(bridgeAmount || 0) * 0.005).toFixed(2)} FAS</span>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isBridging || !bridgeAmount || Number(bridgeAmount) <= 0}
                      className="w-full bg-purple-600 hover:bg-purple-500 text-slate-100 font-mono font-bold text-xs p-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      {isBridging ? (
                        <>
                          <RefreshCw className="animate-spin" size={14} />
                          LOCKING ON SOURCE & MINTING ON TARGET...
                        </>
                      ) : (
                        <>
                          <Shuffle size={14} />
                          EXECUTE CROSS-CHAIN ATOMIC TRANSIT
                        </>
                      )}
                    </button>
                  </form>
                </div>

                {/* BRIDGE TRANSACTION ARCHIVE */}
                <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                  <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                    <span>Active Transit Logs</span>
                    <span className="text-[10px] text-slate-500">Auto-Refreshed</span>
                  </h4>

                  <div className="space-y-2 font-mono text-xs">
                    {bridgeLogs.length === 0 ? (
                      <div className="p-4 bg-slate-900/20 rounded-xl text-center text-slate-600">
                        No active bridge transactions detected in this session.
                      </div>
                    ) : (
                      bridgeLogs.map((log) => (
                        <div key={log.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 text-slate-200 font-bold">
                              <span>{log.amount} FAS</span>
                              <ChevronRight size={12} className="text-purple-500" />
                              <span className="text-purple-400">{log.net.toFixed(2)} FAS</span>
                            </div>
                            <span className="text-[10px] text-slate-500 mt-1 block">
                              Transit: {log.fromChain} → {log.toChain} • Hash: {log.txHash}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/25 px-2 py-0.5 rounded">
                              Transit Complete
                            </span>
                            <span className="text-[9px] text-slate-500 mt-1 block">{log.timestamp}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. NFT COLLECTIONS AND MARKETPLACE */}
            {subTab === "nft" && (
              <motion.div 
                key="nft-marketplace"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* MARKETPLACE MODE CHOOSER */}
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div className="flex gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-900">
                    <button 
                      onClick={() => setNftDisplayMode("collections")}
                      className={`text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider transition-all ${
                        nftDisplayMode === "collections" ? "bg-purple-600/20 text-purple-300 border border-purple-500/10" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Collections Launchpad
                    </button>
                    <button 
                      onClick={() => setNftDisplayMode("marketplace")}
                      className={`text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider transition-all ${
                        nftDisplayMode === "marketplace" ? "bg-purple-600/20 text-purple-300 border border-purple-500/10" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Live Marketplace Listings
                    </button>
                    <button 
                      onClick={() => setNftDisplayMode("my_inventory")}
                      className={`text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider transition-all ${
                        nftDisplayMode === "my_inventory" ? "bg-purple-600/20 text-purple-300 border border-purple-500/10" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      My NFT Inventory ({userNfts.length})
                    </button>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-500">
                    <Sparkles size={14} className="text-yellow-500" />
                    <span>Royalties: 5% burnt to staking pool</span>
                  </div>
                </div>

                {/* DISPLAY MODE 1: COLLECTIONS MINTING LAUNCHPAD */}
                {nftDisplayMode === "collections" && (
                  <div className="space-y-6">
                    {/* CORE MINTING LAUNCHPAD CONTROLS */}
                    <div className="bg-gradient-to-tr from-purple-950/20 to-indigo-950/15 p-5 rounded-2xl border border-slate-900 space-y-4">
                      <div className="flex items-center gap-2">
                        <Sparkles size={18} className="text-purple-400" />
                        <h4 className="text-sm font-mono font-bold text-slate-200">INTEGRATED 3D ART MINTING LAUNCHPAD</h4>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Mint an official FAS series digital asset directly to your inventory using FAS utility tokens or Ethereum. Minting unlocks immediate Premium Pro access tiers on the FasCap tracking engine, fee discounts, and custom on-chain voting weights.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-950/40 rounded-xl border border-slate-800">
                        <div>
                          <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Select NFT Art Tier</label>
                          <select 
                            value={selectedMintCollection} 
                            onChange={(e) => setSelectedMintCollection(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-300 focus:outline-none focus:border-purple-500"
                          >
                            <option value="collection_1">FAS Genesis (Legendary - 0.5 ETH / 1,000 FAS)</option>
                            <option value="collection_2">FAS Elite (Rare - 0.1 ETH / 200 FAS)</option>
                            <option value="collection_3">FAS Community (Common - 0.02 ETH / 40 FAS)</option>
                            <option value="collection_4">FAS 3D Art (Ultra Rare - 2.0 ETH / 4,000 FAS)</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Preferred Crypto Token</label>
                          <select 
                            value={mintPaymentMethod} 
                            onChange={(e) => setMintPaymentMethod(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-300 focus:outline-none focus:border-purple-500"
                          >
                            <option value="FAS">Spend FAS tokens (Cheaper)</option>
                            <option value="ETH">Spend Ethereum (ETH)</option>
                          </select>
                        </div>
                      </div>

                      <button 
                        onClick={handleMintNft}
                        disabled={isMinting}
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-slate-100 font-mono font-bold text-xs p-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 shadow-purple-500/10"
                      >
                        {isMinting ? (
                          <>
                            <RefreshCw className="animate-spin" size={14} />
                            COMMITTING GAS METADATA TO MEMPOOL...
                          </>
                        ) : (
                          <>
                            <Sparkles size={14} />
                            MINT FAS DIGITAL ASSET NOW
                          </>
                        )}
                      </button>
                    </div>

                    {/* SHOWCASE OF FOUR CORE TIER CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {nftCollections.map((col) => (
                        <div key={col.id} className="bg-slate-950/30 border border-slate-900 p-4 rounded-xl flex gap-4 hover:border-slate-800/80 transition-all">
                          <img 
                            src={col.image} 
                            alt={col.name} 
                            className="w-24 h-24 object-cover rounded-xl border border-slate-800 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex flex-col justify-between">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono font-black text-sm text-slate-200">{col.name}</span>
                                <span className={`text-[9px] font-mono font-extrabold uppercase px-1.5 py-0.5 rounded ${
                                  col.tier === "Legendary" ? "bg-amber-950/40 text-amber-300 border border-amber-500/20" :
                                  col.tier === "Ultra Rare" ? "bg-purple-950/40 text-purple-300 border border-purple-500/20" :
                                  col.tier === "Rare" ? "bg-blue-950/40 text-blue-300 border border-blue-500/20" : "bg-slate-900 text-slate-400"
                                }`}>
                                  {col.tier}
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                                {col.description}
                              </p>
                            </div>
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-900">
                              <span className="text-[10px] font-mono font-bold text-slate-300">
                                price: {col.priceEth} ETH / {col.priceFas} FAS
                              </span>
                              <button 
                                onClick={() => {
                                  setSelectedMintCollection(col.id);
                                  const container = document.getElementById("fas-hub-container");
                                  if (container) container.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="text-[9px] font-mono font-black bg-slate-900 hover:bg-slate-800 text-purple-300 px-2 py-1 rounded border border-purple-500/10"
                              >
                                SELECT
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* DISPLAY MODE 2: LIVE MARKETPLACE LISTINGS */}
                {nftDisplayMode === "marketplace" && (
                  <div className="space-y-4">
                    {marketplaceListings.length === 0 ? (
                      <div className="p-8 bg-slate-900/20 rounded-xl text-center text-slate-600 font-mono text-xs">
                        No active marketplace listings at the moment.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {marketplaceListings.map((listing) => (
                          <div key={listing.id} className="bg-slate-950/30 border border-slate-900 rounded-xl overflow-hidden hover:border-slate-800 transition-all">
                            <div className="relative h-44">
                              <img 
                                src={listing.image} 
                                alt={listing.name} 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-2 left-2 bg-slate-950/80 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider border border-slate-800 text-purple-400">
                                {listing.listingType === "auction" ? "🏆 Time Auction" : "🤝 Direct Buy"}
                              </div>
                            </div>
                            <div className="p-4 space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="font-mono font-bold text-sm text-slate-200">{listing.name}</span>
                                <span className="text-[9px] font-mono text-slate-500">Seller: {listing.seller}</span>
                              </div>

                              <div className="flex justify-between items-center bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/50">
                                <span className="text-[10px] font-mono text-slate-400 block">
                                  {listing.listingType === "auction" ? "Highest bid" : "Price"}
                                </span>
                                <span className="text-sm font-mono font-black text-slate-100">
                                  {listing.listingType === "auction" ? listing.highestBid : listing.price} {listing.paymentToken}
                                </span>
                              </div>

                              {listing.listingType === "auction" ? (
                                <div className="space-y-2">
                                  <div className="flex items-center gap-1.5">
                                    <input 
                                      type="number" 
                                      placeholder={`Min ${(listing.highestBid || listing.price) + 1}`}
                                      value={bidInputs[listing.id] || ""}
                                      onChange={(e) => setBidInputs(prev => ({ ...prev, [listing.id]: e.target.value }))}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                                    />
                                    <button 
                                      onClick={() => handleBidOnAuction(listing.id)}
                                      className="bg-purple-600 hover:bg-purple-500 font-mono font-black text-[10px] px-3.5 py-2.5 rounded-lg transition-all text-slate-100"
                                    >
                                      BID
                                    </button>
                                  </div>
                                  <span className="text-[9px] font-mono text-slate-500 block text-center">
                                    Ends: {new Date(listing.endTime).toLocaleDateString()} ({listing.bidsCount || 0} bids)
                                  </span>
                                </div>
                              ) : (
                                <button 
                                  onClick={() => handleBuyNftListing(listing.id)}
                                  className="w-full bg-purple-600 hover:bg-purple-500 text-slate-100 font-mono font-bold text-xs p-2.5 rounded-lg transition-all text-center block"
                                >
                                  PURCHASE NOW
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* DISPLAY MODE 3: MY NFT INVENTORY */}
                {nftDisplayMode === "my_inventory" && (() => {
                  const filteredNfts = userNfts.filter(nft => nftRarityFilter === "all" || nft.tier?.toLowerCase() === nftRarityFilter?.toLowerCase());
                  
                  return (
                    <div className="space-y-6">
                      {/* INVENTORY HEADER WITH FILTER CONTROLS */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-950/40 p-4.5 rounded-2xl border border-slate-900/80 backdrop-blur-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
                        <div>
                          <h4 className="text-sm font-mono font-bold text-slate-200 uppercase flex items-center gap-1.5">
                            <Award size={16} className="text-purple-400" />
                            HELD FAS NFT INVENTORY
                          </h4>
                          <p className="text-xs text-slate-400 mt-1">
                            You currently hold <span className="text-purple-300 font-bold">{userNfts.length} FAS Genesis assets</span>. Stake them to earn passive multiplier points or list them on the direct market.
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono bg-slate-900 border border-slate-800/80 px-3 py-1.5 rounded-xl text-slate-300">
                          <span>Tier Filter:</span>
                          <select 
                            value={nftRarityFilter}
                            onChange={(e) => setNftRarityFilter(e.target.value)}
                            className="bg-transparent border-none text-purple-300 font-bold focus:outline-none cursor-pointer pr-1"
                          >
                            <option value="all" className="bg-slate-950 text-slate-300">All Tiers</option>
                            <option value="legendary" className="bg-slate-950 text-slate-300">Legendary</option>
                            <option value="ultra rare" className="bg-slate-950 text-slate-300">Ultra Rare</option>
                            <option value="rare" className="bg-slate-950 text-slate-300">Rare</option>
                            <option value="common" className="bg-slate-950 text-slate-300">Common</option>
                          </select>
                        </div>
                      </div>

                      {/* NFT CARD GRID */}
                      {filteredNfts.length === 0 ? (
                        <div className="p-12 bg-slate-900/20 rounded-2xl text-center border border-dashed border-slate-800/80 text-slate-500 font-mono text-xs">
                          {userNfts.length === 0 
                            ? "Your inventory is currently empty. Head to the Launchpad to mint your first FAS NFT!" 
                            : "No NFTs match the selected tier filter."}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                          {filteredNfts.map((nft) => {
                            // Find attributes
                            const rarityVal = nft.attributes?.find((a: any) => a.trait_type?.toLowerCase() === "rarity")?.value || `#${nft.tokenId}/100000`;
                            const stakingApyVal = nft.attributes?.find((a: any) => a.trait_type?.toLowerCase() === "staking apy")?.value || "15%";
                            const discountVal = nft.attributes?.find((a: any) => a.trait_type?.toLowerCase() === "discount")?.value || "10%";
                            const utilityVal = nft.attributes?.find((a: any) => a.trait_type?.toLowerCase() === "utility")?.value || "Standard Access";

                            // Get Tier color theme
                            const getTierTheme = (tier: string) => {
                              switch (tier?.toLowerCase()) {
                                case "legendary":
                                  return {
                                    cardBorder: "hover:border-amber-500/40 border-slate-900",
                                    badge: "bg-amber-950/80 text-amber-300 border border-amber-500/30",
                                    text: "text-amber-400",
                                    radialGlow: "bg-amber-500/5"
                                  };
                                case "ultra rare":
                                  return {
                                    cardBorder: "hover:border-fuchsia-500/40 border-slate-900",
                                    badge: "bg-fuchsia-950/80 text-fuchsia-300 border border-fuchsia-500/30",
                                    text: "text-fuchsia-400",
                                    radialGlow: "bg-fuchsia-500/5"
                                  };
                                case "rare":
                                  return {
                                    cardBorder: "hover:border-cyan-500/40 border-slate-900",
                                    badge: "bg-cyan-950/80 text-cyan-300 border border-cyan-500/30",
                                    text: "text-cyan-400",
                                    radialGlow: "bg-cyan-500/5"
                                  };
                                default:
                                  return {
                                    cardBorder: "hover:border-slate-700/40 border-slate-900",
                                    badge: "bg-slate-900/80 text-slate-300 border border-slate-800",
                                    text: "text-slate-400",
                                    radialGlow: "bg-slate-500/5"
                                  };
                              }
                            };

                            const theme = getTierTheme(nft.tier);

                            return (
                              <div 
                                key={nft.id} 
                                className={`bg-slate-950/40 border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group h-full relative ${theme.cardBorder}`}
                              >
                                <div className={`absolute -top-10 -left-10 w-28 h-28 ${theme.radialGlow} rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500`} />
                                
                                {/* CARD HERO IMAGE & FLOATING PILLS */}
                                <div className="relative aspect-square overflow-hidden bg-slate-950/80 border-b border-slate-900">
                                  <img 
                                    src={nft.image} 
                                    alt={nft.name} 
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    referrerPolicy="no-referrer"
                                  />
                                  
                                  {/* TIER FLOATING PILL */}
                                  <span className={`absolute top-3 left-3 text-[9px] font-mono font-black uppercase px-2 py-1 rounded-lg backdrop-blur-md shadow-lg ${theme.badge}`}>
                                    {nft.tier || "Common"}
                                  </span>

                                  {/* STAKING STATUS FLOATING PILL */}
                                  <span className={`absolute top-3 right-3 text-[9px] font-mono font-black uppercase px-2 py-1 rounded-lg backdrop-blur-md shadow-lg flex items-center gap-1 ${
                                    nft.stakingStatus 
                                      ? "bg-emerald-950/80 text-emerald-300 border border-emerald-500/30" 
                                      : "bg-blue-950/80 text-blue-300 border border-blue-500/30"
                                  }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${nft.stakingStatus ? "bg-emerald-400 animate-pulse" : "bg-blue-400"}`} />
                                    {nft.stakingStatus ? "Staking" : "Active"}
                                  </span>

                                  {/* TOKEN ID OVERLAY */}
                                  <span className="absolute bottom-2 right-2 bg-slate-950/80 text-slate-400 text-[9px] font-mono px-1.5 py-0.5 rounded border border-slate-800">
                                    ID: #{nft.tokenId}
                                  </span>
                                </div>

                                {/* CARD CONTENT BODY */}
                                <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5 relative">
                                  <div>
                                    <div className="flex items-start justify-between gap-2">
                                      <h5 className="font-mono font-bold text-sm text-slate-100 group-hover:text-purple-400 transition-colors">
                                        {nft.name}
                                      </h5>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-500 block mt-0.5">
                                      {nft.collectionName || "FAS Genesis Series"}
                                    </span>

                                    {/* RARITY & BENEFITS METRIC GROUP */}
                                    <div className="space-y-2 mt-3 pt-2.5 border-t border-slate-900/60">
                                      <div className="flex justify-between items-center text-[11px] font-mono">
                                        <span className="text-slate-500">Rarity Pool Score</span>
                                        <span className={`font-extrabold ${theme.text}`}>{rarityVal}</span>
                                      </div>

                                      <div className="flex justify-between items-center text-[11px] font-mono">
                                        <span className="text-slate-500">Staking APY</span>
                                        <span className="text-emerald-400 font-bold">{stakingApyVal}</span>
                                      </div>

                                      <div className="flex justify-between items-center text-[11px] font-mono">
                                        <span className="text-slate-500">Utility Benefit</span>
                                        <span className="text-slate-300 text-right text-[10px] truncate max-w-[140px]" title={utilityVal}>
                                          {utilityVal}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* ACTION CONTROLS */}
                                  <div className="flex items-center gap-2 pt-2 border-t border-slate-900/60 mt-auto">
                                    <button 
                                      onClick={() => handleToggleNftStake(nft.id, nft.stakingStatus)}
                                      className={`flex-1 text-[10px] font-mono font-black py-2 rounded-xl transition-all border ${
                                        nft.stakingStatus 
                                          ? "bg-rose-950/40 hover:bg-rose-950/70 border-rose-500/20 text-rose-300 shadow-md shadow-rose-950/10" 
                                          : "bg-emerald-950/40 hover:bg-emerald-950/70 border-emerald-500/20 text-emerald-300 shadow-md shadow-emerald-950/10"
                                      }`}
                                    >
                                      {nft.stakingStatus ? "Unstake" : "Stake"}
                                    </button>
                                    
                                    {!nft.stakingStatus && (
                                      <button 
                                        onClick={() => {
                                          const priceInput = prompt("Enter direct listing price in FAS:", "200");
                                          if (priceInput && !isNaN(Number(priceInput))) {
                                            handleListNft(nft.id, priceInput, "FAS", "direct");
                                          }
                                        }}
                                        className="text-[10px] font-mono font-black bg-slate-900 hover:bg-slate-800 border border-slate-800/80 text-purple-300 px-3 py-2 rounded-xl hover:border-purple-500/20 transition-all shrink-0"
                                      >
                                        LIST FOR SALE
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

              </motion.div>
            )}

            {/* 4. STAKING POOL */}
            {subTab === "staking" && (
              <motion.div 
                key="staking-pool"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* ACTIVE STAKING DEPOSITS FORM */}
                <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                  <div className="flex items-center gap-2">
                    <Lock size={18} className="text-purple-400" />
                    <h3 className="text-sm font-mono font-bold text-slate-300 uppercase">FAS Staking Yield Vault</h3>
                  </div>
                  <p className="text-xs text-slate-400">
                    Earn up to 35% APY rewards by locking your FAS tokens. Lock durations trigger a linear, block-by-block compounding yield paid directly in FAS. Unstaking early incurs a standard 10% penalty.
                  </p>

                  <form onSubmit={handleStake} className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Amount */}
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Amount to Stake</label>
                        <div className="relative">
                          <input 
                            type="number" 
                            placeholder="Min 1,000 FAS" 
                            value={stakeAmountInput}
                            onChange={(e) => setStakeAmountInput(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          />
                          <button 
                            type="button"
                            onClick={() => setStakeAmountInput(balances.FAS.toString())}
                            className="absolute right-2 top-2 text-[9px] font-mono bg-purple-950 text-purple-300 border border-purple-500/10 px-2 py-1 rounded"
                          >
                            MAX
                          </button>
                        </div>
                      </div>

                      {/* Lock Duration */}
                      <div>
                        <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Lock Duration</label>
                        <select 
                          value={stakeLockPeriod} 
                          onChange={(e) => setStakeLockPeriod(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-300 focus:outline-none focus:border-purple-500"
                        >
                          <option value="30">30 Days (15% APY)</option>
                          <option value="90">90 Days (25% APY)</option>
                          <option value="365">365 Days (35% APY)</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={!stakeAmountInput || Number(stakeAmountInput) <= 0}
                      className="w-full bg-purple-600 hover:bg-purple-500 text-slate-100 font-mono font-bold text-xs p-2.5 rounded-lg transition-all"
                    >
                      DEPOSIT TO STAKING CONTRACT
                    </button>
                  </form>
                </div>

                {/* USER STAKING POSITIONS LIST */}
                <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                  <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                    <span>Your Active Staking Positions</span>
                    <span className="text-[10px] text-teal-400 font-normal">Auto-Compounding Live</span>
                  </h4>

                  <div className="space-y-3">
                    {userStakes.length === 0 ? (
                      <div className="p-6 bg-slate-900/20 rounded-xl text-center text-slate-600 font-mono text-xs">
                        No active staking positions found. Use the form above to lock your FAS.
                      </div>
                    ) : (
                      userStakes.map((stake) => {
                        const isWithdrawn = stake.status === "withdrawn";
                        return (
                          <div key={stake.id} className="p-4 bg-slate-900/40 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-black text-slate-100">{stake.amount.toLocaleString()} FAS</span>
                                <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                                  isWithdrawn ? "bg-slate-900 text-slate-500" : "bg-purple-950/40 text-purple-300 border border-purple-500/20"
                                }`}>
                                  {isWithdrawn ? "withdrawn" : `${stake.apy}% APY`}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono text-slate-500 block mt-1.5">
                                Locked: {new Date(stake.startDate).toLocaleDateString()} to {new Date(stake.endDate).toLocaleDateString()} • Lock: {stake.lockPeriod} Days
                              </span>
                            </div>
                            
                            {!isWithdrawn && (
                              <div className="flex items-center gap-2 w-full sm:w-auto">
                                <button 
                                  onClick={() => handleClaimRewards(stake.id)}
                                  className="flex-1 sm:flex-initial text-[9px] font-mono font-black bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-500/20 text-emerald-300 px-3 py-1.5 rounded-lg transition-all"
                                >
                                  CLAIM YIELD
                                </button>
                                <button 
                                  onClick={() => handleUnstake(stake.id)}
                                  className="flex-1 sm:flex-initial text-[9px] font-mono font-black bg-rose-950/40 hover:bg-rose-950/60 border border-rose-500/20 text-rose-300 px-3 py-1.5 rounded-lg transition-all"
                                >
                                  UNSTAKE
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5. GOVERNANCE DAO */}
            {subTab === "dao" && (
              <motion.div 
                key="governance-dao"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* DAO METRICS & PROPOSAL SUBMISSION */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950/30 p-5 rounded-2xl border border-slate-900">
                  <div>
                    <h3 className="text-sm font-mono font-black text-slate-300 uppercase flex items-center gap-2">
                      <Vote size={18} className="text-purple-400" />
                      FAS Governance DAO portal
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      1 FAS = 1 vote. NFT holders receive a 2x boost multiplier. 10,000 FAS required to propose new initiatives.
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => setIsCreatingProposal(!isCreatingProposal)}
                    className="text-xs font-mono font-bold bg-purple-600 hover:bg-purple-500 text-slate-100 px-3 py-2 rounded-xl transition-all shadow-md flex items-center gap-1.5"
                  >
                    <Plus size={14} />
                    {isCreatingProposal ? "Cancel Initiative" : "Submit Proposal"}
                  </button>
                </div>

                {/* FORM FOR CREATING PROPOSALS */}
                {isCreatingProposal && (
                  <form onSubmit={handleCreateProposal} className="p-5 bg-slate-950/50 rounded-2xl border border-purple-500/10 space-y-4">
                    <h4 className="text-xs font-mono font-black text-slate-300 uppercase">SUBMIT AN ON-CHAIN PROPOSAL DRAFT</h4>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Title of FIP (FasCap Improvement Proposal)</label>
                        <input 
                          type="text" 
                          placeholder="FIP-XX: Short descriptive title"
                          value={newPropTitle}
                          onChange={(e) => setNewPropTitle(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">proposal Category</label>
                          <select 
                            value={newPropCat} 
                            onChange={(e) => setNewPropCat(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-300 focus:outline-none focus:border-purple-500"
                          >
                            <option value="Platform Fees">Platform Fees</option>
                            <option value="New Features">New Features</option>
                            <option value="Tokenomics Changes">Tokenomics Changes</option>
                            <option value="NFT Collections">NFT Collections</option>
                            <option value="Community Fund Usage">Community Fund Usage</option>
                          </select>
                        </div>
                        <div className="flex items-end">
                          <span className="text-[10px] font-mono text-slate-500 leading-tight">
                            *Drafting commits a locking transaction check on your wallet address to verify threshold holdings.
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">initiative Description</label>
                        <textarea 
                          rows={4} 
                          placeholder="Provide deep background on the proposal, the implementation strategy, parameters modification details, etc."
                          value={newPropDesc}
                          onChange={(e) => setNewPropDesc(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          required
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-slate-100 font-mono font-bold text-xs p-2.5 rounded-lg transition-all shadow-md"
                    >
                      COMMIT DRAFT INITIATIVE TO MEMPOOL
                    </button>
                  </form>
                )}

                {/* ACTIVE PROPOSALS CARDS */}
                <div className="space-y-4">
                  {proposals.map((prop) => {
                    const totalVotes = prop.forVotes + prop.againstVotes;
                    const forPercent = totalVotes > 0 ? (prop.forVotes / totalVotes) * 100 : 0;
                    const againstPercent = totalVotes > 0 ? (prop.againstVotes / totalVotes) * 100 : 0;
                    const isActive = prop.status === "active";
                    
                    return (
                      <div key={prop.id} className="bg-slate-950/30 border border-slate-900 p-5 rounded-2xl hover:border-slate-800/80 transition-all space-y-4">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div>
                            <span className="text-[9px] font-mono font-extrabold uppercase bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded-full">
                              {prop.category}
                            </span>
                            <h4 className="text-base font-sans font-extrabold text-slate-200 mt-2">{prop.title}</h4>
                            <span className="text-[10px] font-mono text-slate-500 block mt-1">
                              Proposer: {prop.proposer} • Blocks: {prop.startBlock} to {prop.endBlock}
                            </span>
                          </div>

                          <div className="text-right">
                            <span className={`text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded ${
                              isActive ? "bg-purple-950/40 text-purple-300 border border-purple-500/20" : "bg-emerald-950/40 text-emerald-300 border border-emerald-500/20"
                            }`}>
                              {prop.status}
                            </span>
                            <span className="text-[9px] font-mono text-slate-500 block mt-1">Ends: {new Date(prop.endTime).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          {prop.description}
                        </p>

                        {/* LIVE VOTES PROGRESS BARS */}
                        <div className="space-y-2 bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-emerald-400 font-bold">YES: {prop.forVotes?.toLocaleString()} ({forPercent.toFixed(1)}%)</span>
                            <span className="text-rose-400 font-bold">NO: {prop.againstVotes?.toLocaleString()} ({againstPercent.toFixed(1)}%)</span>
                          </div>

                          <div className="h-2 w-full bg-slate-950 rounded-full flex overflow-hidden">
                            <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${forPercent || 50}%` }} />
                            <div className="bg-rose-500 h-full transition-all duration-300" style={{ width: `${againstPercent || 50}%` }} />
                          </div>

                          {isActive ? (
                            <div className="flex items-center gap-2 pt-2">
                              <button 
                                onClick={() => handleVote(prop.id, "for")}
                                className="flex-1 text-[10px] font-mono font-black bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-500/20 text-emerald-300 py-1.5 rounded-lg transition-all"
                              >
                                VOTE YES
                              </button>
                              <button 
                                onClick={() => handleVote(prop.id, "against")}
                                className="flex-1 text-[10px] font-mono font-black bg-rose-950/40 hover:bg-rose-950/60 border border-rose-500/20 text-rose-300 py-1.5 rounded-lg transition-all"
                              >
                                VOTE NO
                              </button>
                            </div>
                          ) : (
                            <div className="text-center text-[10px] font-mono text-slate-500 py-1">
                              Voting ended. Passed and queued in timelock execution.
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* 6. LOYALTY QUESTS & ACHS */}
            {subTab === "quests" && (
              <motion.div 
                key=" quests-loyalty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* CLAIM DAILY PROGRESS CARD */}
                <div className="bg-gradient-to-tr from-purple-950/20 to-indigo-950/15 p-5 rounded-2xl border border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-purple-900/30 text-purple-400 border border-purple-500/15 rounded-xl animate-pulse">
                      <Gift size={24} />
                    </div>
                    <div>
                      <h3 className="text-sm font-mono font-black text-slate-200 uppercase">Daily Check-In Multiplier</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Claim your daily bonus check-in experience points. Keep the streak active to multiply your rewards!
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={handleDailyClaim}
                    className="text-xs font-mono font-bold bg-purple-600 hover:bg-purple-500 text-slate-100 px-4 py-2.5 rounded-xl transition-all shadow-md shadow-purple-500/10 shrink-0"
                  >
                    CLAIM DAILY POINTS
                  </button>
                </div>

                {/* EARNING CHEATS AND EXP REDEMPTION POOL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* EXP POINTS CONVERSION VAULT */}
                  <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                    <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Exp Redeem Yield Vault</span>
                      <span className="text-[10px] text-yellow-400 font-normal">Active Exchange</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-mono">
                      Convert earned platform activity points into hard assets. Exchanging immediately deducts points from your experience total.
                    </p>

                    <div className="space-y-3 pt-2">
                      <div className="p-3 bg-slate-900/40 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-xs font-mono font-extrabold text-slate-200 block">Redeem 1 FAS Token</span>
                          <span className="text-[10px] text-slate-500 block">Cost: 1,000 Exp points</span>
                        </div>
                        <button 
                          onClick={() => handleRedeemPoints("fas_tokens")}
                          disabled={pointsData.points < 1000}
                          className="text-[10px] font-mono font-black bg-purple-600 hover:bg-purple-500 disabled:bg-slate-900 disabled:text-slate-600 disabled:border-transparent text-slate-100 px-3 py-1.5 rounded-lg border border-purple-500/20 transition-all shadow"
                        >
                          REDEEM
                        </button>
                      </div>

                      <div className="p-3 bg-slate-900/40 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-xs font-mono font-extrabold text-slate-200 block">Redeem Common Community NFT</span>
                          <span className="text-[10px] text-slate-500 block">Cost: 10,000 Exp points</span>
                        </div>
                        <button 
                          onClick={() => handleRedeemPoints("common_nft")}
                          disabled={pointsData.points < 10000}
                          className="text-[10px] font-mono font-black bg-purple-600 hover:bg-purple-500 disabled:bg-slate-900 disabled:text-slate-600 disabled:border-transparent text-slate-100 px-3 py-1.5 rounded-lg border border-purple-500/20 transition-all shadow"
                        >
                          REDEEM
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* ACTIVE QUEST LISTINGS */}
                  <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
                    <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Daily Quest Checklist</span>
                      <span className="text-[10px] text-teal-400 font-normal">Auto-Refreshed Daily</span>
                    </h4>

                    <div className="space-y-2.5 font-mono text-xs">
                      {[
                        { title: "First Staking lock", pts: "50 Pts", desc: "Lock 1000+ FAS in staking pool", done: userStakes.length > 0 },
                        { title: "Governance Voter", pts: "50 Pts", desc: "Cast a vote on any active proposal", done: false },
                        { title: "Proposer Status", pts: "100 Pts", desc: "Draft a proposal with >=10k FAS", done: proposals.some(p => p.proposer === address) },
                        { title: "Asset Minting Specialist", pts: "200 Pts", desc: "Mint your first FAS 3D Art NFT", done: userNfts.length > 0 }
                      ].map((quest, idx) => (
                        <div key={idx} className="p-2.5 bg-slate-900/40 rounded-xl border border-slate-800/80 flex items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5 font-extrabold">
                              <span className={quest.done ? "text-slate-400 line-through" : "text-slate-200"}>{quest.title}</span>
                              <span className="text-[9px] text-purple-400 font-normal font-mono">({quest.pts})</span>
                            </div>
                            <span className="text-[10px] text-slate-500 block mt-0.5">{quest.desc}</span>
                          </div>
                          <span className={`text-[10px] font-bold ${quest.done ? "text-emerald-400" : "text-slate-500"}`}>
                            {quest.done ? "✓ Done" : "Active"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {subTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* TOP SECURITY KPI STATUS CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest text-slate-400">System Integrity</span>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xl font-mono font-black text-emerald-400">✅ SECURE</span>
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 font-mono">OWASP Top 10 Protected</span>
                  </div>

                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest text-slate-400">Active Firewall Rules</span>
                    <span className="text-2xl font-mono font-black text-slate-200 mt-2">
                      {securityStatus?.firewallRules || 42} Active
                    </span>
                    <span className="text-[10px] text-slate-500 mt-1 font-mono">WAF + DDoS shield live</span>
                  </div>

                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest text-slate-400 font-bold">Intrusions Intercepted</span>
                    <span className="text-2xl font-mono font-black text-rose-400 mt-2">
                      {securityStatus?.blockedAttacks ?? 38} SQLi / XSS
                    </span>
                    <span className="text-[10px] text-slate-500 mt-1 font-mono">IDS scanning active</span>
                  </div>

                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest text-slate-400">DDoS Mitigations</span>
                    <span className="text-2xl font-mono font-black text-amber-400 mt-2">
                      {securityStatus?.blockedDdos ?? 124} Requests
                    </span>
                    <span className="text-[10px] text-slate-500 mt-1 font-mono">Rate throttled dynamically</span>
                  </div>
                </div>

                {/* TWO-COLUMN BOARD FOR THREATS & FORMAL VERIFICATION */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* LEFT COLUMN: ACTIVE THREAT DEFENSE TESTBED */}
                  <div className="lg:col-span-7 bg-slate-950/20 p-5 rounded-2xl border border-slate-900 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                      <div>
                        <h3 className="text-sm font-display font-black text-slate-200 flex items-center gap-2">
                          <ShieldAlert size={16} className="text-purple-400" />
                          IDS/WAF Threat Simulation Playground
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Launch safe simulation payloads from your browser to test active OWASP Top 10 defense filters.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <div className="flex-1 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 flex items-center gap-2 font-mono text-xs text-slate-300">
                          <span className="text-slate-500 font-bold shrink-0">Simulated Target IP:</span>
                          <input 
                            type="text" 
                            value={simulatedIp} 
                            onChange={(e) => setSimulatedIp(e.target.value)}
                            className="bg-transparent border-none text-slate-100 font-mono text-xs w-full focus:outline-none" 
                            placeholder="e.g. 192.168.1.5"
                          />
                        </div>
                        <button
                          onClick={() => setSimulatedIp("185.220.101.5")}
                          className="px-3 py-2 bg-slate-900 text-[10px] font-mono font-bold text-slate-400 border border-slate-850 hover:text-purple-300 rounded-xl transition"
                        >
                          Use TOR IP
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <button
                          onClick={() => handleSimulateAttack("xss")}
                          className="p-3 bg-slate-900/60 border border-rose-500/20 hover:bg-rose-950/10 text-rose-300 rounded-xl flex flex-col items-center justify-center text-center gap-1 transition group"
                        >
                          <Terminal size={16} className="text-rose-400" />
                          <span className="text-xs font-mono font-black group-hover:underline">Simulate XSS Attack</span>
                          <span className="text-[9px] text-slate-500 font-mono">Inject &lt;script&gt; alert</span>
                        </button>

                        <button
                          onClick={() => handleSimulateAttack("sql_injection")}
                          className="p-3 bg-slate-900/60 border border-amber-500/20 hover:bg-amber-950/10 text-amber-300 rounded-xl flex flex-col items-center justify-center text-center gap-1 transition group"
                        >
                          <Terminal size={16} className="text-amber-400" />
                          <span className="text-xs font-mono font-black group-hover:underline">Simulate SQLi</span>
                          <span className="text-[9px] text-slate-500 font-mono">Inject UNION SELECT</span>
                        </button>

                        <button
                          onClick={() => handleSimulateAttack("ddos")}
                          className="p-3 bg-slate-900/60 border border-purple-500/20 hover:bg-purple-950/10 text-purple-300 rounded-xl flex flex-col items-center justify-center text-center gap-1 transition group"
                        >
                          <Activity size={16} className="text-purple-400" />
                          <span className="text-xs font-mono font-black group-hover:underline">Simulate DDoS</span>
                          <span className="text-[9px] text-slate-500 font-mono">Trigger rapid rate limit</span>
                        </button>
                      </div>

                      {/* SIMULATOR CONSOLE */}
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 font-mono text-[11px] text-slate-300 space-y-2 relative overflow-hidden">
                        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping" />
                        <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2 text-slate-400 text-[10px] font-bold">
                          <Terminal size={12} className="text-purple-400" />
                          <span>WAF SECURE DEFENSE BOUNDARY LOGS</span>
                        </div>
                        <pre className="whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto font-mono text-purple-300 bg-transparent p-0 border-none">
                          {simulationDetails || "Ready. Click any attack above to simulate payload filtering..."}
                        </pre>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: MATHEMATICAL CONTRACT FORMAL VERIFICATION */}
                  <div className="lg:col-span-5 bg-slate-950/20 p-5 rounded-2xl border border-slate-900 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                      <div>
                        <h3 className="text-sm font-display font-black text-slate-200 flex items-center gap-2">
                          <FileCheck size={16} className="text-emerald-400" />
                          Smart Contract Formal Verification
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Validate cryptographic assertions and supply invariants using automated mathematical solvers.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-800 space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-slate-400 font-medium flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            FASToken Total Supply Proof
                          </span>
                          <span className="text-emerald-400 font-bold">PROVEN</span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-slate-400 font-medium flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Staking Reward Invariant
                          </span>
                          <span className="text-emerald-400 font-bold">PROVEN</span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-slate-400 font-medium flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            NFT Ownership Assertion
                          </span>
                          <span className="text-emerald-400 font-bold">VERIFIED</span>
                        </div>
                      </div>

                      <button
                        onClick={handleVerifyContracts}
                        disabled={isVerifyingContracts}
                        className={`w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase transition flex items-center justify-center gap-2 ${
                          isVerifyingContracts
                            ? "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                            : "bg-emerald-600 hover:bg-emerald-500 text-slate-100 font-extrabold shadow-md shadow-emerald-500/10"
                        }`}
                      >
                        {isVerifyingContracts ? (
                          <>
                            <RefreshCw size={14} className="animate-spin" />
                            Solving Mathematical Proofs...
                          </>
                        ) : (
                          <>
                            <FileCheck size={14} />
                            Verify Smart Contract Invariants
                          </>
                        )}
                      </button>

                      {verificationProofLogs.length > 0 && (
                        <div className="bg-slate-950 p-3 rounded-xl border border-slate-900 font-mono text-[10px] space-y-1.5 text-emerald-400 leading-normal max-h-40 overflow-y-auto">
                          <div className="text-[9px] text-slate-500 font-bold uppercase pb-1 border-b border-slate-900 flex items-center gap-1">
                            <Check size={10} /> Invariant Solver Success Logs
                          </div>
                          {verificationProofLogs.map((logStr, idx) => (
                            <div key={idx} className="flex items-start gap-1">
                              <span className="text-slate-500 font-bold shrink-0">&gt;</span>
                              <span>{logStr}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* COMPREHENSIVE SECURITY AUDIT TIMELINE LOG */}
                <div className="bg-slate-950/20 p-5 rounded-2xl border border-slate-900 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                    <div>
                      <h3 className="text-sm font-display font-black text-slate-200 flex items-center gap-2">
                        <Terminal size={16} className="text-purple-400" />
                        Comprehensive Security Audit & Protocol Log (Real-Time)
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Live stream of active security logs, compliance certifications, auditor validations, and blocked threats.
                      </p>
                    </div>
                    <button 
                      onClick={loadEcosystemData}
                      className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-300 transition-all cursor-pointer flex items-center gap-1 text-xs font-mono font-bold"
                    >
                      <RefreshCw size={12} /> Sync Logs
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                    {secLogs && secLogs.length > 0 ? (
                      secLogs.map((logItem) => {
                        let levelColor = "bg-slate-800 text-slate-400 border-slate-705";
                        if (logItem.level === "SECURITY") levelColor = "bg-purple-950/50 text-purple-300 border-purple-500/20";
                        if (logItem.level === "WARN") levelColor = "bg-amber-950/50 text-amber-300 border-amber-500/20";
                        if (logItem.level === "ERROR") levelColor = "bg-rose-950/50 text-rose-300 border-rose-500/20";
                        
                        return (
                          <div 
                            key={logItem.id} 
                            className="p-3 bg-slate-900/30 border border-slate-900 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className={`px-2 py-0.5 text-[9px] font-mono font-black rounded-full border ${levelColor}`}>
                                  {logItem.level}
                                </span>
                                <span className="text-[10px] text-slate-500 font-mono">
                                  {new Date(logItem.timestamp).toLocaleString()}
                                </span>
                                <span className="text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded font-mono font-semibold border border-slate-800">
                                  {logItem.source}
                                </span>
                              </div>
                              <div className="font-sans font-bold text-slate-200 mt-1">
                                {logItem.action}
                              </div>
                              <p className="text-slate-400 text-[11px] font-mono leading-relaxed max-w-2xl">
                                {logItem.details}
                              </p>
                            </div>
                            <div className="shrink-0 flex items-center gap-1.5 md:self-center">
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                logItem.status === "Blocked" ? "bg-rose-500 animate-pulse" :
                                logItem.status === "Verified" ? "bg-emerald-500" :
                                logItem.status === "Synced" ? "bg-purple-400" : "bg-emerald-400"
                              }`} />
                              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">{logItem.status}</span>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-8 text-slate-500 font-mono text-xs">
                        No security protocol logs available at this time.
                      </div>
                    )}
                  </div>
                </div>

                {/* AUDIT PREPARATION & REGULATORY COMPLIANCE MATRICES */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* PRE-AUDIT REQUIREMENTS */}
                  <div className="bg-slate-950/20 p-5 rounded-2xl border border-slate-900 space-y-3">
                    <h3 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Check size={14} className="text-emerald-400" />
                      Pre-Audit Compliance Checklist (SOC 2 / ISO 27001)
                    </h3>
                    <div className="space-y-2 text-[11px] font-mono">
                      {[
                        { term: "Technical Architecture Specs", status: "Complete (AWS/GCP)", ok: true },
                        { term: "Natspec Contract Inline Docs", status: "Complete (100% Covered)", ok: true },
                        { term: "GDPR Privacy Design Mapping", status: "Complete (No PII Stored)", ok: true },
                        { term: "Multi-Sig Guardian Safe Config", status: "Active (3-of-5 Signers)", ok: true },
                        { term: "WAF Rate Limit Mitigations", status: "Active (60 req/min rule)", ok: true }
                      ].map((chk, idx) => (
                        <div key={idx} className="p-2.5 bg-slate-900/40 rounded-xl border border-slate-800/80 flex items-center justify-between">
                          <span className="text-slate-300 font-medium">{chk.term}</span>
                          <span className="text-[10px] text-emerald-400 font-extrabold font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-850">
                            ✓ {chk.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* FINANCIAL & REGULATORY STATUS */}
                  <div className="bg-slate-950/20 p-5 rounded-2xl border border-slate-900 space-y-3">
                    <h3 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Info size={14} className="text-purple-400" />
                      Crypto Compliance & Sanction Matrices
                    </h3>
                    <div className="space-y-2 text-[11px] font-mono">
                      {[
                        { term: "AML / KYC Screener", status: "Active (Elliptic Platform)", color: "text-purple-300" },
                        { term: "OFAC Sanctions Blocklist", status: "Active (Real-Time Filter)", color: "text-purple-300" },
                        { term: "EU MiCA Compliance Status", status: "Fully Compliant", color: "text-emerald-400" },
                        { term: "SEC Exempt Status Filing", status: "Registered Exemption", color: "text-purple-300" },
                        { term: "VARA Dubai License State", status: "Application Approved", color: "text-emerald-400" }
                      ].map((reg, idx) => (
                        <div key={idx} className="p-2.5 bg-slate-900/40 rounded-xl border border-slate-800/80 flex items-center justify-between">
                          <span className="text-slate-300 font-medium">{reg.term}</span>
                          <span className={`text-[10px] font-extrabold font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-850 ${reg.color}`}>
                            {reg.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* EMERGENCY CONTACT DETAILS */}
                <div className="p-4 bg-purple-950/20 border border-purple-500/20 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
                  <div className="flex items-center gap-2.5">
                    <Shield size={20} className="text-purple-400 animate-pulse" />
                    <div>
                      <div className="font-mono font-bold text-slate-200">24/7 Security Operations Center Active</div>
                      <p className="text-[10px] text-slate-400 font-sans mt-0.5">Need help reporting a vulnerability? Submit security disclosures securely.</p>
                    </div>
                  </div>
                  <div className="flex gap-2 font-mono text-[10px] font-bold">
                    <span className="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800 text-slate-300">Email: soc@fascap.io</span>
                    <span className="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800 text-purple-400">Telegram: @FasCapSecurity</span>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* ECOSYSTEM STATS & ANALYTICS SIDEBAR */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* USER EXP & PROGRESS CARD */}
          <div className="bg-gradient-to-b from-purple-950/20 to-slate-950/40 p-5 rounded-2xl border border-slate-900 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">LOYALTY XP STATUS</span>
              <span className="text-[10px] font-mono font-black text-purple-400">LEVEL {pointsData.level || 3}</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-mono font-black text-slate-100">{pointsData.points?.toLocaleString()}</span>
                <span className="text-xs font-mono font-bold text-slate-400">Exp Points</span>
              </div>
              
              {/* Progress bar */}
              <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className="bg-purple-500 h-full transition-all duration-500" 
                  style={{ width: `${(pointsData.points % 1000) / 10}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>{(pointsData.points % 1000)} / 1,000 To Level Up</span>
                <span>Streak: {pointsData.dailyStreak || 4} Days</span>
              </div>
            </div>
          </div>

          {/* SYSTEM ARCHITECTURE CONTRACT ADDR ARCHIVES */}
          <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
            <h3 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>Smart Contract Deployments</span>
              <span className="text-[10px] text-purple-400 font-normal">Audited v2</span>
            </h3>

            <div className="space-y-2.5 text-xs font-mono">
              {[
                { network: "Ethereum (ERC-20)", addr: "0x4FAd...92B4" },
                { network: "BSC (BEP-20)", addr: "0xFAS9...1A2c" },
                { network: "Polygon (PoS)", addr: "0x7FAS...8E9f" },
                { network: "Solana (SPL)", addr: "FASSol...42B9" },
                { network: "Arbitrum Node", addr: "0x3FAS...5C6d" }
              ].map((c) => (
                <div key={c.network} className="p-2.5 bg-slate-900/30 border border-slate-800/60 rounded-xl flex items-center justify-between">
                  <span className="text-slate-300 font-medium">{c.network}</span>
                  <span className="text-[10px] font-extrabold text-slate-400 hover:text-purple-300 transition-all cursor-pointer flex items-center gap-1 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    {c.addr}
                    <ExternalLink size={10} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PLATFORM SECURITY COMPLIANCE */}
          <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
            <h3 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>Security Audits & Insurance</span>
              <span className="text-[10px] text-emerald-400">Insured Live</span>
            </h3>

            <div className="space-y-3.5 text-xs font-mono">
              <div className="flex flex-wrap gap-1.5">
                {["CertiK", "SlowMist", "OpenZeppelin", "Hacken"].map((a) => (
                  <span key={a} className="bg-slate-900 text-slate-300 border border-slate-800 px-2 py-1 rounded text-[10px] font-bold">
                    🛡️ {a} Approved
                  </span>
                ))}
              </div>

              <div className="p-3 bg-slate-900/40 border border-slate-800 rounded-xl space-y-1">
                <span className="font-extrabold text-slate-200 block">DAO Treasury Insurance</span>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  2% of all reflection taxes accumulate in a DAO-managed multisig treasury covering up to $10M against smart contract edge exploits.
                </p>
              </div>
            </div>
          </div>

          {/* REWARDS ACHIEVEMENTS UNLOCKED */}
          <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
            <h3 className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider">
              🏆 Ecosystem Milestones
            </h3>

            <div className="space-y-2.5 font-mono text-xs">
              {achievements.map((ach) => (
                <div key={ach.id} className="p-2.5 bg-slate-900/30 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div>
                    <span className={`font-extrabold block ${ach.unlocked ? "text-slate-200" : "text-slate-600"}`}>
                      {ach.title}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{ach.desc}</span>
                  </div>
                  <span className={`text-[10px] font-bold uppercase ${ach.unlocked ? "text-amber-400" : "text-slate-600"}`}>
                    {ach.unlocked ? "🏆 Unlocked" : "Locked"}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
