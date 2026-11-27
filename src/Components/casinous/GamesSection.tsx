"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { type GameDetails } from "./GameModal";
import {
  FaGamepad,
  FaRocket,
  FaDesktop,
  FaBolt,
  FaCoins,
  FaCheckCircle,
  FaMobileAlt,
  FaUniversity,
  FaClock,
  FaShieldAlt,
  FaWallet,
  FaInfoCircle,
  FaDownload,
  FaUserCheck,
  FaArrowRight,
} from "react-icons/fa";

const GameSlideshow = dynamic(() => import("./GameSlideshow"), {
  ssr: false,
  loading: () => <div className="h-[440px] rounded-2xl border border-amber-500/20 bg-[#0d121d]" />,
});

const gamesData: GameDetails[] = [
  {
    id: "teen-patti",
    title: "Teen Patti",
    category: "Cards",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/Teen%20patti.webp",
  },
  {
    id: "poker",
    title: "Poker",
    category: "Cards",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/Poker.webp",
  },
  {
    id: "slots",
    title: "Slots",
    category: "Slots",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/slots.webp",
  },
  {
    id: "roulette",
    title: "Roulette",
    category: "Roulette",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/roulette.webp",
  },
  {
    id: "aviator",
    title: "Aviator",
    category: "Crash",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/aviator.webp",
  },
  {
    id: "dragon-tiger",
    title: "Dragon Tiger",
    category: "Cards",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/Dragon%20Tiger.webp",
  },
  {
    id: "crash-game",
    title: "Crash Game",
    category: "Crash",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/crash%20Game.webp",
  },
  {
    id: "fishing-game",
    title: "Fishing Game",
    category: "Arcade",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/Fishing%20Game.webp",
  },
  {
    id: "lucky-wheel",
    title: "Lucky Wheel",
    category: "Roulette",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/Lucky%20Wheel.webp",
  },
  {
    id: "color-prediction",
    title: "Color Prediction",
    category: "Number",
    investLimit: "$5.00 - $500",
    image: "/top-game-images-1/color%20prediction.webp",
  },
];

