import React, { useState } from 'react';
import {
  Search,
  ArrowDownLeft,
  ArrowUpRight,
  Trash2,
  Edit,
  Layers,
  Tag
} from 'lucide-react';

export const TransactionList = ({
  transactions = [],
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'income' | 'expense'
  const [searchQuery, setSearchQuery] = useState('');

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount || 0);

  const filteredTransactions = transactions.filter((t) => {
    // Tab filter
    if (activeTab !== 'all' && t.type !== activeTab) return false;

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const desc = (t.description || '').toLowerCase();
      const cat = (t.category || '').toLowerCase();
      return desc.includes(q) || cat.includes(q);
    }
    return true;
  });

  return (
    <div className="glass-card rounded-2xl p-6 border border-emerald-500/20 relative">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h4 className="text-base font-bold text-white tracking-tight">Recent Financial Records</h4>
          <p className="text-xs text-slate-400">Manage and inspect all credit and debit entries</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search record..."
              className="w-full bg-[#09150f]/80 border border-emerald-500/25 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-rose-500 transition-colors"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center bg-[#09150f] p-1 rounded-xl border border-emerald-500/20 text-xs">
            {['all', 'income', 'expense'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-emerald-600 to-rose-600 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction Table / List */}
      {isLoading ? (
        <div className="py-12 text-center text-emerald-400 text-xs font-mono animate-pulse">
          Retrieving encrypted financial stream...
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="py-12 text-center space-y-2">
          <Layers className="w-8 h-8 text-emerald-400/40 mx-auto" />
          <p className="text-xs text-slate-400">No transactions match the filter criteria.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-emerald-500/15 text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                <th className="pb-3 pl-2">Transaction</th>
                <th className="pb-3 px-3">Category</th>
                <th className="pb-3 px-3">Date</th>
                <th className="pb-3 px-3 text-right">Amount</th>
                <th className="pb-3 pr-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-500/10 text-xs">
              {filteredTransactions.map((tx) => {
                const isIncome = tx.type === 'income';
                return (
                  <tr
                    key={tx._id || tx.id}
                    className="hover:bg-emerald-950/20 transition-colors group"
                  >
                    {/* Description + Type Icon */}
                    <td className="py-3 pl-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-xl border ${
                            isIncome
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          }`}
                        >
                          {isIncome ? (
                            <ArrowDownLeft className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-100 group-hover:text-white transition-colors">
                            {tx.description}
                          </p>
                          <span className="text-[10px] text-slate-500 capitalize">{tx.type}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category Badge */}
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#09150f] text-emerald-300 border border-emerald-500/20">
                        <Tag className="w-2.5 h-2.5 text-rose-400" />
                        {tx.category || 'General'}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">
                      {new Date(tx.date || tx.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-3 text-right font-mono font-bold">
                      <span className={isIncome ? 'text-emerald-400' : 'text-rose-400'}>
                        {isIncome ? '+' : '-'} {formatCurrency(tx.amount)}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 pr-2 text-right">
                      <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => onEdit(tx)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-300 hover:bg-emerald-500/15 transition-colors cursor-pointer"
                          title="Edit transaction"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(tx)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 transition-colors cursor-pointer"
                          title="Delete transaction"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionList;
