import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import CategoryAnalytics from '../components/CategoryAnalytics';
import RadialGaugeCard from '../components/RadialGaugeCard';
import TransactionList from '../components/TransactionList';
import TransactionModal from '../components/TransactionModal';
import ProfileModal from '../components/ProfileModal';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Percent,
  PlusCircle,
  RefreshCw,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Dashboard = () => {
  const { user } = useAuth();

  const [range, setRange] = useState('monthly'); // 'monthly' | 'weekly' | 'daily' | 'yearly' | 'all'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Dashboard Metrics & Transactions
  const [metrics, setMetrics] = useState({
    totalIncome: 0,
    totalExpense: 0,
    savings: 0,
    savingsRate: 0,
    recentTransactions: [],
    expenseDistribution: [],
    comparison: {},
  });

  const [allTransactions, setAllTransactions] = useState([]);

  // Modals state
  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Fetch Dashboard and Full Transaction Data
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [dashRes, incRes, expRes] = await Promise.all([
        api.getDashboard(range),
        api.getIncomes(),
        api.getExpenses(),
      ]);

      if (dashRes.success && dashRes.data) {
        setMetrics(dashRes.data);
      }

      // Merge and sort all incomes and expenses
      const incomes = (incRes.data || []).map((i) => ({ ...i, type: 'income' }));
      const expenses = (expRes.data || []).map((e) => ({ ...e, type: 'expense' }));
      const combined = [...incomes, ...expenses].sort(
        (a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)
      );

      setAllTransactions(combined);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError(err.message || 'Error connecting to database');
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // useMemo Optimized Analytics Computation
  const processedAnalytics = useMemo(() => {
    const totalIncome = metrics.totalIncome || 0;
    const totalExpense = metrics.totalExpense || 0;
    const savings = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : 0;
    const isNegativeSavings = savings < 0;

    const distribution = (metrics.expenseDistribution || []).map((item) => ({
      ...item,
      percent: totalExpense > 0 ? Math.round((item.amount / totalExpense) * 100) : 0,
    }));

    return {
      totalIncome,
      totalExpense,
      savings,
      savingsRate,
      isNegativeSavings,
      distribution,
      comparison: metrics.comparison || {},
    };
  }, [metrics]);

  // Handle Add / Edit Income
  const handleSaveIncome = async (data) => {
    if (editingTransaction) {
      await api.updateIncome(editingTransaction._id || editingTransaction.id, data);
    } else {
      await api.addIncome(data);
      // Celebration confetti on income log!
      try {
        confetti({ particleCount: 50, spread: 70, origin: { y: 0.85 } });
      } catch {}
    }
    fetchData();
  };

  // Handle Add / Edit Expense
  const handleSaveExpense = async (data) => {
    if (editingTransaction) {
      await api.updateExpense(editingTransaction._id || editingTransaction.id, data);
    } else {
      await api.addExpense(data);
    }
    fetchData();
  };

  // Handle Delete
  const handleDeleteTransaction = async (tx) => {
    const isIncome = tx.type === 'income';
    const confirm = window.confirm(`Are you sure you want to delete "${tx.description}"?`);
    if (!confirm) return;

    try {
      if (isIncome) {
        await api.deleteIncome(tx._id || tx.id);
      } else {
        await api.deleteExpense(tx._id || tx.id);
      }
      fetchData();
    } catch (err) {
      alert(`Failed to delete: ${err.message}`);
    }
  };

  // Handle Edit Trigger
  const handleEditClick = (tx) => {
    setEditingTransaction(tx);
    if (tx.type === 'income') {
      setIsIncomeModalOpen(true);
    } else {
      setIsExpenseModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#060c09] text-slate-100 relative selection:bg-emerald-500/30 selection:text-rose-300">
      {/* Background ambient lighting */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-emerald-600/10 blur-[150px] pointer-events-none animate-pulse-glow" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-rose-600/10 blur-[150px] pointer-events-none animate-pulse-glow" />

      {/* Navigation Header */}
      <Navbar
        range={range}
        onRangeChange={setRange}
        onOpenAddIncome={() => {
          setEditingTransaction(null);
          setIsIncomeModalOpen(true);
        }}
        onOpenAddExpense={() => {
          setEditingTransaction(null);
          setIsExpenseModalOpen(true);
        }}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onDownloadIncome={() => api.downloadIncomeExcel()}
        onDownloadExpense={() => api.downloadExpenseExcel()}
      />

      {/* Main Dashboard Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative z-10">
        {/* Welcome & Quick Action Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              Welcome, {user?.name ? user.name.split(' ')[0] : 'Ayush'} 👋
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Your financial pulse and spending analytics for{' '}
              <span className="text-emerald-400 font-semibold capitalize">{range}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setEditingTransaction(null);
                setIsIncomeModalOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-900/30 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-emerald-200" />
              Add Income
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingTransaction(null);
                setIsExpenseModalOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg shadow-rose-900/30 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-rose-200" />
              Add Expense
            </button>
            <button
              type="button"
              onClick={fetchData}
              className="p-2.5 rounded-xl bg-[#09150f] hover:bg-[#0e2218] text-slate-400 hover:text-white border border-emerald-500/20 transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
            <button onClick={fetchData} className="underline font-semibold hover:text-rose-200 cursor-pointer">
              Retry
            </button>
          </div>
        )}

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard
            title="Total Income"
            amount={processedAnalytics.totalIncome}
            subtitle={`${metrics.incomeCount || 0} credits logged`}
            icon={TrendingUp}
            variant="emerald"
            badge="Income"
          />
          <StatCard
            title="Total Expenses"
            amount={processedAnalytics.totalExpense}
            subtitle={`${metrics.expenseCount || 0} debits recorded`}
            icon={TrendingDown}
            variant="rose"
            badge="Spend"
          />
          <StatCard
            title="Net Balance"
            amount={processedAnalytics.savings}
            subtitle={processedAnalytics.savings >= 0 ? 'Surplus wealth' : 'Deficit / Over budget'}
            icon={Wallet}
            variant={processedAnalytics.savings >= 0 ? 'emerald' : 'amber'}
            badge={processedAnalytics.savings >= 0 ? '+Positive' : '-Negative'}
          />
          <StatCard
            title="Savings Rate"
            amount={processedAnalytics.savingsRate}
            isCurrency={false}
            subtitle="Percentage retained"
            icon={Percent}
            variant="emerald"
            badge="Efficiency"
          />
        </div>

        {/* Recharts Radial Gauge Card */}
        <RadialGaugeCard
          totalIncome={processedAnalytics.totalIncome}
          totalExpense={processedAnalytics.totalExpense}
          savings={processedAnalytics.savings}
          savingsRate={processedAnalytics.savingsRate}
          comparison={processedAnalytics.comparison}
        />

        {/* Analytics Breakdown & Recent Stream Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Category Visualizer */}
          <div className="lg:col-span-1">
            <CategoryAnalytics
              categories={processedAnalytics.distribution}
              totalExpense={processedAnalytics.totalExpense}
            />
          </div>

          {/* Full Transaction Table */}
          <div className="lg:col-span-2">
            <TransactionList
              transactions={allTransactions}
              onEdit={handleEditClick}
              onDelete={handleDeleteTransaction}
              isLoading={loading}
            />
          </div>
        </div>
      </main>

      {/* Modals & Overlays */}
      <TransactionModal
        isOpen={isIncomeModalOpen}
        onClose={() => {
          setIsIncomeModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleSaveIncome}
        type="income"
        initialData={editingTransaction}
      />

      <TransactionModal
        isOpen={isExpenseModalOpen}
        onClose={() => {
          setIsExpenseModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleSaveExpense}
        type="expense"
        initialData={editingTransaction}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;