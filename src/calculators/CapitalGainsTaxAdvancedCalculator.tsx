"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatCurrency } from '@/utils/calculatorUtils';
import { Sliders, DollarSign, TrendingUp } from 'lucide-react';
import { BarChart } from '@/components/BarChart';
import SEOHelmet from '@/components/SEOHelmet';

type AssetType = 'equity' | 'debt' | 'property' | 'gold' | 'crypto';
type HoldingPeriod = 'shortTerm' | 'longTerm';

export const CapitalGainsTaxAdvancedCalculator: React.FC = () => {
  const [assetType, setAssetType] = useState<AssetType>('equity');
  const [purchasePrice, setPurchasePrice] = useState<number>(100000);
  const [salePrice, setSalePrice] = useState<number>(150000);
  const [purchaseDate, setPurchaseDate] = useState<string>('2023-01-01');
  const [saleDate, setSaleDate] = useState<string>('2026-01-01');
  const [holdingPeriod, setHoldingPeriod] = useState<HoldingPeriod>('longTerm');
  const [indexationBenefit, setIndexationBenefit] = useState<boolean>(true);
  const [taxBracket, setTaxBracket] = useState<number>(30);
  
  const [gainAmount, setGainAmount] = useState<number>(0);
  const [indexedCost, setIndexedCost] = useState<number>(0);
  const [indexedGain, setIndexedGain] = useState<number>(0);
  const [taxAmount, setTaxAmount] = useState<number>(0);
  const [effectiveTaxRate, setEffectiveTaxRate] = useState<number>(0);
  const [taxSavingsFromIndexation, setTaxSavingsFromIndexation] = useState<number>(0);
  
  // Cost inflation indices (simplified for demonstration)
  const costInflationIndices: Record<string, number> = {
    '2020': 301,
    '2021': 317,
    '2022': 331,
    '2023': 348,
    '2024': 363,
    '2025': 376,
    '2026': 390 // assumed for FY 2026-27 until CBDT notifies CII
  };
  
  useEffect(() => {
    // Determine holding period based on dates
    const purchase = new Date(purchaseDate);
    const sale = new Date(saleDate);
    const holdingPeriodInMonths = (sale.getFullYear() - purchase.getFullYear()) * 12 + 
                                 (sale.getMonth() - purchase.getMonth());
    
    let isLongTerm = false;
    switch (assetType) {
      case 'equity':
        isLongTerm = holdingPeriodInMonths >= 12;
        break;
      case 'debt':
      case 'property':
      case 'gold':
        // Post 23 July 2024: only two holding periods — 12 months (listed securities) and 24 months (others)
        isLongTerm = holdingPeriodInMonths >= 24;
        break;
      case 'crypto':
        isLongTerm = false; // Always short-term as per current laws
        break;
    }
    
    setHoldingPeriod(isLongTerm ? 'longTerm' : 'shortTerm');
    
    // Calculate capital gain
    const gain = salePrice - purchasePrice;
    setGainAmount(gain);
    
    // Calculate indexed cost of acquisition (for applicable assets)
    const purchaseYear = purchase.getFullYear().toString();
    const saleYear = sale.getFullYear().toString();
    
    const purchaseYearIndex = costInflationIndices[purchaseYear] || 301;
    const saleYearIndex = costInflationIndices[saleYear] || 390;
    
    const indexedCostOfAcquisition = purchasePrice * (saleYearIndex / purchaseYearIndex);
    setIndexedCost(indexedCostOfAcquisition);
    
    const indexedGainAmount = salePrice - indexedCostOfAcquisition;
    setIndexedGain(Math.max(0, indexedGainAmount));
    
    // Calculate tax based on asset type and holding period
    let tax = 0;
    let taxWithoutIndexation = 0;
    
    if (gain > 0) {
      if (isLongTerm) {
        switch (assetType) {
          case 'equity':
            // 12.5% above ₹1.25 lakh for long-term listed equity gains (from 23 July 2024)
            tax = Math.max(0, gain - 125000) * 0.125;
            break;
          case 'debt':
          case 'gold':
            // 12.5% without indexation for long-term gains (debt funds bought on/after 1 Apr 2023 are always slab-taxed — see note below)
            tax = gain * 0.125;
            taxWithoutIndexation = gain * 0.125;
            break;
          case 'property': {
            // 12.5% without indexation; resident individuals/HUFs who bought before 23 July 2024
            // may pay 20% with indexation instead if that is lower (grandfathering)
            const boughtBeforeCutoff = purchase < new Date('2024-07-23');
            const taxNew = gain * 0.125;
            const taxOld = Math.max(0, indexedGainAmount) * 0.2;
            tax = boughtBeforeCutoff && indexationBenefit ? Math.min(taxNew, taxOld) : taxNew;
            taxWithoutIndexation = taxNew;
            break;
          }
          case 'crypto':
            // 30% flat for crypto (no long-term benefit)
            tax = gain * 0.3;
            break;
        }
      } else {
        // Short-term capital gains
        switch (assetType) {
          case 'equity':
            // 20% for short-term listed equity gains (from 23 July 2024)
            tax = gain * 0.20;
            break;
          case 'debt':
          case 'gold':
          case 'property':
            // Taxed at income tax slab rate
            tax = gain * (taxBracket / 100);
            break;
          case 'crypto':
            // 30% flat for crypto
            tax = gain * 0.3;
            break;
        }
      }
    }
    
    setTaxAmount(tax);
    setEffectiveTaxRate(gain > 0 ? (tax / gain) * 100 : 0);
    
    // Calculate tax savings from indexation
    if (isLongTerm && assetType === 'property' && indexationBenefit) {
      setTaxSavingsFromIndexation(Math.max(0, taxWithoutIndexation - tax));
    } else {
      setTaxSavingsFromIndexation(0);
    }
    
  }, [assetType, purchasePrice, salePrice, purchaseDate, saleDate, indexationBenefit, taxBracket]);
  
  return (
    <>
    <SEOHelmet
      title="Capital Gains Tax Advanced Calculator India 2026 - LTCG/STCG with Indexation | MoneyCal"
      description="Calculate capital gains tax in India for FY 2026-27: equity LTCG 12.5% above ₹1.25 lakh, STCG 20%, property/gold LTCG 12.5% without indexation, crypto 30%."
      keywords="capital gains tax calculator india, ltcg stcg calculator with indexation, property capital gains tax calculator, gold capital gains tax calculator"
      url="/calculators/capital-gains-tax-advanced-calculator"
    />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-neutral-900 flex items-center">
          <Sliders className="w-5 h-5 mr-2 text-[--primary-600]" />
          Capital Gains Details
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-2 block">
              Asset Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  assetType === 'equity'
                    ? 'bg-[--primary-100] text-[--primary-800]'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
                onClick={() => setAssetType('equity')}
              >
                Equity
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  assetType === 'debt'
                    ? 'bg-[--primary-100] text-[--primary-800]'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
                onClick={() => setAssetType('debt')}
              >
                Debt
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  assetType === 'property'
                    ? 'bg-[--primary-100] text-[--primary-800]'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
                onClick={() => setAssetType('property')}
              >
                Property
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  assetType === 'gold'
                    ? 'bg-[--primary-100] text-[--primary-800]'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
                onClick={() => setAssetType('gold')}
              >
                Gold
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  assetType === 'crypto'
                    ? 'bg-[--primary-100] text-[--primary-800]'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
                onClick={() => setAssetType('crypto')}
              >
                Crypto
              </button>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <label htmlFor="purchase-price" className="text-sm font-medium text-neutral-700">
                Purchase Price (₹)
              </label>
              <span className="text-sm text-neutral-500">
                {formatCurrency(purchasePrice)}
              </span>
            </div>
            <input 
              type="range" 
              id="purchase-price"
              min="1000" 
              max="10000000" 
              step="1000" 
              value={purchasePrice} 
              onChange={(e) => setPurchasePrice(Number(e.target.value))}
              className="slider"
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <label htmlFor="sale-price" className="text-sm font-medium text-neutral-700">
                Sale Price (₹)
              </label>
              <span className="text-sm text-neutral-500">
                {formatCurrency(salePrice)}
              </span>
            </div>
            <input 
              type="range" 
              id="sale-price"
              min="1000" 
              max="10000000" 
              step="1000" 
              value={salePrice} 
              onChange={(e) => setSalePrice(Number(e.target.value))}
              className="slider"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="purchase-date" className="block text-sm font-medium text-neutral-700 mb-2">
                Purchase Date
              </label>
              <input
                type="date"
                id="purchase-date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="input"
                max={saleDate}
              />
            </div>
            
            <div>
              <label htmlFor="sale-date" className="block text-sm font-medium text-neutral-700 mb-2">
                Sale Date
              </label>
              <input
                type="date"
                id="sale-date"
                value={saleDate}
                onChange={(e) => setSaleDate(e.target.value)}
                className="input"
                min={purchaseDate}
              />
            </div>
          </div>
          
          {(assetType === 'debt' || assetType === 'property' || assetType === 'gold') && holdingPeriod === 'longTerm' && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="indexation"
                checked={indexationBenefit}
                onChange={(e) => setIndexationBenefit(e.target.checked)}
                className="rounded border-neutral-300 text-[--primary-600] focus:ring-[--primary-500]"
              />
              <label htmlFor="indexation" className="text-sm font-medium text-neutral-700">
                Compare 20% with indexation (only if bought before 23 July 2024)
              </label>
            </div>
          )}
          
          {(assetType === 'debt' || assetType === 'property' || assetType === 'gold') && holdingPeriod === 'shortTerm' && (
            <div>
              <label className="text-sm font-medium text-neutral-700 mb-2 block">
                Income Tax Bracket
              </label>
              <div className="grid grid-cols-4 gap-2">
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    taxBracket === 5
                      ? 'bg-[--primary-100] text-[--primary-800]'
                      : 'bg-neutral-100 text-neutral-600'
                  }`}
                  onClick={() => setTaxBracket(5)}
                >
                  5%
                </button>
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    taxBracket === 20
                      ? 'bg-[--primary-100] text-[--primary-800]'
                      : 'bg-neutral-100 text-neutral-600'
                  }`}
                  onClick={() => setTaxBracket(20)}
                >
                  20%
                </button>
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    taxBracket === 30
                      ? 'bg-[--primary-100] text-[--primary-800]'
                      : 'bg-neutral-100 text-neutral-600'
                  }`}
                  onClick={() => setTaxBracket(30)}
                >
                  30%
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-8 p-6 bg-[--primary-50] rounded-lg border border-[--primary-100]">
          <h3 className="text-lg font-semibold text-[--primary-900] mb-4">Tax Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-sm text-neutral-500 mb-1">Capital Gains</p>
              <p className={`text-xl font-bold ${gainAmount >= 0 ? 'text-[--success-600]' : 'text-[--error-600]'}`}>
                {formatCurrency(gainAmount)}
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-sm text-neutral-500 mb-1">Tax Amount</p>
              <p className="text-xl font-bold text-[--error-600]">{formatCurrency(taxAmount)}</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-sm text-neutral-500 mb-1">Effective Tax Rate</p>
              <p className="text-xl font-bold text-neutral-900">{effectiveTaxRate.toFixed(2)}%</p>
            </div>
          </div>
          
          {(assetType === 'debt' || assetType === 'property' || assetType === 'gold') && 
           holdingPeriod === 'longTerm' && indexationBenefit && (
            <div className="mt-4 p-4 bg-[--success-50] rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-500">Indexed Cost of Acquisition</p>
                  <p className="text-lg font-semibold text-neutral-900">
                    {formatCurrency(indexedCost)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Tax Savings from Indexation</p>
                  <p className="text-lg font-semibold text-[--success-600]">
                    {formatCurrency(taxSavingsFromIndexation)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-neutral-900 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-[--primary-600]" />
            Tax Comparison
          </h2>
          <div className="mt-4 h-64">
            <BarChart 
              data={[
                { 
                  label: 'Capital Gains', 
                  value: gainAmount,
                  color: '#3b82f6'
                },
                { 
                  label: 'Tax Amount', 
                  value: taxAmount,
                  color: '#ef4444'
                },
                ...(indexationBenefit && holdingPeriod === 'longTerm' && 
                  (assetType === 'debt' || assetType === 'property' || assetType === 'gold') ? 
                  [{ 
                    label: 'Tax @12.5% (no indexation)', 
                    value: gainAmount * 0.125,
                    color: '#f59e0b'
                  }] : [])
              ]}
              xKey="label"
              yKey="value"
              color="color"
              xLabel="Amount Type"
              yLabel="Amount (₹)"
              formatY={(value) => formatCurrency(value)}
            />
          </div>
        </div>
        
        <div className="bg-neutral-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-neutral-900 flex items-center mb-4">
            <DollarSign className="w-5 h-5 mr-2 text-[--primary-600]" />
            Tax Guidelines for {assetType.charAt(0).toUpperCase() + assetType.slice(1)}
          </h2>
          
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-lg">
              <h3 className="text-lg font-medium text-neutral-900 mb-2">Holding Period Classification</h3>
              <div className="space-y-2 text-sm text-neutral-600">
                {assetType === 'equity' && (
                  <>
                    <p><span className="font-medium">Short Term:</span> Less than 12 months</p>
                    <p><span className="font-medium">Long Term:</span> 12 months or more</p>
                  </>
                )}
                {(assetType === 'debt' || assetType === 'gold') && (
                  <>
                    <p><span className="font-medium">Short Term:</span> Less than 24 months</p>
                    <p><span className="font-medium">Long Term:</span> 24 months or more</p>
                  </>
                )}
                {assetType === 'property' && (
                  <>
                    <p><span className="font-medium">Short Term:</span> Less than 24 months</p>
                    <p><span className="font-medium">Long Term:</span> 24 months or more</p>
                  </>
                )}
                {assetType === 'crypto' && (
                  <>
                    <p><span className="font-medium">All crypto gains:</span> Treated as short-term gains regardless of holding period</p>
                  </>
                )}
              </div>
            </div>
            
            <div className="p-4 bg-white rounded-lg">
              <h3 className="text-lg font-medium text-neutral-900 mb-2">Tax Rates</h3>
              <div className="space-y-2 text-sm text-neutral-600">
                {assetType === 'equity' && (
                  <>
                    <p><span className="font-medium">Short Term:</span> 20% of gains (listed equity, from 23 July 2024)</p>
                    <p><span className="font-medium">Long Term:</span> 12.5% of gains exceeding ₹1.25 lakh a year (without indexation)</p>
                  </>
                )}
                {(assetType === 'debt' || assetType === 'gold') && (
                  <>
                    <p><span className="font-medium">Short Term:</span> Taxed as per income tax slab rate</p>
                    <p><span className="font-medium">Long Term:</span> 12.5% without indexation (property bought before 23 July 2024 by resident individuals/HUFs: 20% with indexation if lower). Debt mutual funds bought on/after 1 April 2023 are always taxed at slab rate.</p>
                  </>
                )}
                {assetType === 'property' && (
                  <>
                    <p><span className="font-medium">Short Term:</span> Taxed as per income tax slab rate</p>
                    <p><span className="font-medium">Long Term:</span> 12.5% without indexation (property bought before 23 July 2024 by resident individuals/HUFs: 20% with indexation if lower). Debt mutual funds bought on/after 1 April 2023 are always taxed at slab rate.</p>
                    <p><span className="font-medium">Section 54/54F:</span> Exemption available if reinvested in residential property</p>
                  </>
                )}
                {assetType === 'crypto' && (
                  <>
                    <p><span className="font-medium">Flat rate:</span> 30% on gains without any deductions or set-off of losses</p>
                    <p><span className="font-medium">TDS:</span> 1% TDS on transfer of virtual digital assets</p>
                  </>
                )}
              </div>
            </div>
            
            {(assetType === 'debt' || assetType === 'property' || assetType === 'gold') && (
              <div className="p-4 bg-white rounded-lg">
                <h3 className="text-lg font-medium text-neutral-900 mb-2">Indexation Benefit</h3>
                <div className="space-y-2 text-sm text-neutral-600">
                  <p>Indexation adjusts the purchase price for inflation, reducing the taxable gain.</p>
                  <p><span className="font-medium">Formula:</span> Indexed Cost = Original Cost × (CII of Sale Year ÷ CII of Purchase Year)</p>
                  <p><span className="font-medium">CII:</span> Cost Inflation Index published by the Income Tax Department</p>
                  <p className="text-[--success-600] font-medium">In this case, indexation saved you {formatCurrency(taxSavingsFromIndexation)} in taxes.</p>
                </div>
              </div>
            )}
            
            <div className="p-4 bg-[--accent-50] rounded-lg">
              <h3 className="text-lg font-medium text-[--accent-900] mb-2">Tax Planning Tips</h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-[--accent-700]">
                {assetType === 'equity' && (
                  <>
                    <li>Consider harvesting losses to offset gains</li>
                    <li>Time your sales to spread gains across financial years</li>
                    <li>Utilize the ₹1.25 lakh annual exemption for long-term equity gains efficiently</li>
                    <li>Consider ELSS funds for tax-saving along with capital gains</li>
                  </>
                )}
                {(assetType === 'debt' || assetType === 'gold') && (
                  <>
                    <li>Hold for at least 24 months to qualify for long-term gains (12 months for listed equity)</li>
                    <li>Indexation now survives only for pre-23 July 2024 property (20% option if lower)</li>
                    <li>Consider debt mutual funds for more tax-efficient returns</li>
                    <li>For gold, consider Sovereign Gold Bonds for additional interest income</li>
                  </>
                )}
                {assetType === 'property' && (
                  <>
                    <li>Hold property for at least 24 months to qualify for long-term gains</li>
                    <li>Invest in another residential property to claim exemption under Section 54/54F</li>
                    <li>Invest in specified bonds under Section 54EC within 6 months of sale</li>
                    <li>Keep all improvement cost receipts to add to the cost of acquisition</li>
                  </>
                )}
                {assetType === 'crypto' && (
                  <>
                    <li>Maintain detailed records of all transactions</li>
                    <li>Consider tax implications before each trade</li>
                    <li>Be aware that losses from crypto cannot be set off against other income</li>
                    <li>Stay updated with evolving regulations in this space</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <section className="mt-10">
      <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-3">
        <h2 className="text-2xl font-bold text-neutral-900">Capital gains tax planning: what changes your final post-tax return</h2>
        <p className="text-neutral-700">
          Pre-tax returns can be misleading when asset classes follow different holding period and tax treatment rules. This calculator covers major Indian asset
          categories and helps users evaluate <strong>capital gains tax calculator India with indexation</strong> scenarios before they sell.
        </p>
        <p className="text-neutral-700">
          The most common mistake is deciding based on gross gain instead of after-tax gain. For debt-like assets and eligible long-term cases, indexation can change
          tax outgo significantly. For equity-like assets, threshold-based rules and holding period classification matter. Use the date inputs to test multiple sell
          dates and identify tax-efficient exit windows.
        </p>
        <p className="text-neutral-700">
          Pair this with <Link href="/calculators/income-tax-regime-comparison-calculator" className="underline">Income Tax Regime Comparison Calculator</Link> and{' '}
          <Link href="/calculators/gold-etf-vs-physical-calculator" className="underline">Gold ETF vs Physical Gold Calculator</Link> for complete planning across salary
          and investment decisions.
        </p>
        <p className="text-neutral-700">
          For legal interpretation and return filing requirements, always refer to{' '}
          <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="underline">Income Tax Department</a>. This tool is educational and
          should be used with current law, broker statements, and advisor input for final reporting.
        </p>
      </div>
    </section>

        {/* Hindi long-tail FAQ + dated note (Batch 3, 25 December 2026) */}
        <section lang="hi" className="mx-auto max-w-5xl px-4 mt-10 mb-10">
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">हिंदी में अक्सर पूछे जाने वाले सवाल</h2>
          <div><h3 className="font-semibold text-gray-900">सोना बेचने पर कितना टैक्स लगेगा?</h3><p className="text-gray-700 mt-1">24 महीने से ज़्यादा रखने पर LTCG 12.5% (बिना indexation), उससे कम पर slab दर। ऊपर 4% cess जुड़ेगा।</p></div>
          <div><h3 className="font-semibold text-gray-900">Crypto पर टैक्स और TDS कितना है?</h3><p className="text-gray-700 mt-1">Crypto/VDA के gain पर flat 30% टैक्स, loss का set-off नहीं, और transfer पर 1% TDS लगता है — holding period से कोई फर्क नहीं पड़ता।</p></div>
          <div><h3 className="font-semibold text-gray-900">क्या capital gains पर 87A की ₹60,000 छूट मिलती है?</h3><p className="text-gray-700 mt-1">नहीं, धारा 87A छूट STCG/LTCG जैसी special-rate income पर लागू नहीं होती।</p></div>
            <p className="text-sm text-gray-500">अंतिम अपडेट: 25 दिसंबर 2026। दरें 23 जुलाई 2024 के बाद के नियमों के अनुसार FY 2026-27 के लिए हैं; CII FY 2026-27 का अनुमानित है।</p>
            <div className="flex flex-wrap gap-2 text-sm"><Link href="/calculators/capital-gains-tax-calculator" className="px-3 py-1.5 bg-white border rounded hover:bg-blue-50 hover:border-blue-400 text-gray-700">Capital Gains Tax Calculator</Link> <Link href="/calculators/income-tax-calculator" className="px-3 py-1.5 bg-white border rounded hover:bg-blue-50 hover:border-blue-400 text-gray-700">Income Tax Calculator</Link> <Link href="/calculators/advance-tax-calculator" className="px-3 py-1.5 bg-white border rounded hover:bg-blue-50 hover:border-blue-400 text-gray-700">Advance Tax Calculator</Link> <Link href="/calculators/gold-etf-vs-physical-calculator" className="px-3 py-1.5 bg-white border rounded hover:bg-blue-50 hover:border-blue-400 text-gray-700">Gold ETF vs Physical Gold</Link></div>
          </div>
        </section>

    </>
  );
};

export default CapitalGainsTaxAdvancedCalculator;
