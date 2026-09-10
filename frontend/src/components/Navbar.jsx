import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Wallet,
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
  onOpenProfile,
  onDownloadIncome,
  onDownloadExpense,
}) => {
  const { user, logout } = useAuth();
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-emerald-500/20 bg-[#060c09]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-rose-500 p-[1.5px] shadow-lg shadow-emerald-900/30">
            <div className="w-full h-full bg-[#08150f] rounded-[10px] flex items-center justify-center">
              <Wallet className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <span className="font-extrabold text-white tracking-tight flex items-center gap-1.5 text-base">
              Pocketify
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                PRO
              </span>
            </span>
          </div>
        </div>

        {/* Center: Range Selector Pill */}
        <div className="hidden md:flex items-center bg-[#09150f] p-1 rounded-xl border border-emerald-500/20 text-xs">
          <Calendar className="w-3.5 h-3.5 text-emerald-400 ml-2 mr-1" />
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
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                range === item.val
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border border-emerald-500/40 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Action Buttons: Add Income & Expense */}
          <button
            type="button"
            onClick={onOpenAddIncome}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-all cursor-pointer shadow-sm"
          >
            <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Income</span>
          </button>
          <button
            type="button"
            onClick={onOpenAddExpense}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-all cursor-pointer shadow-sm"
          >
            <PlusCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Expense</span>
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#09150f] hover:bg-[#0e2218] text-slate-300 border border-emerald-500/20 text-xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Export</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            {showExportMenu && (
              <div
                className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#09150f] border border-emerald-500/30 shadow-2xl p-1.5 z-50 text-xs"
                onMouseLeave={() => setShowExportMenu(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    onDownloadIncome();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-200 hover:text-emerald-300 hover:bg-emerald-500/15 text-left transition-colors cursor-pointer"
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
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-200 hover:text-rose-300 hover:bg-rose-500/15 text-left transition-colors cursor-pointer"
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
              className="flex items-center gap-2 p-1.5 rounded-xl bg-[#09150f] hover:bg-[#0e2218] border border-emerald-500/20 transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-rose-500 flex items-center justify-center text-slate-950 font-bold text-xs">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <span className="hidden md:inline text-xs text-slate-200 font-medium max-w-[100px] truncate">
                {user?.name || 'Account'}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showUserMenu && (
              <div
                className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#09150f] border border-emerald-500/30 shadow-2xl p-1.5 z-50 text-xs"
                onMouseLeave={() => setShowUserMenu(false)}
              >
                <div className="px-3 py-2 border-b border-emerald-500/15 mb-1">
                  <p className="font-semibold text-white truncate">{user?.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenProfile();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-emerald-500/15 text-left transition-colors cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                  Account Settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/15 text-left transition-colors cursor-pointer"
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
      <div className="flex md:hidden items-center justify-around px-4 py-2 border-t border-emerald-500/15 bg-[#07110c] text-xs">
        {['monthly', 'weekly', 'daily', 'all'].map((val) => (
          <button
            key={val}
            onClick={() => onRangeChange(val)}
            className={`capitalize px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
              range === val ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30' : 'text-slate-400'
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
