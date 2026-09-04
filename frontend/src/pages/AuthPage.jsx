import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { TerminalAuth } from '../components/TerminalAuth';
import { Terminal, Sparkles, Wallet, Lock, Mail, User, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export const AuthPage = () => {
  const { login, register, demoLogin, authError } = useAuth();
  const [mode, setMode] = useState('terminal'); // 'terminal' | 'gui'
  const [isLogin, setIsLogin] = useState(true);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    if (isLogin) {
      const res = await login(email, password, rememberMe);
      if (!res.success) {
        setErrorMsg(res.error || 'Failed to login');
      }
    } else {
      if (password.length < 8) {
        setErrorMsg('Password must be at least 8 characters long');
        setSubmitting(false);
        return;
      }
      const res = await register(name, email, password, rememberMe);
      if (!res.success) {
        setErrorMsg(res.error || 'Failed to register');
      }
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#080c14] relative flex flex-col justify-between overflow-hidden">
      {/* Background Ambient Glowing Orbs */}
      <div className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[150px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-[40%] right-[30%] w-[350px] h-[350px] rounded-full bg-rose-500/5 blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px] shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-[#0d1322] rounded-[11px] flex items-center justify-center">
              <Wallet className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Pocketify
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono font-medium border border-emerald-500/30">
                v2.4
              </span>
            </h1>
            <p className="text-xs text-slate-400">Personal Finance & Terminal Engine</p>
          </div>
        </div>

        {/* View Switcher Pill */}
        <div className="flex items-center bg-[#0f172a]/90 backdrop-blur-md p-1 rounded-xl border border-slate-800 shadow-inner">
          <button
            type="button"
            onClick={() => setMode('terminal')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              mode === 'terminal'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            Terminal Auth
          </button>
          <button
            type="button"
            onClick={() => setMode('gui')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              mode === 'gui'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Visual GUI
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 flex-1 flex flex-col justify-center items-center">
        {mode === 'terminal' ? (
          <div className="w-full max-w-3xl space-y-4">
            <div className="text-center space-y-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Zap className="w-3.5 h-3.5" /> Interactive Command-Line Authentication
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Control Your Wealth from the Terminal
              </h2>
              <p className="text-sm text-slate-400 max-w-lg mx-auto">
                Type <code className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono">demo</code> for instant access, or authenticate with shell commands.
              </p>
            </div>

            <TerminalAuth onToggleToGui={() => setMode('gui')} />
          </div>
        ) : (
          <div className="w-full max-w-md">
            {/* Visual Glassmorphic Form */}
            <div className="glass-card rounded-2xl p-8 border border-slate-700/60 shadow-2xl relative">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {isLogin ? 'Enter your credentials to access your financial dashboard' : 'Join Pocketify and master your financial flow'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMode('terminal')}
                  className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-emerald-400 border border-slate-700 transition-colors"
                  title="Switch to Terminal"
                >
                  <Terminal className="w-4 h-4" />
                </button>
              </div>

              {/* Toggle Login/Register Tabs */}
              <div className="grid grid-cols-2 p-1 bg-slate-900/80 rounded-xl mb-6 border border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(true);
                    setErrorMsg('');
                  }}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    isLogin
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(false);
                    setErrorMsg('');
                  }}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    !isLogin
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Register
                </button>
              </div>

              {(errorMsg || authError) && (
                <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                  {errorMsg || authError}
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ayush Tiwari"
                        className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ayush@pocketify.io"
                      className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 py-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
                    />
                    <span>Remember Me (Persistent Storage)</span>
                  </label>
                  <span className="text-[11px] font-mono text-slate-500">
                    {rememberMe ? 'localStorage' : 'sessionStorage'}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-semibold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    'Processing...'
                  ) : (
                    <>
                      {isLogin ? 'Sign In to Dashboard' : 'Create Account'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* 1-Click Demo Button */}
              <div className="mt-5 pt-5 border-t border-slate-800/80 text-center">
                <button
                  type="button"
                  onClick={() => demoLogin()}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-emerald-400 border border-slate-700/80 text-xs font-medium transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  Quick Explore (Instant 1-Click Demo)
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-4 text-center text-xs text-slate-500 border-t border-slate-900">
        Pocketify Expense Tracker • Engineered by Ayush Tiwari • Safe & Encrypted
      </footer>
    </div>
  );
};

export default AuthPage;
