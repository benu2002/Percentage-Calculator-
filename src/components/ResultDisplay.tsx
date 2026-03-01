import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface ResultDisplayProps {
  label: string;
  value: string | number | null;
  className?: string;
}

export function ResultDisplay({ label, value, className }: ResultDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (value === null) return;
    navigator.clipboard.writeText(String(value));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("mt-6 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </span>
        <button
          onClick={handleCopy}
          disabled={value === null}
          className="group relative flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white hover:text-indigo-500 hover:shadow-sm dark:hover:bg-slate-700 dark:hover:text-indigo-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Copy result"
        >
          <AnimatePresence mode='wait'>
            {copied ? (
              <motion.div
                key="check"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Check size={16} className="text-emerald-500" />
              </motion.div>
            ) : (
              <motion.div
                key="copy"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Copy size={16} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
      <div className="mt-1 overflow-hidden">
        <motion.div
          key={String(value)}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display truncate"
        >
          {value !== null ? value : '---'}
        </motion.div>
      </div>
    </div>
  );
}
