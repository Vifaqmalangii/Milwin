"use client";

import { useState } from "react";
import Navbar from "@/Components/casinous/Navbar";
import Footer from "@/Components/casinous/Footer";
import AuthModal from "@/Components/casinous/AuthModal";
import ToastContainers from "@/Components/ToastContainer";
import Breadcrumb from "@/Components/Breadcrumb";
import { FaShieldAlt, FaLock, FaUser, FaSignInAlt, FaArrowRight } from "react-icons/fa";

export default function LoginPage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");

  const handleOpenAuth = (mode: "signin" | "signup") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#0a0d14] text-white">
      <ToastContainers />
      <Navbar onOpenAuth={handleOpenAuth} />
      
      <Breadcrumb />

      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-8 space-y-3">
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider inline-block">
            Login Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
            How to Login to <span className="text-amber-300">Milwin</span>
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Follow this guide to sign in safely and securely. Learn what details you need, how to use your credentials, and what to do if you need help.
          </p>
        </div>

        {/* Primary Login CTA Button */}
        <div className="flex justify-center mb-10">
          <a
            href="https://milslotsapp.com/?dl=5mn0y6"
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-blue-500/25 uppercase tracking-wider text-base flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 transition-all"
          >
            <FaSignInAlt className="text-lg" />
            Login Now
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="bg-[#111622] border border-amber-500/20 rounded-[32px] p-8 shadow-2xl space-y-6">
            <div className="rounded-3xl border border-slate-800/70 bg-[#0f1724] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-300 flex items-center justify-center text-xl">
                  <FaUser />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">How Login Works</p>
                  <h2 className="text-lg font-bold text-white">Sign In via Popup Modal or Inside the App</h2>
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-7">
                This page does not have an inline form. You can open the quick <strong className="text-white">Sign In popup modal</strong> below, or log in directly inside the Milwin Android app:{" "}
                <a href="https://milslotsapp.com/?dl=5mn0y6" target="_blank" rel="noopener noreferrer nofollow sponsored" className="text-amber-400 hover:underline font-semibold break-all">
                  https://milslotsapp.com/?dl=5mn0y6
                </a>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenAuth("signin")}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Open Login Popup
                </button>
                <a
                  href="https://milslotsapp.com/?dl=5mn0y6"
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="px-5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Login in Milwin App
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 text-amber-400 text-xl"><FaArrowRight /></div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Step 1</p>
                  <h3 className="text-xl font-semibold text-white">Open the Login Popup or App</h3>
                  <p className="text-slate-300 text-sm leading-7">
                    Click &quot;Open Login Popup&quot; above to launch the sign-in modal on this website, or open the Milwin Android app (available at{" "}
                    <a href="https://milslotsapp.com/?dl=5mn0y6" target="_blank" rel="noopener noreferrer nofollow sponsored" className="text-amber-400 hover:underline">
                      https://milslotsapp.com/?dl=5mn0y6
                    </a>
                    ) to log in directly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-amber-400 text-xl"><FaArrowRight /></div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Step 2</p>
                  <h3 className="text-xl font-semibold text-white">Enter Your Credentials in the Popup</h3>
                  <p className="text-slate-300 text-sm leading-7">
                    In the Sign In popup modal, type your registered email address (or mobile number inside the app) and password. Use the exact case used during registration.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-amber-400 text-xl"><FaArrowRight /></div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Step 3</p>
                  <h3 className="text-xl font-semibold text-white">Sign In to Your Account</h3>
                  <p className="text-slate-300 text-sm leading-7">
                    Click the sign-in button inside the popup modal. Once verified, you can access your account features.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-amber-400 text-xl"><FaArrowRight /></div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Step 4</p>
                  <h3 className="text-xl font-semibold text-white">Forgot Password or Need Help?</h3>
                  <p className="text-slate-300 text-sm leading-7">
                    If you forget your password, use the recovery option in the app or reach out via our Contact Us page. Never share your login details with anyone.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="bg-[#111622] border border-slate-800/80 rounded-3xl p-6 space-y-5">
            <div className="rounded-3xl border border-amber-500/20 bg-[#0a1726] p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-300 flex items-center justify-center text-xl">
                  <FaLock />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Login Tips</p>
                  <h3 className="text-lg font-bold text-white">Keep your credentials safe</h3>
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-7">
                Use a strong password and do not save it in shared browsers. If you are using a public computer, log out after your session.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800/70 bg-[#0f1724] p-5">
              <p className="text-xs uppercase tracking-wider text-amber-300 font-bold">Quick Notes</p>
              <ul className="mt-3 space-y-3 text-slate-300 text-sm leading-7 list-disc list-inside">
                <li>Use the exact email or user ID registered with Milwin.</li>
                <li>Passwords are case-sensitive.</li>
                <li>If login fails, try resetting your password.</li>
                <li>Contact support if you cannot access your account.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="py-16 bg-[#0d121d]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#131927] to-[#0a0d14] border border-amber-500/20 space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black uppercase text-white tracking-wide">
                New to <span className="text-gold-gradient">Milwin?</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Create an account, download the app, and start earning real money.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <a
                href="/register"
                className="px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold uppercase text-sm transition-colors text-center"
              >
                Create Account
              </a>
              <a
                href="/download"
                className="px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold uppercase text-sm transition-colors text-center"
              >
                Download APK
              </a>
              <a
                href="/blog"
                className="px-5 py-3 rounded-lg bg-purple-500 hover:bg-purple-600 text-white font-bold uppercase text-sm transition-colors text-center"
              >
                Game Guides
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
    </main>
  );
}
