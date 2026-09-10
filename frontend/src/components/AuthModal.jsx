import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  X,
  Lock,
  Mail,
  User,
  ArrowRight,
  Zap,
  Eye,
  EyeOff,
  ShieldCheck
} from 'lucide-react';

export const AuthModal = ({ isOpen, onClose, initialMode = 'login' }) => {
  const { login, register, demoLogin, authError } = useAuth();
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    setIsLogin(initialMode === 'login');
    setLocalError('');
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setSubmitting(true);

    if (isLogin) {
      const res = await login(email, password, rememberMe);
      if (!res.success) {
        setLocalError(res.error || 'Invalid credentials');
      } else {
        onClose();
      }
    } else {
      if (password.length < 8) {
        setLocalError('Password must be at least 8 characters long');
        setSubmitting(false);
        return;
      }
      const res = await register(name, email, password, rememberMe);
      if (!res.success) {
        setLocalError(res.error || 'Registration failed');
      } else {
        onClose();
      }
    }
    setSubmitting(false);
  };

  const handleDemoClick = async () => {
    setSubmitting(true);
    setLocalError('');
    const res = await demoLogin();
    if (!res?.success) {
      setLocalError(res?.error || 'Failed to start demo session');
    } else {
      onClose();
    }
    setSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-gradient-to-b from-[#102419] via-[#0b1811] to-[#070e0a] border border-emerald-500/30 p-6 sm:p-8 shadow-2xl shadow-emerald-950/80 overflow-hidden">
        {/* Glow ambient background inside modal */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/15 rounded-full blur-[70px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/20 rounded-full blur-[70px] pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white border border-emerald-500/20 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Brand header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500/15 to-rose-500/15 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300 mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
            <span>Encrypted Authentication Gateway</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            {isLogin ? 'Welcome Back to Pocketify' : 'Start Your Financial Journey'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isLogin
              ? 'Enter your credentials to access your real-time wealth dashboard.'
              : 'Create your private account to manage income, expenses, and analytics.'}
          </p>
        </div>

        {/* Toggle Sign In / Register Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-950/80 rounded-2xl mb-5 border border-emerald-500/20">
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setLocalError('');
            }}
            className={`py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
              isLogin
                ? 'bg-gradient-to-r from-emerald-500 to-rose-600 text-white font-bold shadow-lg shadow-emerald-900/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setLocalError('');
            }}
            className={`py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
              !isLogin
                ? 'bg-gradient-to-r from-emerald-500 to-rose-600 text-white font-bold shadow-lg shadow-emerald-900/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error Alert */}
        {(localError || authError) && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0"></span>
            <span>{localError || authError}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ayush Tiwari"
                  className="w-full bg-slate-950/80 border border-emerald-500/25 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-rose-500 transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ayush@pocketify.io"
                className="w-full bg-slate-950/80 border border-emerald-500/25 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-rose-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950/80 border border-emerald-500/25 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-rose-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 py-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-emerald-500/40 bg-slate-950 text-emerald-500 focus:ring-emerald-500/20"
              />
              <span>Keep me signed in</span>
            </label>
            <span className="text-[10px] font-mono text-emerald-400">Secure Session</span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-xl btn-primary text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {submitting ? (
              <span className="animate-pulse">Authenticating...</span>
            ) : (
              <>
                <span>{isLogin ? 'Sign In to Dashboard' : 'Create My Free Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* 1-Click Instant Demo */}
        <div className="mt-5 pt-5 border-t border-emerald-500/20 text-center">
          <button
            type="button"
            disabled={submitting}
            onClick={handleDemoClick}
            className="w-full py-2.5 px-4 rounded-xl btn-secondary text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-rose-400" />
            <span>Explore Demo Account (1-Click Instant Access)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
