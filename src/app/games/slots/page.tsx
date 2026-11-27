"use client";

import Link from "next/link";
import Navbar from "@/Components/casinous/Navbar";
import Footer from "@/Components/casinous/Footer";
import Breadcrumb from "@/Components/Breadcrumb";
import {
  FaCoins,
  FaShieldAlt,
  FaMobileAlt,
  FaBolt,
  FaCheckCircle,
  FaArrowRight,
  FaDownload,
  FaWallet,
  FaGift,
} from "react-icons/fa";

export default function SlotsPage() {
  return (
    <main className="min-h-screen bg-[#0a0d14] text-white selection:bg-amber-500 selection:text-black">
      {/* Top Header Navigation */}
      <Navbar />

      {/* Structured Breadcrumbs */}
      <Breadcrumb />

      {/* Hero Header */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider inline-block">
            High Payout Online Slot Reels
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-white leading-tight tracking-tight">
            Online Slots on <span className="text-gold-gradient">Milwin Game</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Spin dynamic video reels packed with wild multipliers, scatter jackpots, and free bonus games. Discover Pakistan&apos;s most rewarding online slots with transparent RTP and fast mobile payouts.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full btn-gold text-base font-extrabold uppercase tracking-wider shadow-xl shadow-amber-500/25 hover:scale-105 active:scale-95 transition-all w-full sm:w-auto"
            >
              <FaDownload /> Download Milwin APK
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-base font-extrabold uppercase tracking-wider shadow-xl shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all w-full sm:w-auto"
            >
              Claim Welcome Spins
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
        {/* Section 1: Overview */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0d121d] border border-amber-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl shrink-0">
              <FaCoins />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
              How Video Slots Work on <span className="text-gold-gradient">Milwin Game</span>
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Video slots on Milwin Game are built to offer high-speed entertainment with authentic casino mechanics right from your Android phone. Players choose from a broad variety of titles featuring ancient mythology, fruit machines, treasure quests, and modern megaways. Each slot machine features rotating vertical reels (typically three or five reels) crossed by multiple predetermined winning pathways called paylines.
          </p>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            When you hit the spin button, an internationally certified Random Number Generator (RNG) engine stops each reel at an independent position. If identical symbols align across an active payline from left to right, your player account is immediately credited with the corresponding multiplier payout. Wild symbols substitute for standard icons, while special Scatter symbols unlock interactive free spin feature rounds.
          </p>
        </div>

        {/* Section 2: Slot Mechanics & Paytables */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-slate-800 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            Key Slot Mechanics Every <span className="text-gold-gradient">Player Should Know</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Understanding fundamental slot terminology ensures you pick the right games matching your personal playing style and risk appetite:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Return to Player (RTP)</span>
                <span className="text-xs text-slate-400">96%+ Standard</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                RTP represents the statistical percentage of all wagered money that a slot game returns to players over an extended period. Milwin prioritizes high-RTP slots to provide extended gameplay and frequent returns.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Volatility / Variance</span>
                <span className="text-xs text-slate-400">Risk Profile</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Low-volatility slots pay frequent, smaller wins that sustain your balance over long sessions, whereas high-volatility slots trigger wins less often but carry massive jackpot multipliers.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Wild Symbols</span>
                <span className="text-xs text-slate-400">Symbol Joker</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Wilds act as versatile substitutes for standard paying icons to complete winning paylines. Many slots also feature expanding wilds or walking multiplier wilds that boost total round payouts.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Scatter &amp; Free Spins</span>
                <span className="text-xs text-slate-400">Bonus Triggers</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Landing three or more Scatter symbols anywhere across the reels unlocks dedicated bonus rounds, granting 10 to 25 free spins with activated multiplier boosts at no deduction to your wallet.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: How to Play on Milwin APK */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0d121d] border border-amber-500/20 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            How to Play Video Slots on the <span className="text-gold-gradient">Milwin App</span>
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">1</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Select Your Favorite Slot Machine</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Open the Milwin game lobby, tap on the Slots category, and browse our library of 50+ slot titles. Check the game theme, visual aesthetics, and payline counts before launching.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">2</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Adjust Your Stake per Spin</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Use the plus (+) and minus (-) controls at the bottom of the slot interface to configure your total wager per spin. Start with modest micro-stakes to explore how features trigger.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">3</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Spin &amp; Use Auto-Play Controls</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Tap the circular Spin button to start the reels. You can also configure Auto-Play to automatically execute a selected number of spins with pre-set stop-loss and win limit safeguards.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Tips & Strategies */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-slate-800 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            Smart Strategies &amp; Tips for <span className="text-gold-gradient">Slot Players</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaBolt /> Always Inspect the Paytable First
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Before hitting spin, open the in-game information menu (the &quot;i&quot; icon) to review symbol multiplier values and examine how free spins or bonus rounds are unlocked.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaShieldAlt /> Divide Your Session Bankroll
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                A smart rule of thumb is sizing your spin wagers to allow at least 100 to 150 spins per session. This provides sufficient room to weather dry runs and unlock lucrative bonus rounds.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaGift /> Take Advantage of Deposit Bonuses
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Milwin grants generous deposit coins and daily login perks. Utilizing bonus credits increases your total spin volume without consuming additional personal deposited cash.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaCheckCircle /> Lock in Big Wins Immediately
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                When you trigger a major jackpot or high multiplier bonus, cash out a significant portion of your winnings immediately rather than recycling all profits back into the reels.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Deposit and Withdrawal Note */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0b0f19] border border-amber-500/30 shadow-2xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl shrink-0">
              <FaWallet />
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
              Fast Deposits &amp; Cashouts for <span className="text-gold-gradient">Slot Spinners</span>
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Ready to spin for real rewards? Milwin makes payments quick and transparent for all Pakistani gamers. You can deposit starting from only <strong>Rs. 100 on JazzCash</strong> or <strong>Rs. 200 on EasyPaisa</strong>, with credits appearing in your wallet instantly within two to three minutes. Whenever you hit a winning payout and reach the modest minimum threshold of <strong>Rs. 300</strong>, you can request a cashout. Withdrawals are processed swiftly in just <strong>5 to 15 minutes</strong> directly to your mobile account with zero fees.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5"><FaCheckCircle className="text-emerald-400" /> Min Deposit: Rs. 100 (JazzCash) / Rs. 200 (EasyPaisa)</span>
            <span className="flex items-center gap-1.5"><FaCheckCircle className="text-emerald-400" /> Min Cashout: Rs. 300</span>
            <span className="flex items-center gap-1.5"><FaCheckCircle className="text-emerald-400" /> Speed: 5-15 Min Processing</span>
          </div>
        </div>

        {/* Section 6: Internal Links & Related Games */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#131927] to-[#0a0d14] border border-amber-500/20 space-y-6 text-center">
          <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
            Explore More Top Games on <span className="text-gold-gradient">Milwin</span>
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto">
            Expand your entertainment beyond slot reels. Test your card strategy or spin the classic European roulette wheel:
          </p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-2">
            <Link
              href="/download"
              className="p-4 rounded-2xl bg-[#0d121d] border border-amber-500/30 hover:border-amber-400 text-white font-bold text-sm transition-all hover:scale-105 flex flex-col items-center justify-center gap-1 shadow-lg"
            >
              <FaDownload className="text-amber-400 text-lg mb-1" />
              <span>Download Milwin APK</span>
              <span className="text-[10px] text-slate-400 font-normal">Get Latest Version V 6.9.116</span>
            </Link>

            <Link
              href="/games/teen-patti"
              className="p-4 rounded-2xl bg-[#0d121d] border border-slate-800 hover:border-amber-500/50 text-white font-bold text-sm transition-all hover:scale-105 flex flex-col items-center justify-center gap-1 shadow-lg"
            >
              <FaCoins className="text-amber-400 text-lg mb-1" />
              <span>Teen Patti on Milwin</span>
              <span className="text-[10px] text-slate-400 font-normal">3-Card Poker Rules &amp; Hand Ranks</span>
            </Link>

            <Link
              href="/games/roulette"
              className="p-4 rounded-2xl bg-[#0d121d] border border-slate-800 hover:border-amber-500/50 text-white font-bold text-sm transition-all hover:scale-105 flex flex-col items-center justify-center gap-1 shadow-lg"
            >
              <FaCoins className="text-amber-400 text-lg mb-1" />
              <span>Roulette on Milwin</span>
              <span className="text-[10px] text-slate-400 font-normal">Outside Bets &amp; Wheel Rules</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <Footer />
    </main>
  );
}
