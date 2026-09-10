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
    <header className="sticky top-0 z-30 w-full border-b border-purple-500/25 bg-[#0b0717]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-500 via-purple-300 to-white p-[1.5px] shadow-lg shadow-purple-900/40">
            <div className="w-full h-full bg-[#120926] rounded-[10px] flex items-center justify-center">
              <Wallet className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <span className="font-extrabold text-white tracking-tight flex items-center gap-1.5 text-base">
              Pocketify
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/15 text-white border border-white/30 font-bold">
                PRO
              </span>
            </span>
          </div>
        </div>

        {/* Center: Range Selector Pill */}
        <div className="hidden md:flex items-center bg-[#150a2c] p-1 rounded-xl border border-purple-500/30 text-xs">
          <Calendar className="w-3.5 h-3.5 text-purple-300 ml-2 mr-1" />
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
                  ? 'bg-white text-[#0b0717] shadow-sm font-bold'
                  : 'text-purple-200 hover:text-white'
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
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-white border border-purple-400/40 text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            <PlusCircle className="w-3.5 h-3.5 text-purple-300" />
            <span>Income</span>
          </button>
          <button
            type="button"
            onClick={onOpenAddExpense}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/30 text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            <PlusCircle className="w-3.5 h-3.5 text-white" />
            <span>Expense</span>
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#160a2e] hover:bg-[#201042] text-white border border-purple-500/30 text-xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-purple-300" />
              <span className="hidden sm:inline font-medium">Export</span>
              <ChevronDown className="w-3 h-3 text-purple-300" />
            </button>

            {showExportMenu && (
              <div
                className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#160a2e] border border-purple-400/40 shadow-2xl p-1.5 z-50 text-xs"
                onMouseLeave={() => setShowExportMenu(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    onDownloadIncome();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-white hover:bg-purple-500/20 text-left transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-purple-300" />
                  Download Income (Excel)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    onDownloadExpense();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-white hover:bg-purple-500/20 text-left transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-purple-300" />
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
              className="flex items-center gap-2 p-1.5 rounded-xl bg-[#160a2e] hover:bg-[#201042] border border-purple-500/30 transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-500 to-white flex items-center justify-center text-[#0b0717] font-extrabold text-xs">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <span className="hidden md:inline text-xs text-white font-medium max-w-[100px] truncate">
                {user?.name || 'Account'}
              </span>
              <ChevronDown className="w-3 h-3 text-purple-300" />
            </button>

            {showUserMenu && (
              <div
                className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#160a2e] border border-purple-400/40 shadow-2xl p-1.5 z-50 text-xs"
                onMouseLeave={() => setShowUserMenu(false)}
              >
                <div className="px-3 py-2 border-b border-purple-500/20 mb-1">
                  <p className="font-bold text-white truncate">{user?.name}</p>
                  <p className="text-[10px] text-purple-300 truncate">{user?.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenProfile();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-purple-100 hover:text-white hover:bg-purple-500/20 text-left transition-colors cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-purple-300" />
                  Account Settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-300 hover:bg-rose-500/20 text-left transition-colors cursor-pointer"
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
      <div className="flex md:hidden items-center justify-around px-4 py-2 border-t border-purple-500/20 bg-[#120826] text-xs">
        {['monthly', 'weekly', 'daily', 'all'].map((val) => (
          <button
            key={val}
            onClick={() => onRangeChange(val)}
            className={`capitalize px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
              range === val ? 'bg-white text-[#0b0717] font-bold shadow-sm' : 'text-purple-200'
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
