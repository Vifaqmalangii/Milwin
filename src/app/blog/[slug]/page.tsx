import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/Components/casinous/Navbar";
import Footer from "@/Components/casinous/Footer";
import Breadcrumb from "@/Components/Breadcrumb";
import { blogPosts, getBlogPostBySlug } from "@/data/blogPosts";
import {
  FaCalendarAlt,
  FaUser,
  FaClock,
  FaArrowLeft,
  FaDownload,
  FaWallet,
  FaMoneyBillWave,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaLightbulb,
  FaGamepad,
} from "react-icons/fa";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found — Milwin Game",
      description: "The requested blog post could not be found.",
    };
  }

  const pageUrl = `https://milwingames.pk/blog/${post.slug}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: pageUrl,
      siteName: "Milwin Game",
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.altText,
        },
      ],
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Related posts (excluding current)
  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `https://milwingames.pk${post.image}`,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Milwin Game",
      logo: {
        "@type": "ImageObject",
        url: "https://milwingames.pk/milwinlogo.webp",
      },
    },
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://milwingames.pk/blog/${post.slug}`,
    },
  };

  return (
    <main className="min-h-screen bg-[#0a0d14] text-white selection:bg-amber-500 selection:text-black">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Navigation */}
      <Navbar />

      {/* Breadcrumb Navigation */}
      <Breadcrumb />

      {/* Article Header & Main Container */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
          >
            <FaArrowLeft className="text-[10px]" /> Back to All Articles
          </Link>
        </div>

        {/* Category & Metadata */}
        <div className="space-y-4 mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-400 uppercase tracking-wider">
            {post.category}
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 pt-2 border-b border-slate-800/80 pb-6">
            <span className="flex items-center gap-1.5">
              <FaUser className="text-amber-400" /> By {post.author}
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <FaCalendarAlt className="text-amber-400" /> {post.date}
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <FaClock className="text-amber-400" /> {post.readTime}
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-amber-500/20 mb-10 shadow-2xl bg-[#0d121d]">
          <Image
            src={post.image}
            alt={post.altText}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Quick Action Bar / Fast Nav */}
        <div className="mb-10 p-4 sm:p-5 rounded-xl bg-[#0d121d] border border-amber-500/20 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-slate-300">
            <span className="font-bold text-amber-400">Quick Navigation:</span> Official APK download, limits & guides.
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/download"
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
            >
              <FaDownload className="text-[10px]" /> Download APK
            </Link>
            <Link
              href="/deposit"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-medium text-xs transition-colors inline-flex items-center gap-1.5"
            >
              <FaWallet className="text-[10px] text-amber-400" /> Deposit
            </Link>
            <Link
              href="/withdraw"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-medium text-xs transition-colors inline-flex items-center gap-1.5"
            >
              <FaMoneyBillWave className="text-[10px] text-emerald-400" /> Withdraw
            </Link>
          </div>
        </div>

        {/* Main Article Content */}
        <div className="space-y-8 text-slate-300 text-base sm:text-lg leading-relaxed">
          {/* Introduction Paragraphs */}
          <div className="space-y-4">
            {post.content.introduction.map((para, idx) => (
              <p key={idx} className={idx === 0 ? "text-lg sm:text-xl text-slate-200 leading-relaxed font-normal" : ""}>
                {para}
              </p>
            ))}
          </div>

          {/* Dynamic Article Sections */}
          {post.content.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-4 pt-6 border-t border-slate-800/80">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-wide">
                {section.heading}
              </h2>

              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}

              {/* Bullet Points */}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-3 pl-2 sm:pl-4 my-4">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                      <FaCheckCircle className="text-amber-400 text-base mt-1 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Callout Box */}
              {section.callout && (
                <div
                  className={`p-5 rounded-xl border my-6 ${
                    section.callout.type === "warning"
                      ? "bg-red-500/10 border-red-500/30 text-red-200"
                      : section.callout.type === "tip"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                      : "bg-amber-500/10 border-amber-500/30 text-amber-200"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm sm:text-base mb-1.5">
                    {section.callout.type === "warning" && <FaExclamationTriangle className="text-red-400" />}
                    {section.callout.type === "tip" && <FaLightbulb className="text-emerald-400" />}
                    {section.callout.type === "info" && <FaInfoCircle className="text-amber-400" />}
                    <span className="text-white">{section.callout.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {section.callout.text}
                  </p>
                </div>
              )}
            </section>
          ))}

          {/* Conclusion */}
          <section className="space-y-4 pt-6 border-t border-slate-800/80">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              Final Thoughts
            </h2>
            {post.content.conclusion.map((cPara, cIdx) => (
              <p key={cIdx}>{cPara}</p>
            ))}
          </section>
        </div>

        {/* Action Callout Box */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0d121d] via-[#131927] to-[#0d121d] border border-amber-500/30 text-center space-y-4 shadow-xl">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Play Official Milwin Game</span>
          <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
            Ready to Play & Win Real Cash?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Download the official Milwin Game APK (Latest Version v6.9.116) for Android. Start with Rs 100 via JazzCash, Rs 200 via Easypaisa, play Teen Patti, Slots & Roulette, and withdraw your winnings in 5 to 15 minutes!
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/download"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-black font-black uppercase text-sm tracking-wider shadow-lg shadow-amber-500/30 hover:scale-105 transition-transform inline-flex items-center gap-2"
            >
              <FaDownload /> Download Latest APK
            </Link>
            <Link
              href="/games/teen-patti"
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm tracking-wide transition-colors inline-flex items-center gap-2"
            >
              <FaGamepad className="text-amber-400" /> Teen Patti Guide
            </Link>
            <Link
              href="/withdraw"
              className="px-6 py-3 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white font-bold text-sm tracking-wide transition-colors inline-flex items-center gap-2"
            >
              <FaWallet /> Withdraw Guide
            </Link>
          </div>
        </div>

        {/* Related Posts Section */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-800/80 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
                More <span className="text-gold-gradient">Guides & News</span>
              </h3>
              <Link href="/blog" className="text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider">
                View All →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="group p-5 rounded-xl bg-[#0d121d] border border-amber-500/20 hover:border-amber-500/50 transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                      {rel.category}
                    </span>
                    <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {rel.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-amber-400 group-hover:text-amber-300 uppercase tracking-wider inline-flex items-center gap-1 pt-2">
                    Read Guide →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Footer */}
      <Footer />
    </main>
  );
}
