import React, { useState, useEffect } from 'react';
import { X, Plus, Edit2, Calendar, Tag, FileText } from 'lucide-react';

const COMMON_INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investments', 'Business', 'Bonus', 'Dividend', 'Rental', 'Other'];
const COMMON_EXPENSE_CATEGORIES = ['Food & Dining', 'Groceries', 'Rent & Housing', 'Utilities', 'Shopping', 'Entertainment', 'Transport', 'Healthcare', 'Education', 'Travel', 'Other'];

export const TransactionModal = ({
  isOpen,
  onClose,
  onSubmit,
  type = 'expense', // 'income' | 'expense'
  initialData = null, // if editing
}) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setDescription(initialData.description || '');
      setAmount(initialData.amount !== undefined ? String(initialData.amount) : '');
      setCategory(initialData.category || '');
      if (initialData.date) {
        setDate(new Date(initialData.date).toISOString().split('T')[0]);
      }
    } else {
      setDescription('');
      setAmount('');
      setCategory(type === 'income' ? 'Salary' : 'Food & Dining');
      setDate(new Date().toISOString().split('T')[0]);
    }
    setError('');
  }, [initialData, type, isOpen]);

  if (!isOpen) return null;

  const categories = type === 'income' ? COMMON_INCOME_CATEGORIES : COMMON_EXPENSE_CATEGORIES;
  const isIncome = type === 'income';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!description.trim()) {
      setError('Please provide a description');
      return;
    }
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid positive amount');
      return;
    }
    if (!category.trim()) {
      setError('Please select or enter a category');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        description: description.trim(),
        amount: numAmount,
        category: category.trim(),
        date: new Date(date).toISOString(),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save transaction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card w-full max-w-md rounded-3xl p-6 sm:p-7 border border-emerald-500/30 shadow-2xl relative bg-gradient-to-b from-[#102419] to-[#070e0a]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20">
          <div className="flex items-center gap-2.5">
            <div
              className={`p-2 rounded-xl border ${
                isIncome
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
              }`}
            >
              {initialData ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {initialData ? `Edit ${isIncome ? 'Income' : 'Expense'}` : `Add New ${isIncome ? 'Income' : 'Expense'}`}
              </h3>
              <p className="text-xs text-slate-400">
                {isIncome ? 'Log money received into your balance' : 'Record an expense or payment'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-emerald-500/20 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Description</label>
            <div className="relative">
              <FileText className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={isIncome ? 'e.g. Monthly Salary, Freelance project' : 'e.g. Starbucks Coffee, Grocery run'}
                className="w-full bg-[#09150f]/80 border border-emerald-500/25 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-rose-500 transition-colors"
                autoFocus
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Amount (₹)</label>
              <div className="relative">
                <span className="text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm">₹</span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-[#09150f]/80 border border-emerald-500/25 rounded-xl pl-8 pr-3 py-2 text-sm text-slate-100 font-mono placeholder:text-slate-600 focus:outline-none focus:border-rose-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Date</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#09150f]/80 border border-emerald-500/25 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-rose-500 transition-colors"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Category</label>
            {/* Quick selector chips */}
            <div className="flex flex-wrap gap-1.5 mb-2 max-h-24 overflow-y-auto pr-1">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    category === cat
                      ? isIncome
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-rose-600 text-white shadow-md'
                      : 'bg-[#09150f] text-slate-400 hover:text-slate-200 border border-emerald-500/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative">
              <Tag className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Or type custom category..."
                className="w-full bg-[#09150f]/80 border border-emerald-500/25 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-rose-500 transition-colors"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-2 border-t border-emerald-500/20">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-emerald-500/15 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-5 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all cursor-pointer ${
                isIncome
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-900/40'
                  : 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 shadow-rose-900/40'
              } disabled:opacity-50`}
            >
              {loading ? 'Saving...' : initialData ? 'Update Record' : isIncome ? 'Save Income' : 'Save Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
