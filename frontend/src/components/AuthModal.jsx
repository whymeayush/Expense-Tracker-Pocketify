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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1e0f3d] via-[#140a2a] to-[#0c061a] border border-purple-400/40 p-6 sm:p-8 shadow-2xl shadow-purple-950/90 overflow-hidden">
        {/* Glow ambient background inside modal */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[70px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-600/25 rounded-full blur-[70px] pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-purple-950/60 hover:bg-purple-900 text-purple-300 hover:text-white border border-purple-500/30 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Brand header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-[11px] font-semibold text-white mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-300" />
            <span>Encrypted Authentication Gateway</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            {isLogin ? 'Welcome Back to Pocketify' : 'Start Your Financial Journey'}
          </h2>
          <p className="text-xs text-purple-200/80 mt-1">
            {isLogin
              ? 'Enter your credentials to access your real-time wealth dashboard.'
              : 'Create your private account to manage income, expenses, and analytics.'}
          </p>
        </div>

        {/* Toggle Sign In / Register Tabs */}
        <div className="grid grid-cols-2 p-1 bg-purple-950/90 rounded-2xl mb-5 border border-purple-500/30">
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setLocalError('');
            }}
            className={`py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              isLogin
                ? 'bg-white text-[#0b0717] shadow-lg shadow-white/20 font-extrabold'
                : 'text-purple-200 hover:text-white'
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
            className={`py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              !isLogin
                ? 'bg-white text-[#0b0717] shadow-lg shadow-white/20 font-extrabold'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error Alert */}
        {(localError || authError) && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-white text-xs flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0"></span>
            <span>{localError || authError}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-purple-200 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-purple-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ayush Tiwari"
                  className="w-full bg-[#160c2e]/90 border border-purple-500/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-purple-400/60 focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-purple-200 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-purple-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ayush@pocketify.io"
                className="w-full bg-[#160c2e]/90 border border-purple-500/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-purple-400/60 focus:outline-none focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-purple-200 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-purple-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#160c2e]/90 border border-purple-500/30 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-purple-400/60 focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-purple-200 py-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-purple-500/40 bg-purple-950 text-white focus:ring-white/20"
              />
              <span>Keep me signed in</span>
            </label>
            <span className="text-[10px] font-mono text-white bg-purple-800/40 px-2 py-0.5 rounded border border-purple-500/40">Secure Session</span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-xl btn-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-lg"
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
        <div className="mt-5 pt-5 border-t border-purple-500/25 text-center">
          <button
            type="button"
            disabled={submitting}
            onClick={handleDemoClick}
            className="w-full py-2.5 px-4 rounded-xl btn-secondary text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-purple-300" />
            <span>Explore Demo Account (1-Click Instant Access)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
