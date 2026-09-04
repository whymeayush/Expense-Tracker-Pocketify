import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, Zap, CornerDownLeft } from 'lucide-react';
import api from '../services/api';

export const QuickTerminalDrawer = ({
  isOpen,
  onClose,
  onRefreshData,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Pocketify Power CLI (Interactive In-App Session)' },
    { type: 'info', text: 'Type "help" for command syntax or "add-expense <amount> <category> <desc>"' },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = async (e) => {
    if (e.key === 'Enter') {
      const trimmed = inputVal.trim();
      if (!trimmed) return;

      setCmdHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);
      setHistory((prev) => [...prev, { type: 'command', text: `pocketify@cli:~$ ${trimmed}` }]);
      setInputVal('');

      const parts = trimmed.split(' ').filter(Boolean);
      const command = parts[0]?.toLowerCase();
      const args = parts.slice(1);

      switch (command) {
        case 'help':
          setHistory((prev) => [
            ...prev,
            { type: 'header', text: 'POCKETIFY DASHBOARD CLI COMMANDS:' },
            { type: 'list', text: '  add-income <amount> <category> <description...>  e.g. add-income 5000 Freelance Web Design' },
            { type: 'list', text: '  add-expense <amount> <category> <description...> e.g. add-expense 120 Food Team Lunch' },
            { type: 'list', text: '  export income                                    Download income spreadsheet' },
            { type: 'list', text: '  export expense                                   Download expense spreadsheet' },
            { type: 'list', text: '  refresh                                          Reload all financial data' },
            { type: 'list', text: '  clear                                            Clear terminal window' },
            { type: 'list', text: '  exit / close                                     Close CLI overlay' },
          ]);
          break;

        case 'clear':
        case 'cls':
          setHistory([]);
          break;

        case 'exit':
        case 'close':
        case 'q':
          onClose();
          break;

        case 'refresh':
          if (onRefreshData) onRefreshData();
          setHistory((prev) => [...prev, { type: 'success', text: '✔ Dashboard data refreshed.' }]);
          break;

        case 'export':
          if (args[0] === 'income') {
            try {
              setHistory((prev) => [...prev, { type: 'system', text: 'Generating income report...' }]);
              await api.downloadIncomeExcel();
              setHistory((prev) => [...prev, { type: 'success', text: '✔ Income report downloaded.' }]);
            } catch (err) {
              setHistory((prev) => [...prev, { type: 'error', text: `✖ Export failed: ${err.message}` }]);
            }
          } else if (args[0] === 'expense') {
            try {
              setHistory((prev) => [...prev, { type: 'system', text: 'Generating expense report...' }]);
              await api.downloadExpenseExcel();
              setHistory((prev) => [...prev, { type: 'success', text: '✔ Expense report downloaded.' }]);
            } catch (err) {
              setHistory((prev) => [...prev, { type: 'error', text: `✖ Export failed: ${err.message}` }]);
            }
          } else {
            setHistory((prev) => [...prev, { type: 'error', text: 'Usage: export income | export expense' }]);
          }
          break;

        case 'add-income':
          if (args.length < 3) {
            setHistory((prev) => [
              ...prev,
              { type: 'error', text: '✖ Missing arguments. Syntax: add-income <amount> <category> <description>' },
              { type: 'info', text: 'Example: add-income 25000 Salary Monthly Pay' },
            ]);
          } else {
            const amount = parseFloat(args[0]);
            const category = args[1];
            const description = args.slice(2).join(' ');

            if (isNaN(amount) || amount <= 0) {
              setHistory((prev) => [...prev, { type: 'error', text: '✖ Amount must be a positive number.' }]);
              break;
            }

            try {
              setHistory((prev) => [...prev, { type: 'system', text: `Logging income ₹${amount} (${category})...` }]);
              await api.addIncome({ amount, category, description, date: new Date().toISOString() });
              setHistory((prev) => [...prev, { type: 'success', text: `✔ Income of ₹${amount} logged successfully!` }]);
              if (onRefreshData) onRefreshData();
            } catch (err) {
              setHistory((prev) => [...prev, { type: 'error', text: `✖ Failed to add income: ${err.message}` }]);
            }
          }
          break;

        case 'add-expense':
          if (args.length < 3) {
            setHistory((prev) => [
              ...prev,
              { type: 'error', text: '✖ Missing arguments. Syntax: add-expense <amount> <category> <description>' },
              { type: 'info', text: 'Example: add-expense 350 Food Dinner with friends' },
            ]);
          } else {
            const amount = parseFloat(args[0]);
            const category = args[1];
            const description = args.slice(2).join(' ');

            if (isNaN(amount) || amount <= 0) {
              setHistory((prev) => [...prev, { type: 'error', text: '✖ Amount must be a positive number.' }]);
              break;
            }

            try {
              setHistory((prev) => [...prev, { type: 'system', text: `Logging expense ₹${amount} (${category})...` }]);
              await api.addExpense({ amount, category, description, date: new Date().toISOString() });
              setHistory((prev) => [...prev, { type: 'success', text: `✔ Expense of ₹${amount} logged successfully!` }]);
              if (onRefreshData) onRefreshData();
            } catch (err) {
              setHistory((prev) => [...prev, { type: 'error', text: `✖ Failed to add expense: ${err.message}` }]);
            }
          }
          break;

        default:
          setHistory((prev) => [
            ...prev,
            { type: 'error', text: `✖ Unknown command: "${command}". Type "help" for syntax.` },
          ]);
          break;
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="terminal-window w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-emerald-500/20 bg-[#0a0f1d] flex flex-col max-h-[80vh]">
        {/* Title Bar */}
        <div className="bg-[#111726] px-4 py-3 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
            <Terminal className="w-4 h-4" />
            <span>pocketify-live-terminal ~ session-active</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal logs */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="p-5 font-mono text-xs sm:text-sm overflow-y-auto flex-1 space-y-1.5 cursor-text min-h-[300px]"
        >
          {history.map((h, i) => {
            if (h.type === 'command') return <div key={i} className="text-sky-400 font-semibold">{h.text}</div>;
            if (h.type === 'system') return <div key={i} className="text-slate-400">{h.text}</div>;
            if (h.type === 'header') return <div key={i} className="text-amber-400 font-bold mt-2">{h.text}</div>;
            if (h.type === 'list') return <div key={i} className="text-slate-300 pl-2">{h.text}</div>;
            if (h.type === 'success') return <div key={i} className="text-emerald-400 font-semibold">{h.text}</div>;
            if (h.type === 'error') return <div key={i} className="text-rose-400 font-semibold">{h.text}</div>;
            if (h.type === 'info') return <div key={i} className="text-indigo-300">{h.text}</div>;
            return <div key={i} className="text-slate-300">{h.text}</div>;
          })}

          {/* Active input */}
          <div className="flex items-center gap-2 pt-2 text-emerald-400">
            <span className="select-none whitespace-nowrap font-bold">pocketify@cli:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleCommand}
              placeholder="e.g. add-expense 250 Food Starbucks"
              className="w-full bg-transparent text-slate-100 outline-none border-none font-mono text-sm focus:ring-0 p-0 placeholder:text-slate-600"
              spellCheck={false}
              autoComplete="off"
            />
          </div>
          <div ref={bottomRef} />
        </div>

        {/* Footer */}
        <div className="bg-[#0c1222] border-t border-slate-800 px-4 py-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Press <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700">Esc</kbd> to exit</span>
          <span className="text-emerald-400">Quick CLI Ready</span>
        </div>
      </div>
    </div>
  );
};

export default QuickTerminalDrawer;
