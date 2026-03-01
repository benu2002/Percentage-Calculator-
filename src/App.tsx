/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { SimplePercentage } from './components/calculators/SimplePercentage';
import { PercentageOf } from './components/calculators/PercentageOf';
import { PercentageChange } from './components/calculators/PercentageChange';
import { motion } from 'motion/react';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 selection:bg-indigo-500/30 selection:text-indigo-600 dark:selection:text-indigo-400">
      <Header />
      
      <main className="container mx-auto px-4 py-8 pb-24 max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display sm:text-4xl">
            Calculate <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Anything</span>
          </h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Simple, fast, and free percentage calculators for your daily needs.
          </p>
        </motion.div>

        <div className="grid gap-6">
          <SimplePercentage />
          <PercentageOf />
          <PercentageChange />
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Percentage Calculator. All rights reserved.</p>
          <p className="mt-2 text-xs opacity-70">created by benubuilds</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
