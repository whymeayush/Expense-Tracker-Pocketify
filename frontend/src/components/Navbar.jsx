import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Wallet,
  Terminal,
  Download,
  User,
  LogOut,
  ChevronDown,
  Calendar,
  FileSpreadsheet,
  PlusCircle,
  Shield,
  Sparkles
} from 'lucide-react';

export const Navbar = ({
  range,
  onRangeChange,
  onOpenAddIncome,
  onOpenAddExpense,
  onOpenQuickTerminal,
  onOpenProfile,
  onDownloadIncome,
  onDownloadExpense,
}) => {
  const { user, logout } = useAuth();
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-800/80 bg-[#090d16]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px] shadow-lg shadow-emerald-500/15">
            <div className="w-full h-full bg-[#0d1322] rounded-[11px] flex items-center justify-center">
              <Wallet className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <span className="font-bold text-white tracking-tight flex items-center gap-1.5 text-base">
              Pocketify
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                PRO
              </span>
            </span>
          </div>
        </div>

        {/* Center: Range Selector Pill */}
        <div className="hidden md:flex items-center bg-[#0d1527] p-1 rounded-xl border border-slate-800 text-xs">
          <Calendar className="w-3.5 h-3.5 text-slate-500 ml-2 mr-1" />
          {[
            { label: 'This Month', val: 'monthly' },
            { label: 'This Week', val: 'weekly' },
            { label: 'Today', val: 'daily' },
            { label: 'This Year', val: 'yearly' },
            { label: 'All Time', val: 'all' },
          ].map((item) => (
            <button
              key={item.val}
              onClick={() => onRangeChange(item.val)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                range === item.val
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Terminal Trigger */}
          <button
            type="button"
            onClick={onOpenQuickTerminal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-emerald-400 border border-slate-700 text-xs font-mono transition-colors shadow-sm"
            title="Open Interactive Terminal (Ctrl + ~)"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CLI</span>
            <kbd className="hidden lg:inline text-[9px] bg-slate-900 px-1 py-0.5 rounded text-slate-400 border border-slate-700">
              Ctrl+~
            </kbd>
          </button>

          {/* Action Buttons: Add Income & Expense */}
          <button
            type="button"
            onClick={onOpenAddIncome}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-medium transition-all cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Income
          </button>
          <button
            type="button"
            onClick={onOpenAddExpense}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-medium transition-all cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Expense
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Export</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            {showExportMenu && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl bg-[#0f172a] border border-slate-700/80 shadow-2xl p-1.5 z-50 text-xs"
                onMouseLeave={() => setShowExportMenu(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    onDownloadIncome();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-slate-300 hover:text-emerald-300 hover:bg-emerald-500/10 text-left transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                  Download Income (Excel)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    onDownloadExpense();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-slate-300 hover:text-rose-300 hover:bg-rose-500/10 text-left transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-rose-400" />
                  Download Expense (Excel)
                </button>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-indigo-500 flex items-center justify-center text-slate-950 font-bold text-xs">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <span className="hidden md:inline text-xs text-slate-200 font-medium max-w-[100px] truncate">
                {user?.name || 'Account'}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showUserMenu && (
              <div
                className="absolute right-0 mt-2 w-52 rounded-xl bg-[#0f172a] border border-slate-700/80 shadow-2xl p-1.5 z-50 text-xs"
                onMouseLeave={() => setShowUserMenu(false)}
              >
                <div className="px-3 py-2 border-b border-slate-800 mb-1">
                  <p className="font-semibold text-slate-200 truncate">{user?.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenProfile();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-left transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-indigo-400" />
                  Account Settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-rose-400 hover:bg-rose-500/10 text-left transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile range selector strip */}
      <div className="flex md:hidden items-center justify-around px-4 py-2 border-t border-slate-800/80 bg-[#0a0f1d] text-xs">
        {['monthly', 'weekly', 'daily', 'all'].map((val) => (
          <button
            key={val}
            onClick={() => onRangeChange(val)}
            className={`capitalize px-2.5 py-1 rounded-md text-xs ${
              range === val ? 'bg-emerald-500/20 text-emerald-400 font-semibold' : 'text-slate-400'
            }`}
          >
            {val}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
