import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AuthModal from '../components/AuthModal';
import InteractiveSimulator from '../components/InteractiveSimulator';
import {
  Wallet,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
  BarChart3,
  FileSpreadsheet,
  Layers,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Lock,
  PieChart,
  Target,
  Code2,
  Heart,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

export const AuthPage = () => {
  const { demoLogin } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [openFaq, setOpenFaq] = useState(null);

  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const faqs = [
    {
      q: 'What makes Pocketify different from typical expense trackers?',
      a: 'Pocketify is built with a bespoke, zero-bloat architecture. It gives you instant real-time financial health analytics, automated deficit protection, interactive gauges, and direct one-click Excel exports without ads or invasive tracking.'
    },
    {
      q: 'Is my financial data secure and private?',
      a: 'Absolutely. We enforce token-based authenticated encryption, hashed passwords, and private isolated databases for every user. Your data is never sold, shared, or scanned by third parties.'
    },
    {
      q: 'Can I export my income and expense reports?',
      a: 'Yes! Pocketify includes built-in Excel (.xlsx) export capabilities for both income streams and expense categories, making monthly budgeting and tax preparation effortless.'
    },
    {
      q: 'Can I test Pocketify before creating an account?',
      a: 'Yes, we provide an Instant 1-Click Demo account that loads sample financial data immediately so you can experience all analytics and features with zero setup.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#060c09] text-slate-100 relative overflow-x-hidden selection:bg-emerald-500/30 selection:text-rose-300">
      {/* Dynamic Ambient Background Mesh Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[650px] h-[650px] rounded-full bg-emerald-600/15 blur-[160px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-rose-600/15 blur-[160px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[10%] left-[20%] w-[700px] h-[700px] rounded-full bg-emerald-900/20 blur-[180px] pointer-events-none" />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-emerald-500/20 bg-[#060c09]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-rose-500 p-[1.5px] shadow-lg shadow-emerald-900/40">
              <div className="w-full h-full bg-[#08150f] rounded-[14px] flex items-center justify-center">
                <Wallet className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-tight flex items-center gap-2">
                Pocketify
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  PRO
                </span>
              </span>
              <p className="text-[11px] text-slate-400 hidden sm:block">Intelligent Wealth & Expense Intelligence</p>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-300">
            <a href="#what-we-do" className="hover:text-emerald-400 transition-colors">
              What We Do
            </a>
            <a href="#simulator" className="hover:text-rose-400 transition-colors">
              Live Simulator
            </a>
            <a href="#about-us" className="hover:text-emerald-400 transition-colors">
              About Us
            </a>
            <a href="#faq" className="hover:text-rose-400 transition-colors">
              FAQ
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenAuth('login')}
              className="px-4 py-2 rounded-xl btn-secondary text-xs font-semibold cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleOpenAuth('register')}
              className="px-4 sm:px-5 py-2 rounded-xl btn-primary text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/15 via-rose-500/15 to-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300 mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          <span>Next-Generation Financial Clarity & Control</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight max-w-4xl mx-auto leading-[1.1]">
          Master Your Wealth.{' '}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-rose-400 bg-clip-text text-transparent">
            Eliminate Financial Blindspots.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Say goodbye to messy spreadsheets and clunky budgeting apps. Pocketify delivers real-time
          cashflow analytics, automated deficit defense, and intelligent categorization in one stunning GUI.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleOpenAuth('register')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl btn-primary text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-rose-900/30"
          >
            <span>Start Tracking Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => demoLogin()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl btn-secondary text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>1-Click Instant Demo</span>
          </button>
        </div>

        {/* Trust Signals */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>100% Free & Open</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <span>Bank-Grade Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Excel Export Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-rose-400" />
            <span>Zero Configuration Required</span>
          </div>
        </div>
      </section>

      {/* Interactive Simulator Section */}
      <section id="simulator" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <InteractiveSimulator onOpenAuth={handleOpenAuth} />
      </section>

      {/* What We Do Section */}
      <section id="what-we-do" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300 mb-3">
            <Layers className="w-3.5 h-3.5 text-rose-400" />
            <span>Engineered for Maximum Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What We Do: Pure Financial Empowerment
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Every feature in Pocketify is designed to give you instant visibility, accurate insights, and peace of mind.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="glass-card rounded-3xl p-8 border border-emerald-500/25 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6 text-emerald-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Real-Time Financial Health & Radial Gauges</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Visualize your monthly income vs. expense ratio with precision Recharts gauge visualizers.
              Instantly understand your net retained savings percentage and cashflow velocity at a glance.
            </p>
            <div className="mt-6 pt-4 border-t border-emerald-500/20 flex items-center text-xs text-emerald-300 font-medium gap-2">
              <Sparkles className="w-4 h-4 text-rose-400" />
              <span>Multi-period filtering: Today, This Week, Monthly, Yearly</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card rounded-3xl p-8 border border-rose-500/25 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6 text-rose-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Proactive Deficit Shield & Warning System</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Never get caught off guard by overspending. Pocketify automatically flags negative savings,
              triggers warning states, and pinpoints exactly which categories are eating into your emergency funds.
            </p>
            <div className="mt-6 pt-4 border-t border-rose-500/20 flex items-center text-xs text-rose-300 font-medium gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Automated overspend diagnostics and budget preservation</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card rounded-3xl p-8 border border-emerald-500/25 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
              <PieChart className="w-6 h-6 text-emerald-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Smart Categorization & Spending Distribution</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every expense is categorized dynamically into food, housing, travel, investments, and discretionary buckets.
              Compare month-over-month shifts to optimize where your hard-earned capital goes.
            </p>
            <div className="mt-6 pt-4 border-t border-emerald-500/20 flex items-center text-xs text-emerald-300 font-medium gap-2">
              <Sparkles className="w-4 h-4 text-rose-400" />
              <span>Dynamic percent breakdown with high-contrast color mapping</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="glass-card rounded-3xl p-8 border border-rose-500/25 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-6 group-hover:scale-110 transition-transform">
              <FileSpreadsheet className="w-6 h-6 text-rose-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">1-Click Professional Excel & CSV Reports</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Need your reports for taxes, accountant reviews, or personal archiving? Generate and download
              clean, beautifully formatted Excel spreadsheets for income and expenses instantly.
            </p>
            <div className="mt-6 pt-4 border-t border-rose-500/20 flex items-center text-xs text-rose-300 font-medium gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Direct Excel workbook generator with automated column headers</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Us & Engineering Section */}
      <section id="about-us" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-emerald-500/30 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                <span>Our Philosophy & Craftsmanship</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                About Pocketify & Our Mission
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Pocketify was born out of frustration with existing financial tools—which are either cluttered with
                predatory ads, locked behind paywalls, or painfully slow to use.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                We believe everyone deserves complete, sovereign control over their money. Pocketify is engineered to
                be fast, private, and visually inspiring—turning mundane expense tracking into an engaging, empowering daily habit.
              </p>

              {/* Creator Info Box */}
              <div className="p-4 rounded-2xl bg-[#0b1c13] border border-emerald-500/25 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-rose-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  AT
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Engineered & Maintained by Ayush Tiwari</h4>
                  <p className="text-xs text-slate-400">Full-Stack MERN Architecture • High-Performance Web Engine</p>
                </div>
              </div>
            </div>

            {/* Right Metric Highlights */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#0a1810] border border-emerald-500/25 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono">100%</span>
                <h5 className="text-xs font-bold text-white">Zero Telemetry</h5>
                <p className="text-[11px] text-slate-400">No third-party trackers or data harvesting.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#190a10] border border-rose-500/25 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-rose-400 font-mono">&lt;50ms</span>
                <h5 className="text-xs font-bold text-white">Instant Response</h5>
                <p className="text-[11px] text-slate-400">Ultra-low latency database queries & updates.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0a1810] border border-emerald-500/25 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono">JWT</span>
                <h5 className="text-xs font-bold text-white">Secure Auth</h5>
                <p className="text-[11px] text-slate-400">Encrypted token sessions with persistent security.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#190a10] border border-rose-500/25 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-rose-400 font-mono">Free</span>
                <h5 className="text-xs font-bold text-white">Always Accessible</h5>
                <p className="text-[11px] text-slate-400">Unlimited incomes, expenses, and Excel exports.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300 mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl border border-emerald-500/20 overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-emerald-400 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-rose-400' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-emerald-500/10 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="glass-card rounded-3xl p-8 sm:p-14 border border-emerald-500/30 relative overflow-hidden bg-gradient-to-r from-[#0d2217] via-[#091710] to-[#1e0a12]">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ready to Take Control of Your Financial Future?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Join Pocketify today and experience financial tracking the way it was always meant to be.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleOpenAuth('register')}
              className="px-8 py-3.5 rounded-2xl btn-primary text-sm font-bold flex items-center gap-2 cursor-pointer shadow-lg shadow-rose-900/40"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => demoLogin()}
              className="px-6 py-3.5 rounded-2xl btn-secondary text-sm font-semibold flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>Launch 1-Click Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-emerald-500/20 py-8 bg-[#040806]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-emerald-500 to-rose-500 flex items-center justify-center text-white">
              <Wallet className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-slate-200">Pocketify</span>
            <span>• Engineered by Ayush Tiwari</span>
          </div>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => handleOpenAuth('login')} className="hover:text-emerald-300 cursor-pointer">
              Sign In
            </button>
            <button type="button" onClick={() => handleOpenAuth('register')} className="hover:text-rose-300 cursor-pointer">
              Register
            </button>
            <a href="https://github.com/whymeayush/Expense-Tracker-Pocketify" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white">
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Dynamic Auth Modal (Login / Register) */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
};

export default AuthPage;
