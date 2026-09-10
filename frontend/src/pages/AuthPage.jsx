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
    <div className="min-h-screen bg-[#0b0717] text-white relative overflow-x-hidden selection:bg-purple-500/40 selection:text-white">
      {/* Dynamic Ambient Background Mesh Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[650px] h-[650px] rounded-full bg-purple-600/20 blur-[160px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-white/10 blur-[170px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[10%] left-[20%] w-[700px] h-[700px] rounded-full bg-purple-800/20 blur-[180px] pointer-events-none" />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-purple-500/25 bg-[#0b0717]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 via-purple-300 to-white p-[1.5px] shadow-lg shadow-purple-900/50">
              <div className="w-full h-full bg-[#120926] rounded-[14px] flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-tight flex items-center gap-2">
                Pocketify
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/15 text-white border border-white/30 font-bold">
                  PRO
                </span>
              </span>
              <p className="text-[11px] text-purple-200/80 hidden sm:block">Intelligent Wealth & Expense Intelligence</p>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-purple-200">
            <a href="#what-we-do" className="hover:text-white transition-colors">
              What We Do
            </a>
            <a href="#simulator" className="hover:text-white transition-colors">
              Live Simulator
            </a>
            <a href="#about-us" className="hover:text-white transition-colors">
              About Us
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenAuth('login')}
              className="px-4 py-2 rounded-xl btn-secondary text-xs font-bold cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleOpenAuth('register')}
              className="px-4 sm:px-5 py-2 rounded-xl btn-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-lg"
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
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/20 via-white/15 to-purple-500/20 border border-purple-400/40 text-xs font-semibold text-white mb-6 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-purple-300" />
          <span>Next-Generation Financial Clarity & Control</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight max-w-4xl mx-auto leading-[1.1]">
          Master Your Wealth.{' '}
          <span className="bg-gradient-to-r from-purple-300 via-white to-purple-200 bg-clip-text text-transparent">
            Eliminate Financial Blindspots.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-sm sm:text-lg text-purple-200/90 max-w-2xl mx-auto leading-relaxed">
          Say goodbye to messy spreadsheets and clunky budgeting apps. Pocketify delivers real-time
          cashflow analytics, automated deficit defense, and intelligent categorization in one stunning GUI.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleOpenAuth('register')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl btn-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-white/20"
          >
            <span>Start Tracking Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => demoLogin()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl btn-secondary text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-purple-300" />
            <span>1-Click Instant Demo</span>
          </button>
        </div>

        {/* Trust Signals */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-purple-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span className="text-white font-medium">100% Free & Open</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-300" />
            <span className="text-white font-medium">Bank-Grade Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-white" />
            <span className="text-white font-medium">Excel Export Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-300" />
            <span className="text-white font-medium">Zero Configuration Required</span>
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-xs font-semibold text-white mb-3 shadow-sm">
            <Layers className="w-3.5 h-3.5 text-purple-300" />
            <span>Engineered for Maximum Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What We Do: Pure Financial Empowerment
          </h2>
          <p className="mt-3 text-sm text-purple-200/80">
            Every feature in Pocketify is designed to give you instant visibility, accurate insights, and peace of mind.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="glass-card rounded-3xl p-8 border border-purple-500/30 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Real-Time Financial Health & Radial Gauges</h3>
            <p className="text-sm text-purple-200 leading-relaxed">
              Visualize your monthly income vs. expense ratio with precision Recharts gauge visualizers.
              Instantly understand your net retained savings percentage and cashflow velocity at a glance.
            </p>
            <div className="mt-6 pt-4 border-t border-purple-500/20 flex items-center text-xs text-white font-medium gap-2">
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span>Multi-period filtering: Today, This Week, Monthly, Yearly</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card rounded-3xl p-8 border border-purple-500/30 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Proactive Deficit Shield & Warning System</h3>
            <p className="text-sm text-purple-200 leading-relaxed">
              Never get caught off guard by overspending. Pocketify automatically flags negative savings,
              triggers warning states, and pinpoints exactly which categories are eating into your emergency funds.
            </p>
            <div className="mt-6 pt-4 border-t border-purple-500/20 flex items-center text-xs text-white font-medium gap-2">
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span>Automated overspend diagnostics and budget preservation</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card rounded-3xl p-8 border border-purple-500/30 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <PieChart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Smart Categorization & Spending Distribution</h3>
            <p className="text-sm text-purple-200 leading-relaxed">
              Every expense is categorized dynamically into food, housing, travel, investments, and discretionary buckets.
              Compare month-over-month shifts to optimize where your hard-earned capital goes.
            </p>
            <div className="mt-6 pt-4 border-t border-purple-500/20 flex items-center text-xs text-white font-medium gap-2">
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span>Dynamic percent breakdown with high-contrast color mapping</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="glass-card rounded-3xl p-8 border border-purple-500/30 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <FileSpreadsheet className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">1-Click Professional Excel & CSV Reports</h3>
            <p className="text-sm text-purple-200 leading-relaxed">
              Need your reports for taxes, accountant reviews, or personal archiving? Generate and download
              clean, beautifully formatted Excel spreadsheets for income and expenses instantly.
            </p>
            <div className="mt-6 pt-4 border-t border-purple-500/20 flex items-center text-xs text-white font-medium gap-2">
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span>Direct Excel workbook generator with automated column headers</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Us & Engineering Section */}
      <section id="about-us" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-purple-500/35 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-xs font-semibold text-white">
                <Heart className="w-3.5 h-3.5 text-purple-300" />
                <span>Our Philosophy & Craftsmanship</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                About Pocketify & Our Mission
              </h2>
              <p className="text-sm sm:text-base text-purple-100 leading-relaxed">
                Pocketify was born out of frustration with existing financial tools—which are either cluttered with
                predatory ads, locked behind paywalls, or painfully slow to use.
              </p>
              <p className="text-sm sm:text-base text-purple-100 leading-relaxed">
                We believe everyone deserves complete, sovereign control over their money. Pocketify is engineered to
                be fast, private, and visually inspiring—turning mundane expense tracking into an engaging, empowering daily habit.
              </p>

              {/* Creator Info Box */}
              <div className="p-4 rounded-2xl bg-[#170a2e] border border-purple-500/30 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-500 via-purple-300 to-white flex items-center justify-center text-[#0b0717] font-black text-lg shadow-lg">
                  AT
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Engineered & Maintained by Ayush Tiwari</h4>
                  <p className="text-xs text-purple-300">Full-Stack MERN Architecture • High-Performance Web Engine</p>
                </div>
              </div>
            </div>

            {/* Right Metric Highlights */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#150a2c] border border-purple-500/30 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">100%</span>
                <h5 className="text-xs font-bold text-white">Zero Telemetry</h5>
                <p className="text-[11px] text-purple-200">No third-party trackers or data harvesting.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#150a2c] border border-white/20 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-purple-300 font-mono">&lt;50ms</span>
                <h5 className="text-xs font-bold text-white">Instant Response</h5>
                <p className="text-[11px] text-purple-200">Ultra-low latency database queries & updates.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#150a2c] border border-purple-500/30 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">JWT</span>
                <h5 className="text-xs font-bold text-white">Secure Auth</h5>
                <p className="text-[11px] text-purple-200">Encrypted token sessions with persistent security.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#150a2c] border border-white/20 space-y-2">
                <span className="text-2xl sm:text-3xl font-black text-purple-300 font-mono">Free</span>
                <h5 className="text-xs font-bold text-white">Always Accessible</h5>
                <p className="text-[11px] text-purple-200">Unlimited incomes, expenses, and Excel exports.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-xs font-semibold text-white mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-purple-300" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl border border-purple-500/30 overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-purple-300 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-white' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-purple-200 leading-relaxed border-t border-purple-500/20 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="glass-card rounded-3xl p-8 sm:p-14 border border-purple-400/40 relative overflow-hidden bg-gradient-to-r from-[#210e47] via-[#150a2c] to-[#2b1259]">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ready to Take Control of Your Financial Future?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-purple-200 max-w-xl mx-auto">
            Join Pocketify today and experience financial tracking the way it was always meant to be.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleOpenAuth('register')}
              className="px-8 py-3.5 rounded-2xl btn-white text-sm font-extrabold flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => demoLogin()}
              className="px-6 py-3.5 rounded-2xl btn-secondary text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-purple-300" />
              <span>Launch 1-Click Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-purple-500/25 py-8 bg-[#080410]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-purple-500 to-white flex items-center justify-center text-[#0b0717] font-bold">
              <Wallet className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-white">Pocketify</span>
            <span>• Engineered by Ayush Tiwari</span>
          </div>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => handleOpenAuth('login')} className="hover:text-white cursor-pointer font-medium">
              Sign In
            </button>
            <button type="button" onClick={() => handleOpenAuth('register')} className="hover:text-white cursor-pointer font-medium">
              Register
            </button>
            <a href="https://github.com/whymeayush/Expense-Tracker-Pocketify" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white font-medium">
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
