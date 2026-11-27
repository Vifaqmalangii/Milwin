"use client";

import Link from "next/link";
import Navbar from "@/Components/casinous/Navbar";
import Footer from "@/Components/casinous/Footer";
import Breadcrumb from "@/Components/Breadcrumb";
import {
  FaDice,
  FaShieldAlt,
  FaMobileAlt,
  FaBolt,
  FaCheckCircle,
  FaArrowRight,
  FaDownload,
  FaWallet,
} from "react-icons/fa";

export default function RoulettePage() {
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
            Classic European Wheel Action
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-white leading-tight tracking-tight">
            Roulette on <span className="text-gold-gradient">Milwin Game</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Step up to Pakistan&apos;s premier online roulette wheel. Place your chips on single numbers, split combinations, or classic outside bets with certified fair physics and instant mobile cashouts.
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
              Join Live Wheel Tables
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
              <FaDice />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
              How Roulette Works on <span className="text-gold-gradient">Milwin Game</span>
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Roulette is the world&apos;s most iconic casino table game, captivating players with its elegant spinning wheel and rich betting possibilities. On Milwin Game, players enjoy European Roulette, featuring a single zero (0) pocket alongside numbers 1 through 36. This single-zero setup provides a player-friendly house margin of just 2.70%, giving you significantly better statistical odds compared to American double-zero variants.
          </p>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            The gameplay is smooth and realistic: chips are placed across the digital betting grid covering numbers, colors, or column groupings. A virtual ivory ball is released around the spinning outer rim in the opposite direction of the wheel. When the ball settles into one of the 37 colored and numbered pockets, all winning wagers are calculated instantly and paid into your balance with zero delays.
          </p>
        </div>

        {/* Section 2: Inside vs Outside Bets */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-slate-800 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            Understanding Inside vs. <span className="text-gold-gradient">Outside Wagers</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            The roulette betting board is divided into two distinct sectors: high-payout Inside bets and balanced, low-risk Outside bets:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Straight-Up Bet (Inside)</span>
                <span className="text-xs text-emerald-400 font-semibold">35 to 1 Payout</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Placing your chip directly on any single individual number from 0 to 36. If the roulette ball lands on your exact chosen number, it awards the highest standard payout in the casino.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Split &amp; Street Bets (Inside)</span>
                <span className="text-xs text-emerald-400 font-semibold">17:1 / 11:1 Payout</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                A Split bet places chips on the line between two adjacent numbers (paying 17 to 1), while a Street bet covers an entire horizontal row of three consecutive numbers (paying 11 to 1).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Red or Black (Outside)</span>
                <span className="text-xs text-cyan-300 font-semibold">1 to 1 Even Money</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Betting on whether the winning pocket will be colored Red or Black. Covering 18 out of 37 potential pockets, this bet offers nearly a 48.6% probability of success.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Odd or Even / High or Low (Outside)</span>
                <span className="text-xs text-cyan-300 font-semibold">1 to 1 Even Money</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Wager on whether the ball lands on an Odd or Even number, or choose High (19-36) versus Low (1-18). Excellent for stable, disciplined session bankroll preservation.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5 sm:col-span-2">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>Dozens &amp; Columns (Outside)</span>
                <span className="text-xs text-amber-300 font-semibold">2 to 1 Payout</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Divide the table into three blocks of 12 numbers: 1st 12 (1-12), 2nd 12 (13-24), or 3rd 12 (25-36), or pick one of the three vertical columns. Winning bets double your stake with a 2 to 1 return.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: How to Play on Milwin APK */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0d121d] border border-amber-500/20 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            How to Play Roulette on the <span className="text-gold-gradient">Milwin APK</span>
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">1</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Select Your Chip Denomination</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Open Roulette from the Milwin lobby. Tap on the chip tray at the bottom of the screen to select your coin value, matching your planned wager size per round.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">2</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Place Chips on the Table Felt</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Touch the specific numbers, color boxes, or outside categories where you want to place your chips. You can mix both inside and outside wagers on the same round.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">3</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Trigger Spin &amp; Collect Winnings</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Tap Spin to set the wheel in motion. Once the ball rests in a winning slot, the app instantly highlights the result and credits your wallet automatically before the next round begins.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Tips & Strategies */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-slate-800 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            Roulette Tips &amp; <span className="text-gold-gradient">Winning Strategies</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaBolt /> Favor Outside Even-Money Bets
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                If you are building your initial bankroll, prioritize wagers on Red/Black, Even/Odd, or High/Low. These bets hit frequently and shield your chip stack from drastic variance.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaShieldAlt /> Avoid the Gambler&apos;s Fallacy
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Each roulette spin is completely independent. A streak of five consecutive Red results does not make Black &quot;due&quot; on the next spin. Stick to steady mathematical betting.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaCheckCircle /> Combine Columns and Dozens
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Covering two out of the three dozens gives you roughly a 64.8% chance of winning on every spin, providing consistent 2 to 1 payouts to steadily accumulate chips.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaDice /> Set Session Profit &amp; Loss Limits
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Decide in advance when to lock in profits. If you double your starting session chips, celebrate your win and withdraw your earnings to your mobile wallet.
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
              Fast Deposits &amp; Cashouts for <span className="text-gold-gradient">Roulette Players</span>
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Ready to test your roulette system? Milwin makes funding and cashouts seamless with Pakistan&apos;s most trusted mobile payment networks. You can start with a low minimum deposit of just <strong>Rs. 100 on JazzCash</strong> or <strong>Rs. 200 on EasyPaisa</strong>, with instant credit in under two to three minutes. Whenever you are ready to cash out your winnings, request a withdrawal starting from <strong>Rs. 300</strong>. Your payment will be delivered directly to your mobile account in just <strong>5 to 15 minutes</strong> with zero transaction fees.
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
            Broaden your gaming experience. Challenge live card players or spin our high-paying video slot reels:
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
              <FaDice className="text-amber-400 text-lg mb-1" />
              <span>Teen Patti on Milwin</span>
              <span className="text-[10px] text-slate-400 font-normal">3-Card Poker Rules &amp; Hand Ranks</span>
            </Link>

            <Link
              href="/games/slots"
              className="p-4 rounded-2xl bg-[#0d121d] border border-slate-800 hover:border-amber-500/50 text-white font-bold text-sm transition-all hover:scale-105 flex flex-col items-center justify-center gap-1 shadow-lg"
            >
              <FaDice className="text-amber-400 text-lg mb-1" />
              <span>Online Slots on Milwin</span>
              <span className="text-[10px] text-slate-400 font-normal">Read Slot Paylines &amp; RTP</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <Footer />
    </main>
  );
}
