import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface CalculatorLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function CalculatorLayout({ title, description, children, className, delay = 0 }: CalculatorLayoutProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={cn(
        "glass-panel relative overflow-hidden rounded-2xl p-6 transition-all hover:shadow-xl dark:hover:shadow-indigo-500/10",
        className
      )}
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">{title}</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      {children}
    </motion.div>
  );
}
