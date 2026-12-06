"use client";
import React, { useMemo, useState } from 'react';
import { averagePrice, sharesForTarget, type Lot } from '@/lib/finance/stockAverage';

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);

export const StockAverageCalculator: React.FC = () => {
  const [lots, setLots] = useState<Lot[]>([{ quantity: 100, price: 250 }, { quantity: 50, price: 200 }]);
  const [currentPrice, setCurrentPrice] = useState(210);
  const [targetAvg, setTargetAvg] = useState(220);

  const result = useMemo(() => averagePrice(lots), [lots]);
  const needed = useMemo(() => sharesForTarget(lots, currentPrice, targetAvg), [lots, currentPrice, targetAvg]);
  const pnl = result.quantity * currentPrice - result.invested;

  const update = (i: number, key: keyof Lot, value: number) =>
    setLots((prev) => prev.map((l, j) => (j === i ? { ...l, [key]: Math.max(0, value) } : l)));

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Stock Average Calculator</h1>
        <p className="text-gray-600 mt-2">
          Find your average buy price after buying the same share at different prices, your profit or loss at today&apos;s price, and how many more
          shares you would need to buy to bring the average to a target.
        </p>
      </header>

      <section className="bg-white rounded-xl border border-gray-200 p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Purchase</th>
              <th className="py-2">Quantity</th>
              <th className="py-2">Buy price (₹)</th>
              <th className="py-2 text-right">Amount</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {lots.map((l, i) => (
              <tr key={i} className="border-b last:border-0">
                <td className="py-2">#{i + 1}</td>
                <td className="py-2">
                  <input aria-label={`Quantity ${i + 1}`} type="number" min={0} value={l.quantity} onChange={(e) => update(i, 'quantity', Number(e.target.value) || 0)} className="w-24 p-1.5 border rounded" />
                </td>
                <td className="py-2">
                  <input aria-label={`Price ${i + 1}`} type="number" min={0} step={0.05} value={l.price} onChange={(e) => update(i, 'price', Number(e.target.value) || 0)} className="w-28 p-1.5 border rounded" />
                </td>
                <td className="py-2 text-right">{inr(l.quantity * l.price)}</td>
                <td className="py-2 text-right">
                  {lots.length > 1 && (
                    <button type="button" onClick={() => setLots((p) => p.filter((_, j) => j !== i))} className="text-red-600 text-xs" aria-label={`Remove purchase ${i + 1}`}>
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" onClick={() => setLots((p) => [...p, { quantity: 10, price: currentPrice }])} className="mt-3 px-3 py-1.5 text-sm rounded border border-blue-300 text-blue-700">
          + Add purchase
        </button>
      </section>

      <section className="grid sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-xs text-gray-500">Average buy price</p>
          <p className="text-2xl font-bold">{inr(result.average)}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-xs text-gray-500">Total shares · invested</p>
          <p className="text-lg font-bold">{result.quantity} · {inr(result.invested)}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-4">
          <label htmlFor="cmp" className="text-xs text-gray-500 block">Current market price (₹)</label>
          <input id="cmp" type="number" min={0} step={0.05} value={currentPrice} onChange={(e) => setCurrentPrice(Number(e.target.value) || 0)} className="w-full p-1.5 border rounded mt-1" />
          <p className={`text-sm font-semibold mt-1 ${pnl >= 0 ? 'text-green-700' : 'text-red-600'}`}>
            {pnl >= 0 ? 'Profit' : 'Loss'}: {inr(Math.abs(pnl))} ({result.invested ? ((pnl / result.invested) * 100).toFixed(2) : '0.00'}%)
          </p>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-5 mt-6">
        <h2 className="text-lg font-semibold mb-2">Reach a target average</h2>
        <label htmlFor="target" className="text-sm text-gray-600">Target average price (₹)</label>
        <input id="target" type="number" min={0} step={0.05} value={targetAvg} onChange={(e) => setTargetAvg(Number(e.target.value) || 0)} className="ml-2 w-28 p-1.5 border rounded" />
        <p className="mt-3 text-sm">
          {needed
            ? <>Buy <strong>{needed}</strong> more shares at {inr(currentPrice)} (about {inr(needed * currentPrice)}) to bring your average to {inr(targetAvg)}.</>
            : 'This target cannot be reached by buying at the current price. The target has to lie between the current price and your present average.'}
        </p>
      </section>

      <article className="prose max-w-none mt-8">
        <h2>How the average price is calculated</h2>
        <p>Average buy price = total amount invested ÷ total number of shares. For example, 100 shares at ₹250 and 50 shares at ₹200 cost ₹35,000 for 150 shares, an average of ₹233.33.</p>
        <p>
          Averaging down lowers your break-even price but also increases how much money you have in one stock. Check why the price fell before adding more.
          Brokerage, STT and other charges are not included here.
        </p>
        <p className="text-sm text-gray-500">For education only; not investment advice.</p>
      </article>
    </div>
  );
};

export default StockAverageCalculator;
