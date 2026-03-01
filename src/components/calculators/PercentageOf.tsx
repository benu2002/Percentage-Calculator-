import { useState, useEffect } from 'react';
import { CalculatorLayout } from '../CalculatorLayout';
import { ResultDisplay } from '../ResultDisplay';

export function PercentageOf() {
  const [part, setPart] = useState<string>('');
  const [total, setTotal] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  useEffect(() => {
    const p = parseFloat(part);
    const t = parseFloat(total);
    if (!isNaN(p) && !isNaN(t) && t !== 0) {
      setResult((p / t) * 100);
    } else {
      setResult(null);
    }
  }, [part, total]);

  return (
    <CalculatorLayout
      title="Percentage Of"
      description="Find what percentage X is of Y."
      delay={0.2}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Value (X)
            </label>
            <input
              type="number"
              value={part}
              onChange={(e) => setPart(e.target.value)}
              placeholder="25"
              className="glass-input w-full rounded-lg px-4 py-3 text-lg font-semibold text-slate-900 placeholder-slate-300 dark:text-white dark:placeholder-slate-600"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total (Y)
            </label>
            <input
              type="number"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              placeholder="100"
              className="glass-input w-full rounded-lg px-4 py-3 text-lg font-semibold text-slate-900 placeholder-slate-300 dark:text-white dark:placeholder-slate-600"
            />
          </div>
        </div>

        <ResultDisplay 
          label="Result" 
          value={result !== null ? `${result.toLocaleString(undefined, { maximumFractionDigits: 2 })}%` : null} 
        />
      </div>
    </CalculatorLayout>
  );
}