export default function GamesSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Cards", "Slots", "Roulette", "Crash", "Arcade", "Number"];

  const filteredGames =
    activeCategory === "All"
      ? gamesData
      : gamesData.filter((g) => g.category === activeCategory);

  return (
    <section id="games" className="py-10 sm:py-12 lg:py-14 bg-[#0a0d14] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* What is Milwin Game Section */}
        <div className="max-w-4xl mx-auto mb-10 sm:mb-12 text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-wide">
            What is <span className="text-gold-gradient">Milwin Game</span> in Pakistan?
          </h2>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            Milwin app is a digital platform where players can play many games and earn real cash. It is a platform made for people who want entertainment and income together. Players can enjoy games like slots, Teen Patti, Ludo Cash, fishing, and many more in one app. It also offers 24/7 support, so players can get help anytime if they face any problem.
          </p>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            Nowadays, the game has become very popular because of its latest version. It gives players an excellent and exciting experience, with new features, smooth gameplay, and amazing rewards that make playing more fun and enjoyable. The game also offers an excellent platform where users can easily improve their gaming skills and start betting with friends worldwide.
          </p>
        </div>

        {/* Game Screenshots Slideshow */}
        <div className="max-w-5xl mx-auto mb-10 sm:mb-12">
          <div className="text-center mb-6 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Inside the App</span>
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
              Game <span className="text-gold-gradient">Screenshots</span>
            </h3>
          </div>
          <GameSlideshow />
        </div>

        {/* Key Features Container */}
        <div className="max-w-5xl mx-auto mb-10 sm:mb-12 p-6 sm:p-8 rounded-2xl bg-[#0d121d] border border-amber-500/20 shadow-xl shadow-amber-500/5 space-y-6 sm:space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
              Key Features of <span className="text-gold-gradient">Milwin Game APK</span> Latest Version
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 text-lg">
                <FaRocket />
              </div>
              <h4 className="text-base font-bold text-white uppercase">Smooth Gameplay</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                It is very smooth to play, and the game does not stop or slow down. Players can enjoy it all the time. Spinning slots, playing cards, or placing bets is very easy, so everyone can have fun without getting upset. Both beginners and experienced players can enjoy the game. The smooth gameplay makes it exciting and fun for many hours.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-lg">
                <FaDesktop />
              </div>
              <h4 className="text-base font-bold text-white uppercase">High-Quality Graphics</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                The game has very good graphics. The pictures and colors look real and bright. Everything in the game is clear and easy to see. The game looks fun and exciting because of its graphics. Players enjoy the game more when it looks nice.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 text-lg">
                <FaGamepad />
              </div>
              <h4 className="text-base font-bold text-white uppercase">Variety of Different Games</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Milwin has many different games. Players can play slots, card games, and more. There is always something new to try. This keeps the game fun and interesting. Everyone can find a game they like.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#131927] border border-slate-800 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-lg">
                <FaBolt />
              </div>
              <h4 className="text-base font-bold text-white uppercase">Fast Withdrawal System</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                The game offers a fast and easy withdrawal system for players. Users can withdraw their earnings quickly through Jazz Cash or Easy Paisa. Most payments are processed within minutes, making it safe and reliable.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#131927] border border-slate-800 space-y-2 sm:col-span-2 lg:col-span-2">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 text-lg">
                <FaCoins />
              </div>
              <h4 className="text-base font-bold text-white uppercase">Real Money Earning</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Earning real money is the dream of every gamer. So, this app allows players to earn real money by playing different games and winning rounds. Users can easily convert their game rewards into real cash. This feature makes the game more exciting and rewarding for players.
              </p>
            </div>
          </div>

          {/* Additional Features List */}
          <div className="pt-6 border-t border-slate-800/80 space-y-4">
            <h4 className="text-lg font-bold text-white uppercase text-center sm:text-left">
              Additional Features of <span className="text-amber-400">Mil Win Game</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                "Free trial games",
                "Instant deposit system",
                "Special event bonuses",
                "Updated version",
                "Free for everyone",
                "Works on slow internet",
                "Online platform",
                "Safe and secure",
                "Ad-free",
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-xs font-semibold text-slate-200 p-2.5 rounded-lg bg-[#131927]/60 border border-slate-800/60">
                  <FaCheckCircle className="text-amber-400 shrink-0 text-sm" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div id="top-games" className="text-center max-w-2xl mx-auto mb-12 space-y-3 scroll-mt-28">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-wide">
            Top 10 Games in <span className="text-gold-gradient">Mil Win APK</span>
          </h2>
        </div>

        {/* Games Grid - 5 Cards per row (Left to Right 5, then 5 = 10 games) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 max-w-6xl mx-auto mb-16 sm:mb-24">
          {filteredGames.map((game) => {
            const gameLink =
              game.id === "teen-patti"
                ? "/games/teen-patti"
                : game.id === "slots"
                ? "/games/slots"
                : game.id === "roulette"
                ? "/games/roulette"
                : null;

            const cardInner = (
              <>
                {/* Card Thumbnail */}
                <div className="relative w-full aspect-[4/3] bg-[#0d121d] overflow-hidden">
                  <Image
                    src={game.image}
                    alt={game.title}
                    width={320}
                    height={240}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    loading="lazy"
                    quality={60}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {gameLink && (
                    <span className="absolute bottom-1.5 right-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/80 text-amber-400 border border-amber-500/30">
                      Play Now
                    </span>
                  )}
                </div>

                {/* Card Body Content */}
                <div className="p-2 sm:p-3 text-center bg-[#131927]">
                  <h3 className="text-[11px] sm:text-xs lg:text-sm font-bold text-white truncate group-hover:text-amber-400 transition-colors">
                    {game.title}
                  </h3>
                </div>
              </>
            );

            return gameLink ? (
              <Link
                key={game.id}
                href={gameLink}
                className="group overflow-hidden rounded-xl bg-[#131927] border border-slate-800 hover:border-amber-500/50 flex flex-col transition-all cursor-pointer shadow-md hover:shadow-amber-500/10"
              >
                {cardInner}
              </Link>
            ) : (
              <div
                key={game.id}
                className="overflow-hidden rounded-xl bg-[#131927] border border-slate-800 flex flex-col"
              >
                {cardInner}
              </div>
            );
          })}
        </div>

        {/* Detailed Breakdown of Top 10 Games */}
        <div className="max-w-6xl mx-auto mb-16 sm:mb-20 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Rules & Strategy Guide
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-wide">
              Detailed Guide to the <span className="text-gold-gradient">Top 10 Games</span>
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm">
              Discover how each popular game works and key insights you should know before placing real money wagers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {/* 1. Teen Patti */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">1</span>
                  Teen Patti
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Card Classic
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> Players receive three face-down cards and bet on having the highest hand ranking according to traditional 3-card poker rules, such as a Trail (three of a kind), Pure Sequence, or Color flush.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Learn the difference between playing Blind versus Seen cards to protect your chip stack, and never chase weak hands when opponents make aggressive raises.
              </p>
              <div className="pt-1">
                <Link
                  href="/games/teen-patti"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Read Full Teen Patti Guide &amp; Play <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </div>

            {/* 2. Poker */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">2</span>
                  Poker (Texas Hold&apos;em)
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Skill & Strategy
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> In Texas Hold&apos;em poker, each participant is dealt two private hole cards, combined with five shared community cards, to create the best possible five-card combination across multiple betting rounds.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Table position is critical in poker; always pay attention to pot odds and opponent bet sizing instead of relying purely on lucky cards.
              </p>
            </div>

            {/* 3. Slots */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">3</span>
                  Video Slots
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Instant Jackpot
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> Video slots feature rotating reels filled with vibrant themed symbols; hitting matching patterns along designated paylines triggers immediate cash payouts, bonus mini-games, and free spin rounds.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Review the slot paytable beforehand to understand high-paying symbols and volatility, and set a fixed spin budget so you can trigger bonus multiplier rounds comfortably.
              </p>
              <div className="pt-1">
                <Link
                  href="/games/slots"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Read Full Slots Guide &amp; Play <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </div>

            {/* 4. Roulette */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">4</span>
                  European Roulette
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Table Classic
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> A roulette ball spins around a numbered wheel featuring 37 pockets numbered 0 through 36; players place bets on single numbers, groups, colors (Red/Black), or parity (Odd/Even).
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Outside bets such as Red/Black and Even/Odd offer nearly a 50% win rate, making them ideal for steady bankroll management compared to riskier straight-up single numbers.
              </p>
              <div className="pt-1">
                <Link
                  href="/games/roulette"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Read Full Roulette Guide &amp; Play <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </div>

            {/* 5. Aviator */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">5</span>
                  Aviator
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Crash Multiplier
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> An animated airplane takes flight as a multiplier counter climbs upwards from 1.00x; players must hit Cash Out before the plane flies away to secure their multiplied winnings.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> The flight crash point is generated randomly by provably fair algorithms; setting an automated cash-out multiplier (such as 1.40x to 1.80x) helps generate steady, reliable gains.
              </p>
            </div>

            {/* 6. Dragon Tiger */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">6</span>
                  Dragon Tiger
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Fast Baccarat
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> In this ultra-fast 2-card showdown, one card is dealt to the Dragon box and one to the Tiger box; whichever side receives the higher rank card wins the round immediately.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> King is the highest card while Ace counts as lowest; betting consistently on Dragon or Tiger carries a low house margin, while Tie bets offer higher payouts with greater variance.
              </p>
            </div>

            {/* 7. Crash Game */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">7</span>
                  Crash Game
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  High Multiplier
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> A rising graphical curve displays an exponential multiplier that ticks upward in real-time; players wager funds and must pull out their earnings prior to the sudden crash event.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Greed is the biggest pitfall in Crash; successful players utilize dual betting features where one bet secures initial stake at low multipliers and the second rides for higher profit.
              </p>
            </div>

            {/* 8. Fishing Game */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">8</span>
                  Fishing Arcade
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Interactive Action
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> Players operate high-tech underwater cannons to shoot a variety of swimming sea creatures, earning coin rewards directly proportional to each target&apos;s difficulty and rarity.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Adjust your bullet cannon strength based on your wallet balance; shooting small fish schools builds consistent coins before teaming up against high-value golden boss creatures.
              </p>
            </div>

            {/* 9. Lucky Wheel */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">9</span>
                  Lucky Wheel
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Wheel of Fortune
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> Players spin a colorful prize wheel segmented into different multipliers, special jackpot prizes, and coin packages, collecting the reward wherever the pointer stops.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Log into the app daily to claim free complimentary wheel spin vouchers, allowing you to build real coin balance without staking personal deposit funds.
              </p>
            </div>

            {/* 10. Color Prediction */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0d121d] border border-amber-500/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-black">10</span>
                  Color Prediction
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Fast Guess
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-amber-400">How it works:</strong> A countdown clock runs every minute; players select between Red, Green, or Violet, and winning colors multiply the wagered amount automatically upon reveal.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">What to know before playing:</strong> Observe historical result patterns on the live statistics bar, avoid increasing bet sizes drastically after a lost round, and play with strict session stop-loss limits.
              </p>
            </div>
          </div>
        </div>

        {/* How to Download & How to Use Sections */}
        <div className="max-w-5xl mx-auto pt-8 sm:pt-12 space-y-12">
          {/* How to Download Milwin APK */}
          <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-amber-500/20 shadow-xl space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Step-by-Step Installation</span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
                How to Download <span className="text-gold-gradient">Milwin APK on Android</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Installing the official Milwin Game APK on your Android smartphone is fast, simple, and 100% safe. Follow these four straightforward steps to install the latest version without errors:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#111622] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-xs flex items-center justify-center">1</span>
                  Download Official APK
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Tap the primary <strong>DOWNLOAD APK</strong> button on this official portal. The latest installer file (Milwin APK Latest Version v6.9.116) will immediately start downloading to your device storage.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111622] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-xs flex items-center justify-center">2</span>
                  Allow Unknown Sources
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Open your Android phone <strong>Settings → Security or Privacy</strong>. Enable the permission toggle for <em>Install apps from unknown sources</em> for your browser (Chrome or Samsung Internet).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111622] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-xs flex items-center justify-center">3</span>
                  Complete Installation
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Locate the downloaded `.apk` file in your phone Downloads folder or notification bar. Tap on the file and press <strong>Install</strong>. The package will finish setting up in under 10 seconds.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111622] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-xs flex items-center justify-center">4</span>
                  Launch & Register
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Tap <strong>Open</strong> to start the game app. Register your mobile number to instantly claim your free welcome bonus and access more than 100 thrilling casino and card games.
                </p>
              </div>
            </div>
          </div>

          {/* How to Use the Mil Win Game App to Earn Real Money */}
          <div className="p-6 sm:p-10 rounded-3xl bg-[#0a0d14] border border-amber-500/20 shadow-xl space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Player Beginner Guide</span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
                How to Use the <span className="text-gold-gradient">Mil Win Game App</span> to Earn Real Money
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Whether you are brand new to online card games or an experienced real-cash player, using Milwin is designed to be effortless. Here is the complete gameplay lifecycle:
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Download and Install the Official Application",
                  desc: "Start by saving the official APK from our secure website onto your Android phone. Always verify that you are downloading from the official portal (milwingames.pk) to ensure maximum safety and avoid modified third-party packages.",
                },
                {
                  title: "Create Your Player Account & Verify Number",
                  desc: "Open the application and select Sign Up. Provide your active Pakistani mobile phone number and set an account password. Enter the one-time OTP SMS confirmation code to activate your wallet and instantly receive your welcome bonus.",
                },
                {
                  title: "Collect Daily Login Rewards and Free Bonuses",
                  desc: "Every day you launch Milwin, you receive daily login chips, referral bonuses, and lucky wheel tokens. These complimentary credits enable beginners to practice games without risking their personal deposited balance.",
                },
                {
                  title: "Add Deposit Funds Using JazzCash or EasyPaisa",
                  desc: "When you want to compete for larger real-money payouts, visit the in-app wallet. Deposit funds securely starting from just Rs. 100 with JazzCash or Rs. 200 with EasyPaisa. Balance updates in your account within two to three minutes.",
                },
                {
                  title: "Select Your Preferred Game Mode from the Lobby",
                  desc: "Navigate through the organized lobby categories: Cards, Slots, Roulette, Crash, or Arcade. Start with games you understand well, such as Teen Patti or Color Prediction, where simple decisions determine payouts.",
                },
                {
                  title: "Play Responsibly and Accumulate Winnings",
                  desc: "Practice disciplined bankroll management during every session. Set target win goals and stop-loss limits. All your game round earnings and bonus multipliers are added to your available withdrawable balance in real-time.",
                },
                {
                  title: "Request Fast Cashouts to Your Mobile Account",
                  desc: "Whenever your balance reaches the minimum threshold of Rs. 300, head to the Withdraw section. Enter your JazzCash or EasyPaisa details; all payouts are processed with zero fees in just 5 to 15 minutes.",
                },
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 rounded-xl bg-[#131927]/60 border border-slate-800/80 hover:border-amber-500/30 transition-all">
                  <span className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-bold text-white uppercase">{step.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Deposit & Withdrawal Summary (Real Site Figures) */}
          <div className="p-6 sm:p-10 rounded-3xl bg-[#0b0f19] border border-amber-500/25 shadow-2xl space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Safe & Transparent Payments
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-wide">
                Deposit &amp; Withdrawal <span className="text-gold-gradient">Summary &amp; Limits</span>
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm">
                Milwin operates a verified, real-time banking infrastructure tailored for Pakistani players with zero transaction fees.
              </p>
            </div>

            {/* Payment Method Comparison Cards */}
            <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
              {/* JazzCash Deposit */}
              <div className="p-5 rounded-2xl bg-[#111622] border border-red-500/30 hover:border-red-500/60 transition-all space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FaMobileAlt className="text-red-500 text-2xl" />
                    <h4 className="text-base font-bold text-white">JazzCash Deposit</h4>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40">
                    Most Popular
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Minimum Deposit:</span>
                    <strong className="text-white">Rs. 100</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Maximum Limit:</span>
                    <strong className="text-white">Rs. 50,000</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Processing Time:</span>
                    <strong className="text-emerald-400">Under 2 Minutes</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Service Fee:</span>
                    <strong className="text-emerald-400">0% (Free)</strong>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Pay directly through your JazzCash app or dial *786# to transfer securely with your personal MPIN.
                </p>
              </div>

              {/* EasyPaisa Deposit */}
              <div className="p-5 rounded-2xl bg-[#111622] border border-emerald-500/30 hover:border-emerald-500/60 transition-all space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FaMobileAlt className="text-emerald-400 text-2xl" />
                    <h4 className="text-base font-bold text-white">EasyPaisa Deposit</h4>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                    Instant Pay
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Minimum Deposit:</span>
                    <strong className="text-white">Rs. 200</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Maximum Limit:</span>
                    <strong className="text-white">Rs. 25,000</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Processing Time:</span>
                    <strong className="text-emerald-400">Under 3 Minutes</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Service Fee:</span>
                    <strong className="text-emerald-400">0% (Free)</strong>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Transfer funds in seconds from any EasyPaisa mobile account or visit an authorized retail agent.
                </p>
              </div>

              {/* Fast Cash Withdrawals */}
              <div className="p-5 rounded-2xl bg-[#111622] border border-cyan-500/30 hover:border-cyan-500/60 transition-all space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FaWallet className="text-cyan-400 text-2xl" />
                    <h4 className="text-base font-bold text-white">Fast Withdrawal</h4>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                    5-15 Minutes
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Minimum Cashout:</span>
                    <strong className="text-white">Rs. 300</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Supported Methods:</span>
                    <strong className="text-white">JazzCash / EasyPaisa</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Processing Speed:</span>
                    <strong className="text-cyan-300">5 – 15 Minutes</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Withdrawal Fee:</span>
                    <strong className="text-emerald-400">Rs. 0 (Zero Fees)</strong>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  All requests are processed swiftly into your verified mobile wallet with complete financial transparency.
                </p>
              </div>
            </div>

            {/* Informational Payment Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#111622] border border-slate-800 space-y-1.5">
                <h5 className="text-xs font-bold text-white uppercase flex items-center gap-2">
                  <FaShieldAlt className="text-emerald-400 text-sm" /> Transaction Security &amp; Encryption
                </h5>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every deposit and withdrawal is protected by multi-layer bank-grade SSL encryption protocols. Your mobile credentials and sensitive transaction data are never exposed or shared with third parties.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111622] border border-slate-800 space-y-1.5">
                <h5 className="text-xs font-bold text-white uppercase flex items-center gap-2">
                  <FaClock className="text-amber-400 text-sm" /> 24/7 Dedicated Payment Assistance
                </h5>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our live support team operates round the clock to monitor payouts. In the rare event of mobile network delays, customer agents resolve queries immediately with your transaction ID reference.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links Section - Internal Navigation */}
        <div className="max-w-4xl mx-auto mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0d121d] to-[#0a0d14] border border-amber-500/20 shadow-xl">
          <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide mb-6 text-center">
            Ready to Start <span className="text-gold-gradient">Playing?</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/download" className="px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-extrabold uppercase text-sm transition-all shadow-md shadow-amber-500/20 text-center">
              Download APK
            </Link>
            <Link href="/register" className="px-5 py-3 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold uppercase text-sm transition-all shadow-md shadow-emerald-500/20 text-center">
              Create Account
            </Link>
            <Link href="/deposit" className="px-5 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold uppercase text-sm transition-all shadow-md shadow-cyan-500/20 text-center">
              Deposit Money
            </Link>
            <Link href="/blog" className="px-5 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-extrabold uppercase text-sm transition-all shadow-md shadow-purple-600/20 text-center">
              Game Guides
            </Link>
          </div>
        </div>
      </div>


    </section>
  );
}
