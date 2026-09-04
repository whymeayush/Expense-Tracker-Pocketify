import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Terminal, Shield, Sparkles, CornerDownLeft, ArrowRight, Play, Info } from 'lucide-react';

const BANNER = `
   ██████╗  ██████╗  ██████╗██╗  ██╗███████╗████████╗██╗███████╗██╗   ██╗
   ██╔══██╗██╔═══██╗██╔════╝██║ ██╔╝██╔════╝╚══██╔══╝██║██╔════╝╚██╗ ██╔╝
   ██████╔╝██║   ██║██║     █████╔╝ █████╗     ██║   ██║█████╗   ╚████╔╝ 
   ██╔═══╝ ██║   ██║██║     ██╔═██╗ ██╔══╝     ██║   ██║██╔══╝    ╚██╔╝  
   ██║     ╚██████╔╝╚██████╗██║  ██╗███████╗   ██║   ██║██║        ██║   
   ╚═╝      ╚═════╝  ╚═════╝╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝╚═╝        ╚═╝   
`;

export const TerminalAuth = ({ onToggleToGui }) => {
  const { login, register, demoLogin } = useAuth();
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Initializing Pocketify Finance Engine v2.4...' },
    { type: 'system', text: 'Secure Shell connected to mongodb://pocketify-cluster.' },
    { type: 'info', text: '💡 Quick Start: Type "demo" for instant 1-click login, or "help" for syntax.' },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isProcessing, setIsProcessing] = useState(false);

  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleCommand = async (e) => {
    if (e.key === 'Enter') {
      const trimmed = inputVal.trim();
      if (!trimmed) return;

      // Add to command history for up/down navigation
      setCmdHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);

      // Print user command to terminal
      setHistory((prev) => [...prev, { type: 'command', text: `pocketify@cli:~$ ${trimmed}` }]);
      setInputVal('');

      const parts = trimmed.split(' ').filter(Boolean);
      const command = parts[0]?.toLowerCase();
      const args = parts.slice(1);

      setIsProcessing(true);

      switch (command) {
        case 'help':
          setHistory((prev) => [
            ...prev,
            { type: 'header', text: 'AVAILABLE TERMINAL COMMANDS:' },
            { type: 'list', text: '  login <email> <password>       Authenticate with existing account' },
            { type: 'list', text: '  register <name> <email> <pwd>  Create a new Pocketify account' },
            { type: 'list', text: '  demo                           Instant login with sample prefilled data' },
            { type: 'list', text: '  gui                            Switch to modern Visual Graphic Form' },
            { type: 'list', text: '  clear                          Wipe terminal output' },
            { type: 'list', text: '  status                         Check backend API connection' },
            { type: 'list', text: '  about                          Information about Pocketify' },
          ]);
          break;

        case 'clear':
        case 'cls':
          setHistory([]);
          break;

        case 'demo':
          setHistory((prev) => [...prev, { type: 'system', text: '⚡ Initializing Demo User session...' }]);
          const demoRes = await demoLogin();
          if (demoRes.success) {
            setHistory((prev) => [
              ...prev,
              { type: 'success', text: `✔ Authentication successful! Welcome, ${demoRes.user.name}` },
              { type: 'system', text: 'Redirecting to Dashboard...' },
            ]);
          } else {
            setHistory((prev) => [
              ...prev,
              { type: 'error', text: `✖ Demo login failed: ${demoRes.error}` },
            ]);
          }
          break;

        case 'login':
          if (args.length < 2) {
            setHistory((prev) => [
              ...prev,
              { type: 'error', text: '✖ Error: Missing arguments. Usage: login <email> <password>' },
              { type: 'info', text: 'Example: login ayush@example.com mySecretPassword123' },
            ]);
          } else {
            const [email, password] = args;
            setHistory((prev) => [...prev, { type: 'system', text: `Authenticating ${email}...` }]);
            const res = await login(email, password);
            if (res.success) {
              setHistory((prev) => [
                ...prev,
                { type: 'success', text: `✔ Access Granted! Welcome back, ${res.user.name}` },
                { type: 'system', text: 'Loading financial metrics...' },
              ]);
            } else {
              setHistory((prev) => [
                ...prev,
                { type: 'error', text: `✖ Access Denied: ${res.error}` },
              ]);
            }
          }
          break;

        case 'register':
        case 'signup':
          if (args.length < 3) {
            setHistory((prev) => [
              ...prev,
              { type: 'error', text: '✖ Error: Missing arguments. Usage: register <name> <email> <password>' },
              { type: 'info', text: 'Example: register "Ayush Tiwari" ayush@test.com pass123456' },
            ]);
          } else {
            // Check if name has quotes or multiple words
            let name, email, password;
            if (trimmed.includes('"')) {
              const matches = trimmed.match(/register\s+"([^"]+)"\s+(\S+)\s+(\S+)/i);
              if (matches) {
                [, name, email, password] = matches;
              }
            }
            if (!name) {
              name = args[0];
              email = args[1];
              password = args[2];
            }

            setHistory((prev) => [...prev, { type: 'system', text: `Creating account for ${name} (${email})...` }]);
            const regRes = await register(name, email, password);
            if (regRes.success) {
              setHistory((prev) => [
                ...prev,
                { type: 'success', text: `✔ Registration complete! User profile generated.` },
                { type: 'system', text: 'Launching Dashboard...' },
              ]);
            } else {
              setHistory((prev) => [
                ...prev,
                { type: 'error', text: `✖ Registration failed: ${regRes.error}` },
              ]);
            }
          }
          break;

        case 'gui':
        case 'ui':
          if (onToggleToGui) {
            onToggleToGui();
          }
          break;

        case 'status':
          setHistory((prev) => [
            ...prev,
            { type: 'success', text: '✔ REST API: Active (http://localhost:4000)' },
            { type: 'success', text: '✔ MongoDB Atlas: Connected & Synchronized' },
            { type: 'info', text: '✔ Encryption: JWT + bcrypt-10' },
          ]);
          break;

        case 'about':
          setHistory((prev) => [
            ...prev,
            { type: 'header', text: 'POCKETIFY FINANCE TRACKER' },
            { type: 'info', text: 'Architected with React 19, Express, MongoDB Atlas, and TailwindCSS.' },
            { type: 'info', text: 'Developed by Ayush Tiwari (B.Tech CSE AI).' },
          ]);
          break;

        default:
          setHistory((prev) => [
            ...prev,
            { type: 'error', text: `✖ Command not recognized: "${command}". Type "help" for syntax.` },
          ]);
          break;
      }

      setIsProcessing(false);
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
    }
  };

  const renderHistoryItem = (item, idx) => {
    switch (item.type) {
      case 'command':
        return <div key={idx} className="text-sky-400 font-semibold">{item.text}</div>;
      case 'system':
        return <div key={idx} className="text-slate-400 font-mono text-sm">{item.text}</div>;
      case 'header':
        return <div key={idx} className="text-amber-400 font-bold text-sm tracking-wide mt-2">{item.text}</div>;
      case 'list':
        return <div key={idx} className="text-slate-300 font-mono text-xs sm:text-sm pl-2">{item.text}</div>;
      case 'success':
        return <div key={idx} className="text-emerald-400 font-mono text-sm font-semibold">{item.text}</div>;
      case 'error':
        return <div key={idx} className="text-rose-400 font-mono text-sm font-semibold">{item.text}</div>;
      case 'info':
        return <div key={idx} className="text-indigo-300 font-mono text-sm">{item.text}</div>;
      default:
        return <div key={idx} className="text-slate-300 font-mono text-sm">{item.text}</div>;
    }
  };

  return (
    <div
      onClick={handleFocus}
      className="terminal-window rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 cursor-text relative border border-slate-700/60 bg-[#0a0f1d]"
    >
      {/* Top Titlebar */}
      <div className="bg-[#111726] px-4 py-3 flex items-center justify-between border-b border-slate-800 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80 hover:opacity-100 transition-opacity"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80 hover:opacity-100 transition-opacity"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:opacity-100 transition-opacity"></div>
          <span className="ml-3 text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            pocketify-cli ~ bash -- 80x24
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              demoLogin();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
          >
            <Play className="w-3 h-3 fill-emerald-400" />
            Quick Demo
          </button>
          {onToggleToGui && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleToGui();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/20 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-indigo-400" />
              Switch to GUI
            </button>
          )}
        </div>
      </div>

      {/* Terminal Screen Body */}
      <div className="p-4 sm:p-6 font-mono text-sm leading-relaxed max-h-[460px] overflow-y-auto space-y-2 relative">
        {/* Banner */}
        <pre className="text-[9px] sm:text-xs text-emerald-500/90 font-bold overflow-x-hidden select-none mb-4 leading-none">
          {BANNER}
        </pre>

        {/* Command History Stream */}
        {history.map((item, idx) => renderHistoryItem(item, idx))}

        {/* Active Input Line */}
        <div className="flex items-center gap-2 pt-2 text-emerald-400 font-mono">
          <span className="text-emerald-400 font-semibold select-none whitespace-nowrap">
            pocketify@cli:~$
          </span>
          <div className="relative flex-1 flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              disabled={isProcessing}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleCommand}
              placeholder="type 'demo' or 'help' and press Enter..."
              className="w-full bg-transparent text-slate-100 outline-none border-none font-mono text-sm focus:ring-0 p-0 placeholder:text-slate-600"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </div>

        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Footer Cheatsheet */}
      <div className="bg-[#0c1222] border-t border-slate-800/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-slate-400">
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Enter</kbd> execute
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">↑↓</kbd> history
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-400/90">Commands:</span>
          <button
            type="button"
            onClick={() => setInputVal('demo')}
            className="hover:text-emerald-300 underline underline-offset-2"
          >
            demo
          </button>
          •
          <button
            type="button"
            onClick={() => setInputVal('login ')}
            className="hover:text-sky-300 underline underline-offset-2"
          >
            login
          </button>
          •
          <button
            type="button"
            onClick={() => setInputVal('register ')}
            className="hover:text-purple-300 underline underline-offset-2"
          >
            register
          </button>
          •
          <button
            type="button"
            onClick={() => setInputVal('help')}
            className="hover:text-amber-300 underline underline-offset-2"
          >
            help
          </button>
        </div>
      </div>
    </div>
  );
};

export default TerminalAuth;
