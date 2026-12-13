import Image from "next/image";
import Link from "next/link";
import { FaArrowDown, FaUserPlus, FaSignInAlt } from "react-icons/fa";

interface HeroBannerProps {
  onOpenAuth?: (mode: "signin" | "signup") => void;
}

export default function HeroBanner({ onOpenAuth }: HeroBannerProps = {}) {

  return (
    <section id="home" className="relative flex items-center justify-center py-10 sm:py-12 lg:py-16 overflow-hidden">
      {/* Background Image with Dark Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/herobg.webp"
          alt="Milwin Hero Background"
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-center"
        />
        {/* Gradient overlays to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0d14]/90 via-[#0a0d14]/75 to-[#0a0d14]"></div>
        <div className="absolute inset-0 bg-[#0a0d14]/40"></div>
      </div>

      {/* Glow Effects Backdrop */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <div className="space-y-6">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-tight tracking-tight text-white drop-shadow-lg">
            Milwin <span className="text-gold-gradient">Game Download</span> Official App Latest v6.9.116 For Android
          </h1>

          {/* Subheading */}
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto font-medium drop-shadow">
            Download Milwin APK latest version for Android. Play 100+ Games, earn real cash, and enjoy fast withdrawals with easy use.
          </p>

          {/* CTA Buttons: Register Now (Left), Download APK (Center), Login Now (Right) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
            {/* Register Now (Left) */}
            <a
              href="http://www.5555pk19.com/?r=cns4813"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white text-sm sm:text-base lg:text-lg font-extrabold uppercase tracking-wider shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95 min-h-[48px] w-full sm:w-auto"
            >
              <FaUserPlus className="text-base sm:text-lg" /> Register Now
            </a>

            {/* Download APK (Center) */}
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 lg:px-12 py-3.5 sm:py-4 rounded-full btn-gold text-base sm:text-lg font-extrabold uppercase tracking-wider shadow-2xl shadow-amber-500/40 transition-all hover:scale-105 active:scale-95 min-h-[48px] w-full sm:w-auto"
            >
              <FaArrowDown className="text-lg sm:text-xl" /> DOWNLOAD APK
            </Link>

            {/* Login Now (Right) */}
            <a
              href="http://www.5555pk19.com/?r=cns4813"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm sm:text-base lg:text-lg font-extrabold uppercase tracking-wider shadow-xl shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 min-h-[48px] w-full sm:w-auto"
            >
              <FaSignInAlt className="text-base sm:text-lg" /> Login Now
            </a>
          </div>

          {/* Download Info Spec Table */}
          <div className="max-w-3xl mx-auto pt-6">
            <div className="rounded-2xl bg-[#0d121d]/90 backdrop-blur-md border border-amber-500/25 overflow-hidden shadow-xl text-left">
              <div className="px-5 py-3 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                  Download Info
                </span>
                <span className="text-[11px] font-semibold text-emerald-400">
                  Official Verified APK
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-800/80">
                    <tr>
                      <th className="px-5 py-2.5 text-slate-400 font-semibold w-2/5">App Name</th>
                      <td className="px-5 py-2.5 text-white font-bold">Milwin Game</td>
                    </tr>
                    <tr>
                      <th className="px-5 py-2.5 text-slate-400 font-semibold">Latest Version</th>
                      <td className="px-5 py-2.5 text-amber-400 font-bold">v6.9.116</td>
                    </tr>
                    <tr>
                      <th className="px-5 py-2.5 text-slate-400 font-semibold">Size</th>
                      <td className="px-5 py-2.5 text-white font-medium">32.4 MB</td>
                    </tr>
                    <tr>
                      <th className="px-5 py-2.5 text-slate-400 font-semibold">Requirements</th>
                      <td className="px-5 py-2.5 text-white font-medium">Android 6.0+</td>
                    </tr>
                    <tr>
                      <th className="px-5 py-2.5 text-slate-400 font-semibold">Payment Methods</th>
                      <td className="px-5 py-2.5 text-white font-medium">JazzCash / Easypaisa / Bank Transfer</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
