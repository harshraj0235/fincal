"use client";
import React, { useState, useMemo, useEffect } from 'react';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, PieChart, Pie, Sector } from 'recharts';

import { CalculatorContentWrapper } from '@/components/CalculatorContentWrapper';
import { computeIncomeTax, DEFAULT_TAX_YEAR, TAX_YEARS, type AgeBand, type TaxYear } from '@/lib/tax/incomeTax';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/* ═══════════════════════════════════════════════════════
   INCOME TAX CALCULATOR — FY 2026-27 (rules unchanged by Budget 2026)
   ═══════════════════════════════════════════════════════ */

export default function IncomeTaxCalculator() {
  const [grossIncome, setGrossIncome] = useState(1200000);
  const [age, setAge] = useState<30 | 60 | 80>(30);
  const [regime, setRegime] = useState<'new' | 'old'>('new');
  const [taxYear, setTaxYear] = useState<TaxYear>(DEFAULT_TAX_YEAR);
  
  // Deductions
  const [deduction80c, setDeduction80c] = useState(0); // Max 1.5L
  const [deduction80ccd, setDeduction80ccd] = useState(0); // NPS Max 50k
  const [deduction80d, setDeduction80d] = useState(0); // Health insurance Max 75k
  const [hraExemption, setHraExemption] = useState(0);
  const [homeLoanInterest, setHomeLoanInterest] = useState(0); // Max 2L
  const [otherDeductions, setOtherDeductions] = useState(0);

  // Sync direct input states
  const [inputIncome, setInputIncome] = useState(grossIncome.toString());
  useEffect(() => { setInputIncome(grossIncome.toString()); }, [grossIncome]);

  const handleIncomeInput = (v: string) => {
    setInputIncome(v);
    const n = parseFloat(v.replace(/[^0-9]/g, ''));
    if (!isNaN(n) && n >= 0 && n <= 100000000) setGrossIncome(n);
  };

  const calculations = useMemo(() => {
    // All slabs, rebates, surcharge and cess come from the shared, tested module (src/lib/tax/incomeTax.ts).
    const ageBand: AgeBand = age >= 80 ? 'above80' : age >= 60 ? '60to80' : 'below60';

    // Old-regime deductions, capped at their statutory limits.
    const capped80c = Math.min(deduction80c, 150000);
    const capped80ccd = Math.min(deduction80ccd, 50000);
    const capped80d = Math.min(deduction80d, age >= 60 ? 100000 : 75000);
    const cappedHomeLoan = Math.min(homeLoanInterest, 200000);
    const oldDeductions = capped80c + capped80ccd + capped80d + hraExemption + cappedHomeLoan + otherDeductions;

    const resNew = computeIncomeTax({ year: taxYear, regime: 'new', age: ageBand, salary: grossIncome });
    const resOld = computeIncomeTax({ year: taxYear, regime: 'old', age: ageBand, salary: grossIncome, deductions: oldDeductions });

    return {
      taxableOld: resOld.taxableIncome,
      taxableNew: resNew.taxableIncome,
      totalOldDeductions: resOld.standardDeduction + resOld.deductions,
      sdNew: resNew.standardDeduction,
      sdOld: resOld.standardDeduction,
      finalTaxOld: resOld.totalTax,
      finalTaxNew: resNew.totalTax,
      resNew,
      resOld,
      diff: Math.abs(resOld.totalTax - resNew.totalTax),
      betterRegime: resOld.totalTax < resNew.totalTax ? 'old' : 'new'
    };
  }, [taxYear, grossIncome, age, deduction80c, deduction80ccd, deduction80d, hraExemption, homeLoanInterest, otherDeductions]);

  // Selected regime stats
  const activeTax = regime === 'new' ? calculations.finalTaxNew : calculations.finalTaxOld;
  const activeTaxable = regime === 'new' ? calculations.taxableNew : calculations.taxableOld;
  const netIncome = grossIncome - activeTax;
  const effectiveRate = grossIncome > 0 ? (activeTax / grossIncome) * 100 : 0;

  // Chart Data
  const comparisonData = [
    { name: 'Old Regime', tax: Math.round(calculations.finalTaxOld) },
    { name: 'New Regime', tax: Math.round(calculations.finalTaxNew) }
  ];

  const pieData = [
    { name: 'Net Income', value: netIncome, color: '#10b981' },
    { name: 'Total Tax', value: activeTax, color: '#f43f5e' }
  ];

  return (
    <>
      

      <style>{`
        .tax-premium {
          --tax-accent: #3b82f6;
          --tax-success: #10b981;
          font-family: 'Inter', sans-serif;
        }
        .tax-glass {
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 24px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.02);
        }
        .tax-hero-gradient {
          background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #3b82f6 100%);
        }
        .tax-slider { -webkit-appearance: none; width: 100%; height: 6px; border-radius: 8px; outline: none; background: linear-gradient(90deg, #bfdbfe, #3b82f6); }
        .tax-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: white; border: 3px solid #3b82f6; cursor: pointer; transition: transform 0.15s; }
        .tax-slider::-webkit-slider-thumb:hover { transform: scale(1.15); }
        .tax-input { width: 100px; padding: 8px; border: 1.5px solid #e2e8f0; border-radius: 10px; font-weight: 700; text-align: right; outline: none; transition: border 0.2s; }
        .tax-input:focus { border-color: #3b82f6; }
        .tax-badge { display: inline-flex; align-items: center; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.5px; }
      `}</style>

      <div className="tax-premium min-h-screen bg-slate-50">
        <header className="tax-hero-gradient text-white py-12 px-4 rounded-b-[40px] mb-10 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="tax-badge bg-emerald-500/20 text-emerald-300 mb-4 border border-emerald-500/30">
              ✓ FY 2026-27 (AY 2027-28) · Budget 2026 rules
            </div>
            <h1 className="text-3xl md:text-5xl font-black mb-4">Income Tax Calculator</h1>
            <p className="text-lg text-blue-200 font-medium">Compare Old vs. New Regime instantly using the latest Govt slabs and standard deductions.</p>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-8 items-start pb-12">
          
          {/* Left Column: Inputs */}
          <div className="tax-glass p-8">
            <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span> Income Details
            </h2>

            <div className="space-y-8">
              {/* Gross Income */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Annual Income</label>
                  <input type="text" value={inputIncome} onChange={(e) => handleIncomeInput(e.target.value)} className="tax-input w-28" />
                </div>
                <input type="range" min="300000" max="50000000" step="50000" value={grossIncome} onChange={(e) => setGrossIncome(Number(e.target.value))} className="tax-slider" />
                <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400">
                  <span>₹3L</span>
                  <span className="text-blue-600 font-black">{formatCurrency(grossIncome)}</span>
                  <span>₹5Cr</span>
                </div>
              </div>

              {/* Tax year */}
              <div>
                <label htmlFor="tax-year" className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Financial Year</label>
                <select id="tax-year" value={taxYear} onChange={(e) => setTaxYear(e.target.value as TaxYear)} className="w-full p-3 rounded-xl border border-slate-200 font-bold text-slate-700">
                  {TAX_YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>

              {/* Age Selection */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Age Group</label>
                <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
                  {[30, 60, 80].map((a) => (
                    <button key={a} onClick={() => setAge(a as any)} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${age === a ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                      {a === 30 ? '< 60 Yrs' : a === 60 ? '60 - 80 Yrs' : '> 80 Yrs'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <h2 className="text-xl font-black text-slate-900">Tax Deductions (Old Regime)</h2>
                </div>
                <p className="text-xs text-slate-500 mb-6 font-medium">These apply primarily to the Old Regime to reduce your taxable income.</p>

                <div className="space-y-4">
                  {[
                    { label: '80C Investments (EPF, PPF, ELSS)', val: deduction80c, set: setDeduction80c, max: 150000 },
                    { label: '80CCD(1B) NPS', val: deduction80ccd, set: setDeduction80ccd, max: 50000 },
                    { label: '80D Health Insurance', val: deduction80d, set: setDeduction80d, max: age >= 60 ? 100000 : 75000 },
                    { label: 'HRA Exemption', val: hraExemption, set: setHraExemption, max: 2000000 },
                    { label: 'Home Loan Interest (Sec 24b)', val: homeLoanInterest, set: setHomeLoanInterest, max: 200000 },
                    { label: 'Other Deductions', val: otherDeductions, set: setOtherDeductions, max: 1000000 }
                  ].map((field, idx) => (
                    <div key={idx} className="flex justify-between items-center group">
                      <label className="text-sm font-bold text-slate-600 group-hover:text-blue-600 transition-colors">{field.label}</label>
                      <input 
                        type="number" 
                        value={field.val || ''} 
                        onChange={(e) => field.set(Math.min(field.max, Number(e.target.value)))} 
                        className="tax-input"
                        placeholder="₹0"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="space-y-6">
            
            {/* The Winner Banner */}
            <div className={`p-6 rounded-2xl border shadow-sm ${calculations.betterRegime === 'new' ? 'bg-emerald-50 border-emerald-200' : 'bg-blue-50 border-blue-200'}`}>
              <div className="flex gap-4 items-center mb-2">
                <span className="text-3xl">🏆</span>
                <div>
                  <h3 className={`text-lg font-black ${calculations.betterRegime === 'new' ? 'text-emerald-800' : 'text-blue-800'}`}>
                    {calculations.betterRegime === 'new' ? 'New Tax Regime' : 'Old Tax Regime'} is better!
                  </h3>
                  <p className={`text-sm font-medium ${calculations.betterRegime === 'new' ? 'text-emerald-700' : 'text-blue-700'}`}>
                    You save <strong>{formatCurrency(calculations.diff)}</strong> by choosing this regime.
                  </p>
                </div>
              </div>
            </div>

            <div className="tax-glass p-8">
              {/* Regime Selector */}
              <div className="flex bg-slate-100 rounded-xl p-1 gap-1 mb-8">
                <button onClick={() => setRegime('new')} className={`flex-1 py-3 text-sm font-black rounded-lg transition-all ${regime === 'new' ? 'bg-white text-emerald-600 shadow-sm border border-emerald-100' : 'text-slate-500'}`}>
                  New Regime
                </button>
                <button onClick={() => setRegime('old')} className={`flex-1 py-3 text-sm font-black rounded-lg transition-all ${regime === 'old' ? 'bg-white text-blue-600 shadow-sm border border-blue-100' : 'text-slate-500'}`}>
                  Old Regime
                </button>
              </div>

              <div className="text-center mb-8">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Total Tax Payable</p>
                <p className={`text-5xl md:text-6xl font-black mb-1 ${regime === 'new' ? 'text-emerald-500' : 'text-blue-500'}`}>
                  {formatCurrency(Math.round(activeTax))}
                </p>
                <p className="text-xs font-bold text-slate-400 mt-2">
                  Taxable Income: <span className="text-slate-700">{formatCurrency(Math.round(activeTaxable))}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Standard Deduction</p>
                  <p className="text-xl font-black text-slate-800">{formatCurrency(regime === 'new' ? calculations.sdNew : calculations.sdOld)}</p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Effective Rate</p>
                  <p className="text-xl font-black text-slate-800">{effectiveRate.toFixed(1)}%</p>
                </div>
              </div>

              {/* Charts */}
              <div className="h-64 mt-4 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }} dy={10} />
                    <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontWeight: 700 }} formatter={(val: any) => `₹${val.toLocaleString('en-IN')}`} />
                    <Bar dataKey="tax" radius={[6, 6, 0, 0]}>
                      {comparisonData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.name.includes('New') ? '#10b981' : '#3b82f6'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="tax-glass p-8 text-center flex flex-col items-center justify-center">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Income Breakdown</h3>
                <div className="h-48 w-full max-w-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip formatter={(val: any) => `₹${val.toLocaleString('en-IN')}`} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex gap-6 mt-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Net Income</div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><span className="w-3 h-3 rounded-full bg-rose-500"></span> Tax</div>
                </div>
            </div>
          </div>
        </div>

        {/* Informational Content below */}
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <section className="tax-glass p-6 md:p-8 mb-8" aria-labelledby="slab-heading">
            <h2 id="slab-heading" className="text-2xl font-black text-slate-900 mb-2">Income tax slabs for {taxYear}</h2>
            <p className="text-sm text-slate-600 mb-4">Budget 2026 (1 February 2026) kept the slabs and rates of both regimes unchanged for FY 2026-27, so they match FY 2025-26 (Finance Act 2025). The Income-tax Act, 2025 applies from 1 April 2026.</p>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <table className="w-full border-collapse">
                <caption className="text-left font-bold text-slate-800 mb-2">New regime (default)</caption>
                <thead><tr><th className="border p-2 bg-slate-100 text-left">Taxable income</th><th className="border p-2 bg-slate-100">Rate</th></tr></thead>
                <tbody>
                  {[['Up to ₹4 lakh','Nil'],['₹4–8 lakh','5%'],['₹8–12 lakh','10%'],['₹12–16 lakh','15%'],['₹16–20 lakh','20%'],['₹20–24 lakh','25%'],['Above ₹24 lakh','30%']].map(([a,b]) => <tr key={a}><td className="border p-2">{a}</td><td className="border p-2 text-center">{b}</td></tr>)}
                </tbody>
              </table>
              <table className="w-full border-collapse">
                <caption className="text-left font-bold text-slate-800 mb-2">Old regime (below 60)</caption>
                <thead><tr><th className="border p-2 bg-slate-100 text-left">Taxable income</th><th className="border p-2 bg-slate-100">Rate</th></tr></thead>
                <tbody>
                  {[['Up to ₹2.5 lakh','Nil'],['₹2.5–5 lakh','5%'],['₹5–10 lakh','20%'],['Above ₹10 lakh','30%']].map(([a,b]) => <tr key={a}><td className="border p-2">{a}</td><td className="border p-2 text-center">{b}</td></tr>)}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-4">Method: standard deduction (₹75,000 new / ₹50,000 old, salaried and pensioners), slab tax, Section 87A rebate (new regime: up to ₹60,000 when taxable income ≤ ₹12 lakh, with marginal relief; old regime: up to ₹12,500 when ≤ ₹5 lakh), surcharge above ₹50 lakh with marginal relief (new regime capped at 25%), then 4% health and education cess. Special-rate income (capital gains, lottery) is not included. General information, not tax advice; check <a className="underline" href="https://www.incometaxindia.gov.in" rel="noopener">incometaxindia.gov.in</a> before filing.</p>
          </section>
          <CalculatorContentWrapper
            title="Old vs New Tax Regime for FY 2026-27"
            description="The new regime is the default. It offers lower slab rates, a ₹75,000 standard deduction for salaried people and pensioners, and no tax up to ₹12 lakh of taxable income (about ₹12.75 lakh salary) thanks to the Section 87A rebate. In exchange, most deductions such as 80C, 80D, HRA and home-loan interest are not allowed. The old regime keeps those deductions but has higher rates."
            benefits={[
              "Compare both regimes side by side for FY 2026-27 or FY 2025-26.",
              "Applies the ₹12 lakh rebate with marginal relief, the surcharge with marginal relief, and the 4% cess.",
              "See exactly how 80C, 80D, NPS, HRA and home-loan interest change your old-regime tax.",
              "Uses one tested tax engine shared across MoneyCal's tax tools."
            ]}
            howToSteps={[
              { step: "Enter Gross Income", details: "Input your total salary and other income before any deductions." },
              { step: "Select Age", details: "Senior citizens get a higher basic exemption limit in the Old Regime." },
              { step: "Add Deductions", details: "Enter your PPF, ELSS, Health Insurance, and HRA to see if the Old Regime beats the New Regime." },
              { step: "Compare", details: "The calculator instantly reveals the winner and exactly how much tax you save." }
            ]}
            examples={[]}
            tips={[
              "The ₹75,000 standard deduction (new regime) applies only to salary and pension income.",
              "Under the new regime, no tax is payable when taxable income is up to ₹12 lakh, thanks to the Section 87A rebate. The rebate does not cover special-rate income such as capital gains.",
              "If you have high deductions (Rent, Home Loan, 80C), the Old Regime might still be better."
            ]}
            mistakes={[]}
            faqs={[
              { question: "What are the new tax regime slabs for FY 2026-27?", answer: "Up to ₹4 lakh: nil; ₹4–8 lakh: 5%; ₹8–12 lakh: 10%; ₹12–16 lakh: 15%; ₹16–20 lakh: 20%; ₹20–24 lakh: 25%; above ₹24 lakh: 30%. Budget 2026 kept these unchanged from FY 2025-26." },
              { question: "Is income up to ₹12 lakh tax-free in the new regime?", answer: "Yes. If taxable income is ₹12 lakh or less, the Section 87A rebate (up to ₹60,000) cancels the tax. For salaried people the ₹75,000 standard deduction means a salary of up to ₹12.75 lakh pays no tax. Just above ₹12 lakh, marginal relief limits tax to the income above ₹12 lakh." },
              { question: "Is the standard deduction available in the new regime?", answer: "Yes. Salaried individuals and pensioners get ₹75,000 under the new regime and ₹50,000 under the old regime." }
            ]}
            relatedCalculators={[]}
            lastUpdated="2026-12-06"
            calculatorId="income-tax-calculator"
          />
        </div>
      </div>
    </>
  );
}
