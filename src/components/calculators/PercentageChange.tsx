import { useState, useEffect } from 'react';
import { CalculatorLayout } from '../CalculatorLayout';
import { ResultDisplay } from '../ResultDisplay';
import { ArrowRight } from 'lucide-react';

export function PercentageChange() {
  const [fromValue, setFromValue] = useState<string>('');
  const [toValue, setToValue] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);
  const [isIncrease, setIsIncrease] = useState<boolean | null>(null);

  useEffect(() => {
    const from = parseFloat(fromValue);
    const to = parseFloat(toValue);
    if (!isNaN(from) && !isNaN(to) && from !== 0) {
      const change = ((to - from) / from) * 100;
      setResult(Math.abs(change));
      setIsIncrease(change >= 0);
    } else {
      setResult(null);
      setIsIncrease(null);
    }
  }, [fromValue, toValue]);

  return (
    <CalculatorLayout
      title="Percentage Change"
      description="Calculate increase or decrease."
      delay={0.3}
    >
      <div className="space-y-4">
        <div className="flex items-end gap-2">
          <div className="space-y-2 flex-1">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              From
            </label>
            <input
              type="number"
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
              placeholder="100"
              className="glass-input w-full rounded-lg px-4 py-3 text-lg font-semibold text-slate-900 placeholder-slate-300 dark:text-white dark:placeholder-slate-600"
            />
          </div>
          <div className="pb-4 text-slate-400">
            <ArrowRight size={20} />
          </div>
          <div className="space-y-2 flex-1">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              To
            </label>
            <input
              type="number"
              value={toValue}
              onChange={(e) => setToValue(e.target.value)}
              placeholder="150"
              className="glass-input w-full rounded-lg px-4 py-3 text-lg font-semibold text-slate-900 placeholder-slate-300 dark:text-white dark:placeholder-slate-600"
            />
          </div>
        </div>

        <ResultDisplay 
          label={isIncrease === null ? "Result" : isIncrease ? "Increase" : "Decrease"}
          value={result !== null ? `${result.toLocaleString(undefined, { maximumFractionDigits: 2 })}%` : null}
          className={isIncrease === true ? "border-emerald-500/20 bg-emerald-500/5" : isIncrease === false ? "border-rose-500/20 bg-rose-500/5" : ""}
        />
      </div>
    </CalculatorLayout>
  );
}
