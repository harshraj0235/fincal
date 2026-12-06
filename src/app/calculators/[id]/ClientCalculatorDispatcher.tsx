"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import { notFound, useRouter } from 'next/navigation';
import { getCalculatorById } from '@/data/calculatorData';

const BannerAd = dynamic(() => import('@/components/BannerAd'), { ssr: false });
const PAASection = dynamic(() => import('@/components/PAASection'), { ssr: false });
const CalculatorAIAssistant = dynamic(() => import('@/components/CalculatorAIAssistant'), { ssr: false });
const AdvanceTaxCalculator = dynamic(() => import('@/calculators/AdvanceTaxCalculator'));
const ApyCalculator = dynamic(() => import('@/calculators/ApyCalculator'));
const AssetAllocationPlanner = dynamic(() => import('@/calculators/AssetAllocationPlanner'));
const AtmLocator = dynamic(() => import('@/calculators/AtmLocator'));
const BankChargesAnalyzer = dynamic(() => import('@/calculators/BankChargesAnalyzer'));
const BankHolidayCalendar = dynamic(() => import('@/calculators/BankHolidayCalendar'));
const BankIfscFinder = dynamic(() => import('@/calculators/BankIfscFinder'));
const BankLockerFinder = dynamic(() => import('@/calculators/BankLockerFinder'));
const BikeLoanCalculator = dynamic(() => import('@/calculators/BikeLoanCalculator'));
const BnplCalculator = dynamic(() => import('@/calculators/BnplCalculator'));
const BreakEvenCalculator = dynamic(() => import('@/calculators/BreakEvenCalculator'));
const BrokerageCalculator = dynamic(() => import('@/calculators/BrokerageCalculator'));
const BudgetCalculator = dynamic(() => import('@/calculators/BudgetCalculator'));
const BusinessLoanCalculator = dynamic(() => import('@/calculators/BusinessLoanCalculator'));
const CapitalGainsTaxAdvancedCalculator = dynamic(() => import('@/calculators/CapitalGainsTaxAdvancedCalculator'));
const CapitalGainsTaxCalculator = dynamic(() => import('@/calculators/CapitalGainsTaxCalculator'));
const CarLoanCalculator = dynamic(() => import('@/calculators/CarLoanCalculator'));
const CarLoanEmiCalculator = dynamic(() => import('@/calculators/CarLoanEmiCalculator'));
const ChequeBounceChargesCalculator = dynamic(() => import('@/calculators/ChequeBounceChargesCalculator'));
const CommodityMarginCalculator = dynamic(() => import('@/calculators/CommodityMarginCalculator'));
const CompositionSchemeChecker = dynamic(() => import('@/calculators/CompositionSchemeChecker'));
const CompoundInterestCalculator = dynamic(() => import('@/calculators/CompoundInterestCalculator'));
const CreditCardEmiCalculator = dynamic(() => import('@/calculators/CreditCardEmiCalculator'));
const CreditCardFinder = dynamic(() => import('@/calculators/CreditCardFinder'));
const CrowdfundingInvestmentPortal = dynamic(() => import('@/calculators/CrowdfundingInvestmentPortal'));
const CryptoTaxEstimator = dynamic(() => import('@/calculators/CryptoTaxEstimator'));
const CtcCalculator = dynamic(() => import('@/calculators/CtcCalculator'));
const CurrencyConverter = dynamic(() => import('@/calculators/CurrencyConverter'));
const DaArrearsCalculator = dynamic(() => import('@/calculators/DaArrearsCalculator'));
const DebtEquityCalculator = dynamic(() => import('@/calculators/DebtEquityCalculator'));
const DigitalWealthRoboAdvisor = dynamic(() => import('@/calculators/DigitalWealthRoboAdvisor'));
const DividendYieldCalculator = dynamic(() => import('@/calculators/DividendYieldCalculator'));
const EighthPayCommissionCalculator = dynamic(() => import('@/calculators/EighthPayCommissionCalculator'));
const EducationLoanCalculator = dynamic(() => import('@/calculators/EducationLoanCalculator'));
const EmergencyFundCalculator = dynamic(() => import('@/calculators/EmergencyFundCalculator'));
const EmiCalculator = dynamic(() => import('@/calculators/EmiCalculator'));
const EpfCalculator = dynamic(() => import('@/calculators/EpfCalculator'));
const FdCalculator = dynamic(() => import('@/calculators/FdCalculator'));
const FinancialGoalCalculator = dynamic(() => import('@/calculators/FinancialGoalCalculator'));
const ForexMarginCalculator = dynamic(() => import('@/calculators/ForexMarginCalculator'));
const ForexPipCalculator = dynamic(() => import('@/calculators/ForexPipCalculator'));
const FutureValueCalculator = dynamic(() => import('@/calculators/FutureValueCalculator'));
const GoldEtfVsPhysicalCalculator = dynamic(() => import('@/calculators/GoldEtfVsPhysicalCalculator'));
const GoldInvestmentCalculator = dynamic(() => import('@/calculators/GoldInvestmentCalculator'));
const GoldLoanEmiCalculator = dynamic(() => import('@/calculators/GoldLoanEmiCalculator'));
const GramToTolaConverter = dynamic(() => import('@/calculators/GramToTolaConverter'));
const GratuityCalculator = dynamic(() => import('@/calculators/GratuityCalculator'));
const GreenEnergyInvestmentCalculator = dynamic(() => import('@/calculators/GreenEnergyInvestmentCalculator'));
const GSTAmountCalculator = dynamic(() => import('@/calculators/GSTAmountCalculator'));
const GstCalculator = dynamic(() => import('@/calculators/GstCalculator'));
const GSTLiabilityCalculator = dynamic(() => import('@/calculators/GSTLiabilityCalculator'));
const Gstr1DeadlineCalculator = dynamic(() => import('@/calculators/Gstr1DeadlineCalculator'));
const GSTR3BDeadlineCalculator = dynamic(() => import('@/calculators/GSTR3BDeadlineCalculator'));
const GSTRefundChecker = dynamic(() => import('@/calculators/GSTRefundChecker'));
const GstSellerCalculator = dynamic(() => import('@/calculators/GstSellerCalculator'));
const GSTSlabCalculator = dynamic(() => import('@/calculators/GSTSlabCalculator'));
const HealthInsuranceCalculator = dynamic(() => import('@/calculators/HealthInsuranceCalculator'));
const HomeLoanCalculator = dynamic(() => import('@/calculators/HomeLoanCalculator'));
const HomeLoanEmiCalculator = dynamic(() => import('@/calculators/HomeLoanEmiCalculator'));
const HraExemptionCalculator = dynamic(() => import('@/calculators/HraExemptionCalculator'));
const HSNSACFinder = dynamic(() => import('@/calculators/HSNSACFinder'));
const HumanLifeValueCalculator = dynamic(() => import('@/calculators/HumanLifeValueCalculator'));
const IncomeTaxCalculator = dynamic(() => import('@/calculators/IncomeTaxCalculator'));
const IncomeTaxRegimeComparisonCalculator = dynamic(() => import('@/calculators/IncomeTaxRegimeComparisonCalculator'));
const InflationAdjustedSipCalculator = dynamic(() => import('@/calculators/InflationAdjustedSipCalculator'));
const InflationCalculator = dynamic(() => import('@/calculators/InflationCalculator'));
const InterestRateConverter = dynamic(() => import('@/calculators/InterestRateConverter'));
const InterestRatesComparison = dynamic(() => import('@/calculators/InterestRatesComparison'));
const InventoryTurnoverCalculator = dynamic(() => import('@/calculators/InventoryTurnoverCalculator'));
const ITCEligibilityChecker = dynamic(() => import('@/calculators/ITCEligibilityChecker'));
const LcmHcfCalculator = dynamic(() => import('@/calculators/LcmHcfCalculator'));
const LifeInsuranceCalculator = dynamic(() => import('@/calculators/LifeInsuranceCalculator'));
const LoanAffordabilityCalculator = dynamic(() => import('@/calculators/LoanAffordabilityCalculator'));
const LoanCalculator = dynamic(() => import('@/calculators/LoanCalculator'));
const LoanComparisonCalculator = dynamic(() => import('@/calculators/LoanComparisonCalculator'));
const LoanEligibilityCalculator = dynamic(() => import('@/calculators/LoanEligibilityCalculator'));
const LoanPrepaymentCalculator = dynamic(() => import('@/calculators/LoanPrepaymentCalculator'));
const LoanRefinanceCalculator = dynamic(() => import('@/calculators/LoanRefinanceCalculator'));
const LoanTenureConverter = dynamic(() => import('@/calculators/LoanTenureConverter'));
const MarginTradingCalculator = dynamic(() => import('@/calculators/MarginTradingCalculator'));
const MSMELoanEligibilityChecker = dynamic(() => import('@/calculators/MSMELoanEligibilityChecker'));
const MutualFundCostCalculator = dynamic(() => import('@/calculators/MutualFundCostCalculator'));
const MutualFundOverlapChecker = dynamic(() => import('@/calculators/MutualFundOverlapChecker'));
const MutualFundReturnsCalculator = dynamic(() => import('@/calculators/MutualFundReturnsCalculator'));
const NetWorthCalculator = dynamic(() => import('@/calculators/NetWorthCalculator'));
const NpsCalculator = dynamic(() => import('@/calculators/NpsCalculator'));
const NpsReturnCalculator = dynamic(() => import('@/calculators/NpsReturnCalculator'));
const NpsTier2Calculator = dynamic(() => import('@/calculators/NpsTier2Calculator'));
const NriStockInvestmentDashboard = dynamic(() => import('@/calculators/NriStockInvestmentDashboard'));
const NscCalculator = dynamic(() => import('@/calculators/NscCalculator'));
const P2PLendingCalculator = dynamic(() => import('@/calculators/P2PLendingCalculator'));
const PensionCalculator = dynamic(() => import('@/calculators/PensionCalculator'));
const PersonalLoanCalculator = dynamic(() => import('@/calculators/PersonalLoanCalculator'));
const PersonalLoanEmiCalculator = dynamic(() => import('@/calculators/PersonalLoanEmiCalculator'));
const PostOfficeCalculator = dynamic(() => import('@/calculators/PostOfficeCalculator'));
const PostOfficeMisCalculator = dynamic(() => import('@/calculators/PostOfficeMisCalculator'));
const PpfCalculator = dynamic(() => import('@/calculators/PpfCalculator'));
const ProfitMarginCalculator = dynamic(() => import('@/calculators/ProfitMarginCalculator'));
const PropertyCalculator = dynamic(() => import('@/calculators/PropertyCalculator'));
const PropertyInvestmentCalculator = dynamic(() => import('@/calculators/PropertyInvestmentCalculator'));
const PropertyRegistrationCalculator = dynamic(() => import('@/calculators/PropertyRegistrationCalculator'));
const RCMApplicabilityChecker = dynamic(() => import('@/calculators/RCMApplicabilityChecker'));
const RdCalculator = dynamic(() => import('@/calculators/RdCalculator'));
const SwpCalculator = dynamic(() => import('@/calculators/SwpCalculator'));
const StockAverageCalculator = dynamic(() => import('@/calculators/StockAverageCalculator'));
const RentVsBuyAdvancedCalculator = dynamic(() => import('@/calculators/RentVsBuyAdvancedCalculator'));
const RentVsBuyCalculator = dynamic(() => import('@/calculators/RentVsBuyCalculator'));
const RetirementCalculator = dynamic(() => import('@/calculators/RetirementCalculator'));
const ReverseGSTCalculator = dynamic(() => import('@/calculators/ReverseGSTCalculator'));
const RiskAppetiteAssessment = dynamic(() => import('@/calculators/RiskAppetiteAssessment'));
const SalaryCalculator = dynamic(() => import('@/calculators/SalaryCalculator'));
const SalarySlipGenerator = dynamic(() => import('@/calculators/SalarySlipGenerator'));
const SavingsAccountCalculator = dynamic(() => import('@/calculators/SavingsAccountCalculator'));
const ScssCalculator = dynamic(() => import('@/calculators/ScssCalculator'));
const Section80CCalculator = dynamic(() => import('@/calculators/Section80CCalculator'));
const Section80DCalculator = dynamic(() => import('@/calculators/Section80DCalculator'));
const SeniorCitizenSavingsPlanner = dynamic(() => import('@/calculators/SeniorCitizenSavingsPlanner'));
const SimpleInterestCalculator = dynamic(() => import('@/calculators/SimpleInterestCalculator'));
const SipCalculator = dynamic(() => import('@/calculators/SipCalculator'));
const StableReturnFixedIncomeAggregator = dynamic(() => import('@/calculators/StableReturnFixedIncomeAggregator'));
const StampDutyCalculator = dynamic(() => import('@/calculators/StampDutyCalculator'));
const StepDownSipCalculator = dynamic(() => import('@/calculators/StepDownSipCalculator'));
const StepUpSipCalculator = dynamic(() => import('@/calculators/StepUpSipCalculator'));
const SukanyaSamriddhiCalculator = dynamic(() => import('@/calculators/SukanyaSamriddhiCalculator'));
const TaxSaverWizard = dynamic(() => import('@/calculators/TaxSaverWizard'));
const TaxSavingInvestmentCalculator = dynamic(() => import('@/calculators/TaxSavingInvestmentCalculator'));
const TdsCalculator = dynamic(() => import('@/calculators/TdsCalculator'));
const TermInsuranceCalculator = dynamic(() => import('@/calculators/TermInsuranceCalculator'));
const UpiFailureTroubleshooter = dynamic(() => import('@/calculators/UpiFailureTroubleshooter'));
const VirtualCardIssuer = dynamic(() => import('@/calculators/VirtualCardIssuer'));
const XirrTracker = dynamic(() => import('@/calculators/XirrTracker'));

