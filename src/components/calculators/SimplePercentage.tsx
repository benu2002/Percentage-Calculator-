import { useState, useEffect } from 'react';
import { CalculatorLayout } from '../CalculatorLayout';
import { ResultDisplay } from '../ResultDisplay';

export function SimplePercentage() {
  const [percentage, setPercentage] = useState<string>('');
  const [value, setValue] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  useEffect(() => {
    const p = parseFloat(percentage);
    const v = parseFloat(value);
    if (!isNaN(p) && !isNaN(v)) {
      setResult((p / 100) * v);
    } else {
      setResult(null);
    }
  }, [percentage, value]);

  return (
    <CalculatorLayout
      title="Simple Percentage"
      description="Calculate a percentage of a value."
      delay={0.1}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Percentage
            </label>
            <div className="relative">
              <input
                type="number"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
                placeholder="20"
                className="glass-input w-full rounded-lg px-4 py-3 text-lg font-semibold text-slate-900 placeholder-slate-300 dark:text-white dark:placeholder-slate-600"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Of Value
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="150"
              className="glass-input w-full rounded-lg px-4 py-3 text-lg font-semibold text-slate-900 placeholder-slate-300 dark:text-white dark:placeholder-slate-600"
            />
          </div>
        </div>
        
        <ResultDisplay 
          label="Result" 
          value={result !== null ? result.toLocaleString(undefined, { maximumFractionDigits: 2 }) : null} 
        />
      </div>
    </CalculatorLayout>
  );
}
