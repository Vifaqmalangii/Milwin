"use client";

import Link from "next/link";
import { useState } from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";
import styles from "./surface.module.css";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: 1,
    question: "What is Milwin Game?",
    answer: "Milwin Game (also known as Mil Win) is an online casino and gaming application in Pakistan designed for mobile players. It offers a wide variety of card, slot, and prediction games where users can play for fun and win real cash. All transactions are handled securely through popular local payment methods like JazzCash and Easypaisa.",
  },
  {
    id: 2,
    question: "How do I download the APK?",
    answer: "You can download the official Milwin APK directly from our website by tapping the Download APK button. Once the file finishes downloading, open it and allow installation from unknown sources in your Android security settings. The installation will complete in seconds and the game icon will appear on your home screen.",
  },
  {
    id: 3,
    question: "Is it free?",
    answer: "Yes, downloading and installing the Milwin Game APK is 100% free with no hidden charges. New players receive free welcome coins and daily login bonuses to test games without spending their own money. If you wish to win larger real cash rewards, you can optionally deposit funds into your game wallet.",
  },
  {
    id: 4,
    question: "How do I register?",
    answer: "To create an account, open the Milwin app and tap on the Register button. Enter your active mobile phone number, set a secure password, and verify the SMS OTP code sent to your phone. Once confirmed, your account is immediately activated with a free registration bonus.",
  },
  {
    id: 5,
    question: "How do I log in?",
    answer: "Open the Milwin app or web portal and click the Login button on the top navigation bar. Enter your registered mobile number and password, then tap Sign In to access your account. If you ever forget your password, you can quickly reset it using your mobile number and OTP verification.",
  },
  {
    id: 6,
    question: "Which games can I play?",
    answer: "Milwin features a huge collection of classic casino games, modern video slots, and live multiplayer card games. Popular titles include Teen Patti, Roulette, Color Prediction, Dragon vs Tiger, Mines, and Crash games. New games and features are regularly added to keep the gaming experience fresh and entertaining.",
  },
  {
    id: 7,
    question: "How do I deposit?",
    answer: "To add funds, navigate to the Deposit section inside the app and select your preferred payment method such as JazzCash or Easypaisa. Please check the deposit page for current limits and minimum amounts before confirming your transaction. Funds are credited to your game wallet immediately after confirmation.",
  },
  {
    id: 8,
    question: "How do I withdraw?",
    answer: "Go to the Withdraw section, enter your JazzCash or Easypaisa account title and mobile number, and enter the amount you want to cash out. Please check the withdraw page for current limits and processing times before submitting your request. Your payout will be transferred safely directly to your mobile wallet.",
  },
  {
    id: 9,
    question: "Is Milwin real or fake?",
    answer: "Milwin Game is a genuine and verified real-cash gaming platform trusted by thousands of active players in Pakistan. Real winnings are paid out reliably via verified mobile wallet services like JazzCash and Easypaisa. Players consistently receive their earnings and daily bonuses without delays.",
  },
  {
    id: 10,
    question: "Is it safe?",
    answer: "Yes, Milwin utilizes advanced data encryption protocols to safeguard your personal credentials and financial transactions. The application is verified 100% virus-free and malware-free for Android devices. You can play, deposit, and withdraw with complete peace of mind.",
  },
  {
    id: 11,
    question: "Can I play on iPhone / iOS?",
    answer: "While the native APK is designed for Android, iPhone and iPad users can easily enjoy Milwin via the iOS Web App. Simply visit milwingames.pk in Safari, tap the Share icon, and select 'Add to Home Screen' to launch it like an app. You can play all games and manage your wallet smoothly in your mobile browser.",
  },
  {
    id: 12,
    question: "Withdrawal delayed — what to do?",
    answer: "Withdrawals are normally processed quickly, but temporary delays can occur due to mobile network congestion or wallet maintenance. First, check your transaction history and account details to ensure your wallet information was entered correctly. If the delay persists, contact our 24/7 customer support team with your transaction ID for prompt resolution.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className={`${styles.faqSurface} py-10 sm:py-12 lg:py-14 bg-[#0d121d] overflow-hidden`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2 sm:space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            Frequently Asked <span className={styles.goldText}>Questions</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Everything you need to know about playing, depositing, and winning on Milwin.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 sm:space-y-4 max-w-3xl mx-auto mb-8 sm:mb-10">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? "bg-[#131927] border-amber-500/40 shadow-lg shadow-amber-500/10"
                    : "bg-[#0b0e14]/80 border-slate-800 hover:border-slate-700"
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-white hover:text-amber-400 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <FaQuestionCircle className="text-amber-400 shrink-0" />
                    {faq.question}
                  </span>
                  <FaChevronDown
                    className={`text-slate-400 text-xs shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-amber-400" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-slate-800/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Need More Help Section */}
        <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#131927] to-[#0a0d14] border border-amber-500/20 text-center space-y-5">
          <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
            Didn&apos;t find your <span className={styles.goldText}>answer?</span>
          </h3>
          <p className="text-slate-300 text-sm sm:text-base">
            Check out our detailed guides or contact our 24/7 support team for immediate assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/blog"
              className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-extrabold uppercase text-sm transition-all shadow-md shadow-purple-600/20 text-center"
            >
              Read Game Guides
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold uppercase text-sm transition-all shadow-md shadow-cyan-500/20 text-center"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