export default function ClientCalculatorDispatcher({ calculatorId }: { calculatorId: string }) {
  const navigate = useRouter();
  const calculator = getCalculatorById(calculatorId);

  if (!calculator) { notFound(); }

  const renderCalculator = () => {
    switch (calculatorId) {
      case 'advance-tax-calculator': return <AdvanceTaxCalculator />;
      case 'apy-calculator': return <ApyCalculator />;
      case 'asset-allocation-planner': return <AssetAllocationPlanner />;
      case 'atm-locator': return <AtmLocator />;
      case 'bank-charges-analyzer': return <BankChargesAnalyzer />;
      case 'bank-holiday-calendar': return <BankHolidayCalendar />;
      case 'bank-ifsc-finder': return <BankIfscFinder />;
      case 'bank-locker-finder': return <BankLockerFinder />;
      case 'bike-loan-calculator': return <BikeLoanCalculator />;
      case 'bnpl-calculator': return <BnplCalculator />;
      case 'break-even-calculator': return <BreakEvenCalculator />;
      case 'brokerage-calculator': return <BrokerageCalculator />;
      case 'budget-calculator': return <BudgetCalculator />;
      case 'business-loan-calculator': return <BusinessLoanCalculator />;
      case 'capital-gains-tax-advanced-calculator': return <CapitalGainsTaxAdvancedCalculator />;
      case 'capital-gains-tax-calculator': return <CapitalGainsTaxCalculator />;
      case 'car-loan-calculator': return <CarLoanCalculator />;
      case 'car-loan-emi-calculator': return <CarLoanEmiCalculator />;
      case 'cheque-bounce-charges-calculator': return <ChequeBounceChargesCalculator />;
      case 'commodity-margin-calculator': return <CommodityMarginCalculator />;
      case 'composition-scheme-checker': return <CompositionSchemeChecker />;
      case 'compound-interest-calculator': return <CompoundInterestCalculator />;
      case 'credit-card-emi-calculator': return <CreditCardEmiCalculator />;
      case 'credit-card-finder': return <CreditCardFinder />;
      case 'crowdfunding-investment-portal': return <CrowdfundingInvestmentPortal />;
      case 'crypto-tax-estimator': return <CryptoTaxEstimator />;
      case 'ctc-calculator': return <CtcCalculator />;
      case 'take-home-salary-calculator': return <CtcCalculator />;
      case 'currency-converter': return <CurrencyConverter />;
      case 'da-arrears-calculator': return <DaArrearsCalculator />;
      case 'debt-equity-calculator': return <DebtEquityCalculator />;
      case 'digital-wealth-robo-advisor': return <DigitalWealthRoboAdvisor />;
      case 'dividend-yield-calculator': return <DividendYieldCalculator />;
      case 'eighth-pay-commission-calculator': return <EighthPayCommissionCalculator />;
      case 'emergency-fund-calculator': return <EmergencyFundCalculator />;
      case 'emi-calculator': return <EmiCalculator />;
      case 'epf-calculator': return <EpfCalculator />;
      case 'fd-calculator': return <FdCalculator />;
      case 'financial-goal-calculator': return <FinancialGoalCalculator />;
      case 'forex-margin-calculator': return <ForexMarginCalculator />;
      case 'forex-pip-calculator': return <ForexPipCalculator />;
      case 'future-value-calculator': return <FutureValueCalculator />;
      case 'education-loan-calculator': return <EducationLoanCalculator />;
      case 'gold-etf-vs-physical-calculator': return <GoldEtfVsPhysicalCalculator />;
      case 'gold-investment-calculator': return <GoldInvestmentCalculator />;
      case 'gold-loan-emi-calculator': return <GoldLoanEmiCalculator />;
      case 'gram-to-tola-converter': return <GramToTolaConverter />;
      case 'gratuity-calculator': return <GratuityCalculator />;
      case 'green-energy-investment-calculator': return <GreenEnergyInvestmentCalculator />;
      case 'g-s-t-amount-calculator': return <GSTAmountCalculator />;
      case 'gst-calculator': return <GstCalculator />;
      case 'g-s-t-liability-calculator': return <GSTLiabilityCalculator />;
      case 'gstr1-deadline-calculator': return <Gstr1DeadlineCalculator />;
      case 'g-s-t-r3-b-deadline-calculator': return <GSTR3BDeadlineCalculator />;
      case 'g-s-t-refund-checker': return <GSTRefundChecker />;
      case 'gst-seller-calculator': return <GstSellerCalculator />;
      case 'g-s-t-slab-calculator': return <GSTSlabCalculator />;
      case 'health-insurance-calculator': return <HealthInsuranceCalculator />;
      case 'home-loan-calculator': return <HomeLoanCalculator />;
      case 'home-loan-emi-calculator': return <HomeLoanEmiCalculator />;
      case 'hra-exemption-calculator': return <HraExemptionCalculator />;
      case 'h-s-n-s-a-c-finder': return <HSNSACFinder />;
      case 'human-life-value-calculator': return <HumanLifeValueCalculator />;
      case 'income-tax-calculator': return <IncomeTaxCalculator />;
      case 'income-tax-regime-comparison-calculator': return <IncomeTaxRegimeComparisonCalculator />;
      case 'inflation-adjusted-sip-calculator': return <InflationAdjustedSipCalculator />;
      case 'inflation-calculator': return <InflationCalculator />;
      case 'interest-rate-converter': return <InterestRateConverter />;
      case 'interest-rates-comparison': return <InterestRatesComparison />;
      case 'inventory-turnover-calculator': return <InventoryTurnoverCalculator />;
      case 'i-t-c-eligibility-checker': return <ITCEligibilityChecker />;
      case 'lcm-hcf-calculator': return <LcmHcfCalculator />;
      case 'life-insurance-calculator': return <LifeInsuranceCalculator />;
      case 'loan-affordability-calculator': return <LoanAffordabilityCalculator />;
      case 'loan-calculator': return <LoanCalculator />;
      case 'loan-comparison-calculator': return <LoanComparisonCalculator />;
      case 'loan-eligibility-calculator': return <LoanEligibilityCalculator />;
      case 'loan-prepayment-calculator': return <LoanPrepaymentCalculator />;
      case 'loan-refinance-calculator': return <LoanRefinanceCalculator />;
      case 'loan-tenure-converter': return <LoanTenureConverter />;
      case 'margin-trading-calculator': return <MarginTradingCalculator />;
      case 'm-s-m-e-loan-eligibility-checker': return <MSMELoanEligibilityChecker />;
      case 'mutual-fund-cost-calculator': return <MutualFundCostCalculator />;
      case 'mutual-fund-overlap-checker': return <MutualFundOverlapChecker />;
      case 'mutual-fund-returns-calculator': return <MutualFundReturnsCalculator />;
      case 'net-worth-calculator': return <NetWorthCalculator />;
      case 'nps-calculator': return <NpsCalculator />;
      case 'nps-return-calculator': return <NpsReturnCalculator />;
      case 'nps-tier2-calculator': return <NpsTier2Calculator />;
      case 'nri-stock-investment-dashboard': return <NriStockInvestmentDashboard />;
      case 'nsc-calculator': return <NscCalculator />;
      case 'p2-p-lending-calculator': return <P2PLendingCalculator />;
      case 'pension-calculator': return <PensionCalculator />;
      case 'personal-loan-calculator': return <PersonalLoanCalculator />;
      case 'personal-loan-emi-calculator': return <PersonalLoanEmiCalculator />;
      case 'post-office-calculator': return <PostOfficeCalculator />;
      case 'post-office-mis-calculator': return <PostOfficeMisCalculator />;
      case 'ppf-calculator': return <PpfCalculator />;
      case 'profit-margin-calculator': return <ProfitMarginCalculator />;
      case 'property-calculator': return <PropertyCalculator />;
      case 'property-investment-calculator': return <PropertyInvestmentCalculator />;
      case 'property-registration-calculator': return <PropertyRegistrationCalculator />;
      case 'r-c-m-applicability-checker': return <RCMApplicabilityChecker />;
      case 'rd-calculator': return <RdCalculator />;
      case 'swp-calculator': return <SwpCalculator />;
      case 'stock-average-calculator': return <StockAverageCalculator />;
      case 'rent-vs-buy-advanced-calculator': return <RentVsBuyAdvancedCalculator />;
      case 'rent-vs-buy-calculator': return <RentVsBuyCalculator />;
      case 'retirement-calculator': return <RetirementCalculator />;
      case 'reverse-g-s-t-calculator': return <ReverseGSTCalculator />;
      case 'risk-appetite-assessment': return <RiskAppetiteAssessment />;
      case 'salary-calculator': return <SalaryCalculator />;
      case 'salary-slip-generator': return <SalarySlipGenerator />;
      case 'savings-account-calculator': return <SavingsAccountCalculator />;
      case 'scss-calculator': return <ScssCalculator />;
      case 'section80-c-calculator': return <Section80CCalculator />;
      case 'section80-d-calculator': return <Section80DCalculator />;
      case 'senior-citizen-savings-planner': return <SeniorCitizenSavingsPlanner />;
      case 'simple-interest-calculator': return <SimpleInterestCalculator />;
      case 'sip-calculator': return <SipCalculator />;
      case 'stable-return-fixed-income-aggregator': return <StableReturnFixedIncomeAggregator />;
      case 'stamp-duty-calculator': return <StampDutyCalculator />;
      case 'step-down-sip-calculator': return <StepDownSipCalculator />;
      case 'step-up-sip-calculator': return <StepUpSipCalculator />;
      case 'sukanya-samriddhi-calculator': return <SukanyaSamriddhiCalculator />;
      case 'tax-saver-wizard': return <TaxSaverWizard />;
      case 'tax-saving-investment-calculator': return <TaxSavingInvestmentCalculator />;
      case 'tds-calculator': return <TdsCalculator />;
      case 'term-insurance-calculator': return <TermInsuranceCalculator />;
      case 'upi-failure-troubleshooter': return <UpiFailureTroubleshooter />;
      case 'virtual-card-issuer': return <VirtualCardIssuer />;
      case 'xirr-tracker': return <XirrTracker />;
      default:
        return <div className="p-8 text-center text-red-500 font-bold">Calculator component mapping not found for {calculatorId}</div>;
    }
  };

  const normalizedName = calculator.name.replace(/\s+/g, ' ').trim();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {(calculator.hinglishTitle || calculator.introduction) && (
        <div className="mb-8 text-center max-w-4xl mx-auto">
          {calculator.hinglishTitle && (
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-600">
                {calculator.hinglishTitle}
              </span>
            </h1>
          )}
          {calculator.introduction && (
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
              {calculator.introduction}
            </p>
          )}
        </div>
      )}

      <React.Suspense fallback={<div className="flex justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>}>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200/60 overflow-hidden mb-12">
          {renderCalculator()}
        </div>
      </React.Suspense>

      <div className="w-full flex justify-center py-6">
        <BannerAd width={728} height={90} />
      </div>

      {calculator.howToSteps && calculator.howToSteps.length > 0 && (
        <div className="max-w-4xl mx-auto mb-12 bg-white rounded-3xl shadow-sm border border-gray-200/60 p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-700 p-2 rounded-lg">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            How to Use {calculator.name}
          </h2>
          <div className="space-y-6">
            {calculator.howToSteps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{step.step}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto mb-16">
        <CalculatorAIAssistant 
          calculatorName={calculator.name} 
          calculatorDescription={calculator.description} 
        />
      </div>

      <div className="max-w-4xl mx-auto">
        <PAASection faqs={calculator.faqs} title={calculator.name} />
      </div>

      {(calculator.authorName || calculator.lastUpdated || calculator.methodology) && (
        <div className="max-w-4xl mx-auto mt-12 bg-gray-50 border border-gray-200 rounded-2xl p-6">
          <h3 className="text-sm font-bold text-gray-900 mb-4">About This Tool (E-E-A-T Information)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
            {calculator.authorName && (
              <div>
                <span className="font-semibold text-gray-900 block">Created By:</span>
                <a href="/about-us" className="text-blue-600 hover:underline">{calculator.authorName}</a>
              </div>
            )}
            {calculator.lastUpdated && (
              <div>
                <span className="font-semibold text-gray-900 block">Last Updated:</span>
                {calculator.lastUpdated}
              </div>
            )}
            {calculator.methodology && (
              <div className="sm:col-span-2">
                <span className="font-semibold text-gray-900 block">Calculation Methodology:</span>
                {calculator.methodology}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
