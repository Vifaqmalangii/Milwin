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

export default function TeenPattiPage() {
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
            Pakistan&apos;s #1 Online Card Game
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-white leading-tight tracking-tight">
            Teen Patti on <span className="text-gold-gradient">Milwin Game</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Experience the thrill of authentic 3-card poker with thousands of live players across Pakistan. Play traditional Teen Patti tables, compete for real cash pots, and enjoy instant mobile wallet payouts.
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
              Create Free Account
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
              How Teen Patti Works on <span className="text-gold-gradient">Milwin Game</span>
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Teen Patti, often referred to as Indian Poker or Flush, is South Asia&apos;s most celebrated three-card multiplayer game. In Milwin Game, participants sit around virtual tables hosting anywhere from two to six players. A standard 52-card deck without jokers is shuffled using certified random number generation (RNG) protocols to guarantee total fairness. Each player contributes a mandatory boot amount into the central pot before receiving three private cards dealt face-down.
          </p>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Action moves clockwise around the table as players choose to wager as a &quot;Blind&quot; player without looking at their cards, or as a &quot;Seen&quot; player after examining their hand. Bets continue until only two competitors remain for a showdown, or until all opponents fold, awarding the entire accumulated pot to the last standing hand.
          </p>
        </div>

        {/* Section 2: Hand Rankings Table */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-slate-800 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            Official Teen Patti <span className="text-gold-gradient">Hand Rankings</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            To make strategic betting decisions, every player must understand the exact ranking order of three-card hands from highest to lowest:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>1. Trail / Trio (Three of a Kind)</span>
                <span className="text-xs text-slate-400">Highest Rank</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Three cards of identical numerical rank. Three Aces (A-A-A) represent the absolute best hand in the game, followed by Kings (K-K-K) down to Twos (2-2-2).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>2. Pure Sequence (Straight Flush)</span>
                <span className="text-xs text-slate-400">Second Highest</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Three consecutive cards sharing the exact same suit. The strongest combination is A-2-3 of the same suit, followed by A-K-Q, K-Q-J, and down to 4-3-2.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>3. Normal Sequence (Straight)</span>
                <span className="text-xs text-slate-400">Consecutive Ranks</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Three cards in consecutive numerical sequence but belonging to differing suits (for example, 9♠-8♥-7♦). A-2-3 is the highest regular sequence.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>4. Color / Flush</span>
                <span className="text-xs text-slate-400">Matching Suit</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Three non-consecutive cards sharing identical suits (for example, K♠-9♠-2♠). When two players hold flushes, the highest individual card determines the winner.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>5. Pair (Two of a Kind)</span>
                <span className="text-xs text-slate-400">Two Equal Cards</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Two cards carrying identical numerical rank combined with one unrelated kicker card (such as Q♥-Q♦-5♠). The player holding the higher pair wins.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-amber-400 font-bold text-sm">
                <span>6. High Card</span>
                <span className="text-xs text-slate-400">Lowest Rank</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                A hand containing three mismatched cards belonging to differing suits without sequences or pairs. Hands are judged purely by the single highest card held.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: How to Play on Milwin APK */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0d121d] border border-amber-500/20 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            How to Play Teen Patti on the <span className="text-gold-gradient">Milwin APK</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Playing Teen Patti online on Milwin is designed for intuitive mobile touchscreens. Here is the step-by-step game progression:
          </p>
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">1</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Select Your Table Limit</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Open the Milwin lobby, tap Cards, and select Teen Patti. Choose from micro-stake tables designed for beginners or high-roller VIP suites based on your preferred boot amount.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">2</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Blind vs. Seen Betting Decision</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Playing Blind costs half the bet amount of a Seen player. When you tap &quot;See Cards&quot;, your bet requirement doubles, but you gain full visibility of your hand strength.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-2xl bg-[#111622] border border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">3</span>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-base">Sideshow &amp; Showdown</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  If two Seen players sit adjacently, one may request a &quot;Sideshow&quot; to privately compare hands, eliminating the weaker cardholder. When two players remain, either can request a &quot;Show&quot; to reveal cards and claim the pot.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Tips & Strategies */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-slate-800 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            Proven Tips &amp; Strategies to <span className="text-gold-gradient">Win More Often</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaBolt /> Master the Blind Play
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Playing blind for the initial two rounds keeps your stake cheap while putting psychological pressure on seen players who must wager double your chip amount to stay in the hand.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaShieldAlt /> Set Strict Bankroll Ceilings
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Never risk more than 5% of your total app balance on a single Teen Patti round. This disciplined approach cushions against temporary cold streaks and lets your skill prevail over time.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaCheckCircle /> Fold Mediocre Hands Early
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Holding low high cards (like Jack-high) when several opponents are raising usually leads to heavy chip losses. Discard weak hands immediately to conserve funds for prime cards.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                <FaDice /> Observe Opponent Betting Rhythms
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Watch how table rivals play their cards. Aggressive competitors who raise continuously on weak pairs can be counter-trapped when you hold powerful trails or pure sequences.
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
              Fast Deposits &amp; Cashouts for <span className="text-gold-gradient">Teen Patti Players</span>
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Funding your Teen Patti wallet is completely hassle-free on Milwin. You can deposit starting at just <strong>Rs. 100 via JazzCash</strong> or <strong>Rs. 200 via EasyPaisa</strong>, with funds arriving in your account within two to three minutes. When you hit a winning streak and decide to cash out your winnings, submit a withdrawal request starting from <strong>Rs. 300</strong>. Payouts are sent directly to your registered JazzCash or EasyPaisa account in just <strong>5 to 15 minutes</strong> with zero deduction fees.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5"><FaCheckCircle className="text-emerald-400" /> Min Deposit: Rs. 100 (JazzCash) / Rs. 200 (EasyPaisa)</span>
            <span className="flex items-center gap-1.5"><FaCheckCircle className="text-emerald-400" /> Min Withdrawal: Rs. 300</span>
            <span className="flex items-center gap-1.5"><FaCheckCircle className="text-emerald-400" /> Speed: 5-15 Min Processing</span>
          </div>
        </div>

        {/* Section 6: Internal Links & Related Games */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#131927] to-[#0a0d14] border border-amber-500/20 space-y-6 text-center">
          <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
            Explore More Real-Money Games on <span className="text-gold-gradient">Milwin</span>
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto">
            Looking for a change of pace from card tables? Check out our high-payout slots or classic European roulette:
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
              href="/games/slots"
              className="p-4 rounded-2xl bg-[#0d121d] border border-slate-800 hover:border-amber-500/50 text-white font-bold text-sm transition-all hover:scale-105 flex flex-col items-center justify-center gap-1 shadow-lg"
            >
              <FaDice className="text-amber-400 text-lg mb-1" />
              <span>Online Slots on Milwin</span>
              <span className="text-[10px] text-slate-400 font-normal">Read Slot Paylines &amp; RTP</span>
            </Link>

            <Link
              href="/games/roulette"
              className="p-4 rounded-2xl bg-[#0d121d] border border-slate-800 hover:border-amber-500/50 text-white font-bold text-sm transition-all hover:scale-105 flex flex-col items-center justify-center gap-1 shadow-lg"
            >
              <FaDice className="text-amber-400 text-lg mb-1" />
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
