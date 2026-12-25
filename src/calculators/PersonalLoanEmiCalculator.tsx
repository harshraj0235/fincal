"use client";
import React, { useState, useMemo } from 'react';
import { DollarSign, IndianRupee, TrendingUp, Download, Share2, ArrowRight } from 'lucide-react';
import SEOHelmet from '@/components/SEOHelmet';

const PersonalLoanEmiCalculator: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState(300000);
  const [interestRate, setInterestRate] = useState(14);
  const [loanTenure, setLoanTenure] = useState(3);

  const calculations = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = loanTenure * 12;
    const emi = monthlyRate === 0 ? loanAmount / months : loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1); // EMI = P*R*(1+R)^N/((1+R)^N-1)
    const totalAmount = emi * months;
    const totalInterest = totalAmount - loanAmount;

    return {
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
      principal: loanAmount
    };
  }, [loanAmount, interestRate, loanTenure]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <>
      <SEOHelmet
        title="Personal Loan EMI Calculator 2026 India - Instant Personal Loan Calculator | MoneyCal"
        description="Calculate personal loan EMI instantly. Compare interest rates from all banks. Plan medical, wedding, travel expenses. Get instant approval estimate. Free personal loan Calculator 2026."
        keywords="personal loan EMI Calculator, personal loan Calculator India, instant personal loan, personal loan interest rate 2026, wedding loan Calculator, medical loan EMI"
        canonicalUrl="https://moneycal.in/calculators/personal-loan-emi-calculator"
      />

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              💵 Personal Loan EMI Calculator
            </h1>
            <p className="text-xl text-gray-700">Calculate instant personal loan EMI for weddings, medical, travel & more</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold mb-6">Loan Details</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Loan Amount</label>
                  <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full px-4 py-3 border-2 rounded-xl text-lg font-bold" />
                  <input type="range" min="50000" max="4000000" step="50000" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full mt-2" />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Interest Rate (% p.a.)</label>
                  <input type="number" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} step="0.1" className="w-full px-4 py-3 border-2 rounded-xl text-lg font-bold" />
                  <input type="range" min="10" max="20" step="0.1" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} className="w-full mt-2" />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Tenure (Years)</label>
                  <input type="number" value={loanTenure} onChange={(e) => setLoanTenure(Number(e.target.value))} className="w-full px-4 py-3 border-2 rounded-xl text-lg font-bold" />
                  <input type="range" min="1" max="5" value={loanTenure} onChange={(e) => setLoanTenure(Number(e.target.value))} className="w-full mt-2" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 text-white">
                <h2 className="text-2xl font-bold mb-4">Monthly EMI</h2>
                <div className="text-6xl font-black">{formatCurrency(calculations.emi)}</div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-purple-200">
                  <DollarSign className="h-12 w-12 text-purple-600 mb-3" />
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Principal</h3>
                  <p className="text-3xl font-black text-gray-900">{formatCurrency(calculations.principal)}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-orange-200">
                  <TrendingUp className="h-12 w-12 text-orange-600 mb-3" />
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Interest</h3>
                  <p className="text-3xl font-black text-gray-900">{formatCurrency(calculations.totalInterest)}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-200">
                  <IndianRupee className="h-12 w-12 text-pink-600 mb-3" />
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Payment</h3>
                  <p className="text-3xl font-black text-gray-900">{formatCurrency(calculations.totalAmount)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section data-batch4="hindi-faq" className="mx-auto w-full max-w-5xl px-4 py-8"><div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-xl font-bold text-slate-900">हिंदी में आम सवाल</h2><p className="mt-2 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900 leading-relaxed">अपडेट नोट (25 दिसंबर 2026): RBI ने 4 दिसंबर 2026 को repo rate 50 bps बढ़ाकर 6.00% किया (SDF 5.75%, MSF/Bank Rate 6.25%)। Floating-rate loan की EMI या tenure reset date पर बदल सकती है; fixed rate पर तुरंत असर नहीं पड़ता। पेज पर दी rate table indicative है — sanction letter की rate ही final मानें। EMI formula: EMI = P × R × (1+R)^N ÷ ((1+R)^N − 1), जहाँ R = सालाना ब्याज दर ÷ 1200 और N = महीनों की संख्या।</p><div className="border-b border-slate-100 py-3"><h3 className="font-semibold text-slate-800">Personal loan की EMI salary के कितने प्रतिशत से ज़्यादा नहीं होनी चाहिए?</h3><p className="text-sm text-slate-600 mt-1 leading-relaxed">कुल EMI net salary के 40% के अंदर रखना सुरक्षित माना जाता है। Bank FOIR के हिसाब से इससे ज़्यादा भी दे सकता है, लेकिन बचत और आपातकालीन खर्च के लिए जगह छोड़ें।</p></div><div className="border-b border-slate-100 py-3"><h3 className="font-semibold text-slate-800">Personal loan tenure 3 साल रखें या 5 साल?</h3><p className="text-sm text-slate-600 mt-1 leading-relaxed">5 साल में EMI कम होगी लेकिन कुल ब्याज काफ़ी बढ़ेगा। अगर 3 साल की EMI budget में आती है तो वही कुल लागत में सस्ता पड़ता है।</p></div><h3 className="mt-4 font-semibold text-slate-800">संबंधित calculators</h3><ul className="mt-1 list-disc pl-5 text-sm space-y-1"><li><a className="text-blue-700 hover:underline" href="/calculators/personal-loan-calculator">Personal Loan Calculator</a></li><li><a className="text-blue-700 hover:underline" href="/calculators/loan-affordability-calculator">Loan Affordability</a></li><li><a className="text-blue-700 hover:underline" href="/calculators/emi-calculator">EMI Calculator</a></li></ul></div></section>

    </>
  );
};

export default PersonalLoanEmiCalculator;

