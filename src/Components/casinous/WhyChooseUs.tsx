import Link from "next/link";
import { FaStar, FaGift, FaShieldAlt, FaBolt, FaWallet } from "react-icons/fa";
import styles from "./surface.module.css";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className={`${styles.whySurface} py-10 sm:py-12 lg:py-14 bg-[#0d121d] overflow-hidden`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-4">
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-wide">
            Why Players Choose <span className={styles.goldText}>Mil Win Game</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Discover why millions of Pakistani players trust Milwin for transparent real-money gaming and daily cash rewards.
          </p>
        </div>

        {/* Block 1: Why Milwin is Popular */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0a0d14] border border-amber-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 text-xl shrink-0">
              <FaStar />
            </div>
            <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
              Why Milwin Game is <span className={styles.goldText}>More Popular</span> than Other Casino Games?
            </h3>
          </div>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            Milwin Game is very popular because players can win real money and have fun at the same time. The app has many games like slots, card games, roulette, and color prediction, so players can play a lot of different games in one app. It is easy to use, safe, and fast to withdraw money. The app works well on all phones. Players also get daily rewards, exciting games, and can invite friends to earn more, which makes Mil Win Game everyone&apos;s favorite.
          </p>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            Unlike traditional gaming apps with confusing terms, Milwin provides direct access to verified earnings with full local wallet compatibility. You can start playing immediately with instant bonus coins and enjoy competitive multiplayer tables around the clock.
          </p>
          <Link
            href="/about"
            className="inline-flex px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-all shadow-md shadow-amber-500/20"
          >
            Learn More About Us
          </Link>
        </div>

        {/* Block 2: Daily Login Bonus */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0a0d14] border border-amber-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 text-xl shrink-0">
              <FaGift />
            </div>
            <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
              Daily Login Bonus in <span className={styles.goldText}>Milwin Game APK</span>
            </h3>
          </div>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            Milwin Game app gives players many bonuses. When you join the game, you get a welcome bonus. If you make an account, you get a registration bonus. Open the app every day to get a daily login bonus. When you deposit money the first time, you get extra coins.
          </p>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            Active members can also participate in seasonal tournament leaderboards and weekly lucky draws. Inviting friends using your personal referral link earns you continuous affiliate commissions on their active gameplay, creating multiple income streams inside a single mobile application.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/register"
              className="inline-flex px-5 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold text-sm transition-all shadow-md shadow-emerald-500/20 text-center justify-center"
            >
              Register Now to Get Bonus
            </Link>
            <Link
              href="/deposit"
              className="inline-flex px-5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm transition-all shadow-md shadow-cyan-500/20 text-center justify-center"
            >
              Deposit & Get Extra Coins
            </Link>
          </div>
        </div>

        {/* Block 3: Certified Fairness & Fast Local Banking */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0a0d14] border border-amber-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-xl shrink-0">
              <FaShieldAlt />
            </div>
            <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
              Fair Gaming Standards &amp; <span className={styles.goldText}>Fast Local Payouts</span>
            </h3>
          </div>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            Safety and financial transparency are core commitments at Milwin. Every game is tested for fair return-to-player (RTP) percentages, ensuring that players receive an authentic, unmanipulated casino experience. Payouts are handled quickly without unnecessary red tape or hidden deduction charges.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-[#111622] border border-slate-800 space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <FaBolt /> 5-15 Min Cashouts
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Direct transfers into JazzCash or EasyPaisa with zero withdrawal fees.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#111622] border border-slate-800 space-y-1">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase">
                <FaWallet /> Starting from Rs. 100
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Affordable entry limits designed for casual players and high rollers alike.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#111622] border border-slate-800 space-y-1">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase">
                <FaShieldAlt /> 256-Bit SSL Protection
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Bank-level data security shielding your transactions and user credentials.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
