"use client";
import React from 'react';
import GenericTool, { inr, num, type ToolConfig } from './GenericTool';

// Dec 2026 trending tools. Rules checked 26 Dec 2026 against PFRDA/EPFO/Income-tax
// sources (see each tool's FAQs/sources in calculatorData). Estimates only —
// final figures always come from the official statement/portal.

const nps80: ToolConfig = {
  accent: '#1d4ed8',
  fields: [
    { key: 'corpus', label: 'NPS corpus (कुल राशि)', min: 100000, max: 50000000, step: 50000, default: 5000000, suffix: '₹' },
    { key: 'annuityRate', label: 'Annuity rate (वार्षिक पेंशन दर)', min: 4, max: 12, step: 0.1, default: 7.5, suffix: '%' },
    { key: 'slab', label: 'Tax slab (60% से ऊपर वाले हिस्से पर)', min: 0, max: 42, step: 1, default: 20, suffix: '%', help: 'Tax-free सीमा अब भी corpus की 60% है; 60–80% वाला हिस्सा slab पर taxable हो सकता है।' },
  ],
  compute: (v) => {
    const lump = v.corpus <= 800000 ? v.corpus : v.corpus * 0.8;
    const annuity = v.corpus - lump;
    const taxFree = Math.min(lump, v.corpus * 0.6);
    const taxable = Math.max(0, lump - taxFree);
    return {
      stats: [
        { label: 'एकमुश्त निकासी (lump sum)', value: inr(lump), tone: '#1d4ed8' },
        { label: 'Annuity में जाएगा', value: inr(annuity) },
        { label: 'अनुमानित मासिक पेंशन', value: inr((annuity * v.annuityRate) / 1200) },
        { label: 'Tax-free हिस्सा (60%)', value: inr(taxFree) },
        { label: 'Taxable हिस्सा', value: inr(taxable) },
        { label: 'अनुमानित tax उस हिस्से पर', value: inr((taxable * v.slab) / 100) },
      ],
      note: 'नया 80:20 नियम non-government (All Citizen/Corporate) subscribers के लिए है; government subscribers पर 60:40 ही लागू है। ₹8 लाख तक corpus पर पूरी राशि एकमुश्त मिल सकती है। पेंशन annuity provider और चुने हुए option पर निर्भर करेगी।',
    };
  },
  explainer: {
    heading: '80% निकासी का असली मतलब',
    paragraphs: [
      'दिसंबर 2025 के PFRDA संशोधन के बाद non-government NPS subscribers normal exit पर corpus का 80% तक एकमुश्त निकाल सकते हैं और सिर्फ 20% annuity में लगाना होता है। इससे retirement पर हाथ में ज्यादा पैसा आता है, लेकिन मासिक पेंशन पहले से कम हो जाती है — ऊपर के numbers में यही trade-off साफ दिखता है।',
      'ध्यान दें: tax-free सीमा अब भी 60% ही है। अगर आप 80% निकालते हैं तो 60% से ऊपर वाला 20% हिस्सा आपके slab पर taxable हो सकता है, इसलिए बड़ी निकासी से पहले tax का हिसाब जरूर लगाएं।',
    ],
  },
  compare: [
    { label: 'NPS Calculator', href: '/calculators/nps-calculator/' },
    { label: 'Retirement Calculator', href: '/calculators/retirement-calculator/' },
    { label: 'NPS नए नियम — Learn guide', href: '/learn/nps-new-rules-2026-complete-guide-hindi/' },
  ],
};

const commutation: ToolConfig = {
  accent: '#0f766e',
  fields: [
    { key: 'pension', label: 'Basic monthly pension', min: 5000, max: 300000, step: 500, default: 60000, suffix: '₹' },
    { key: 'pct', label: 'Commute प्रतिशत (अधिकतम 40%)', min: 0, max: 40, step: 1, default: 40, suffix: '%' },
    { key: 'factor', label: 'Commutation factor (उम्र अनुसार)', min: 4, max: 12, step: 0.001, default: 8.194, help: '61 वर्ष पर factor लगभग 8.194 होता है; अपनी उम्र का factor PPO/नियम तालिका से देखें।' },
    { key: 'employee', label: 'कर्मचारी प्रकार', min: 0, max: 2, step: 1, default: 0, type: 'select', options: [
      { label: 'सरकारी कर्मचारी (पूरी राशि tax-free)', value: 0 },
      { label: 'Private + gratuity मिली (1/3 tax-free)', value: 1 },
      { label: 'Private, gratuity नहीं (1/2 tax-free)', value: 2 },
    ] },
  ],
  compute: (v) => {
    const commutedMonthly = (v.pension * v.pct) / 100;
    const lump = commutedMonthly * 12 * v.factor;
    const taxFree = v.employee === 0 ? lump : v.employee === 1 ? lump / 3 : lump / 2;
    return {
      stats: [
        { label: 'एकमुश्त commuted राशि', value: inr(lump), tone: '#0f766e' },
        { label: 'Tax-free हिस्सा', value: inr(taxFree) },
        { label: 'Taxable हिस्सा', value: inr(lump - taxFree) },
        { label: 'घटी हुई मासिक pension', value: inr(v.pension - commutedMonthly) },
        { label: 'हर महीने कमी', value: inr(commutedMonthly) },
        { label: 'पूरी pension बहाली', value: '15 वर्ष बाद' },
      ],
      note: 'Commuted हिस्सा 15 वर्ष बाद restore हो जाता है (सरकारी नियमों में), तब तक घटी pension मिलती है। DA हमेशा पूरी basic pension पर मिलता है। अंतिम राशि PPO और लागू नियमों से तय होगी।',
    };
  },
  explainer: {
    heading: 'Commutation फायदेमंद है या नहीं?',
    paragraphs: [
      'Commutation में आप भविष्य की pension का एक हिस्सा आज एकमुश्त ले लेते हैं। अगर इस पैसे से महंगा कर्ज चुका दें या 8% से ज्यादा return कमा लें तो फायदा हो सकता है; वरना घटी pension और महंगाई का असर भारी पड़ सकता है।',
      'सरकारी कर्मचारियों के लिए commuted pension पूरी tax-free है (धारा 10(10A))। Private कर्मचारियों के लिए gratuity मिलने पर 1/3 और न मिलने पर 1/2 हिस्सा tax-free होता है।',
    ],
  },
  compare: [
    { label: 'Pension Calculator', href: '/calculators/pension-calculator/' },
    { label: 'Gratuity Calculator', href: '/calculators/gratuity-calculator/' },
    { label: 'EPF Calculator', href: '/calculators/epf-calculator/' },
  ],
};

const epfo10: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'balance', label: 'PF balance (कुल जमा)', min: 10000, max: 20000000, step: 10000, default: 800000, suffix: '₹' },
    { key: 'basicDa', label: 'मासिक Basic + DA', min: 5000, max: 300000, step: 1000, default: 40000, suffix: '₹' },
  ],
  compute: (v) => ({
    stats: [
      { label: '10% नियम से अधिकतम निकासी', value: inr(v.balance * 0.9), tone: '#b45309' },
      { label: 'खाते में बचेगा (10%)', value: inr(v.balance * 0.1) },
      { label: 'मौजूदा 25% नियम से निकासी', value: inr(v.balance * 0.75) },
      { label: 'नए नियम से अतिरिक्त', value: inr(v.balance * 0.15) },
      { label: 'Basic+DA के महीनों में (10% नियम)', value: `${(v.balance * 0.9 / v.basicDa).toFixed(1)} माह` },
      { label: 'स्थिति (26 Dec 2026)', value: 'Notification बाकी' },
    ],
    note: 'EPFO CBT ने खाते में न्यूनतम 10% balance रखने का प्रस्ताव मंजूर किया है, लेकिन 26 दिसंबर 2026 तक इसकी आधिकारिक notification जारी नहीं हुई थी — तब तक 25% वाला नियम ही लागू समझें। उद्देश्य-आधारित सीमाएं (शादी, इलाज, घर आदि) अलग से लागू रहती हैं और EPS pension हिस्सा इस निकासी में शामिल नहीं है।',
  }),
  explainer: {
    heading: '10% balance नियम क्यों चर्चा में है?',
    paragraphs: [
      'अभी partial withdrawal के बाद खाते में कम से कम 25% balance रखना होता है। प्रस्तावित बदलाव में यह सीमा 10% हो जाएगी, जिससे जरूरत के समय ज्यादा पैसा निकाला जा सकेगा और खाता भी बंद नहीं होगा — ब्याज और भविष्य का योगदान जारी रहेगा।',
      'लेकिन PF retirement का पैसा है: हर निकासी compounding को कम करती है। ऊपर दोनों नियमों की तुलना देखकर फैसला लें और EPFO की आधिकारिक notification का इंतजार करें।',
    ],
  },
  compare: [
    { label: 'EPF Calculator', href: '/calculators/epf-calculator/' },
    { label: 'EPF interest rate 2026', href: '/rates/epf-interest-rate-8-25-percent-2026/' },
    { label: 'Retirement Calculator', href: '/calculators/retirement-calculator/' },
  ],
};

const goldMaking: ToolConfig = {
  accent: '#a16207',
  fields: [
    { key: 'weight', label: 'गहने का वजन', min: 1, max: 500, step: 0.5, default: 10, suffix: 'gram' },
    { key: 'rate', label: 'सोने का भाव (प्रति gram)', min: 5000, max: 30000, step: 10, default: 11481, suffix: '₹', help: '26 Dec 2026: Delhi 22K लगभग ₹11,481/gram (₹1,14,813/10g)। अपना शहर का भाव डालें।' },
    { key: 'makingPct', label: 'Making charges', min: 0, max: 40, step: 0.5, default: 12, suffix: '%' },
    { key: 'wastagePct', label: 'Wastage / अन्य charges', min: 0, max: 20, step: 0.5, default: 0, suffix: '%' },
  ],
  compute: (v) => {
    const gold = v.weight * v.rate;
    const making = (gold * v.makingPct) / 100;
    const wastage = (gold * v.wastagePct) / 100;
    const subtotal = gold + making + wastage;
    const gst = subtotal * 0.03;
    return {
      stats: [
        { label: 'कुल कीमत (GST सहित)', value: inr(subtotal + gst), tone: '#a16207' },
        { label: 'सोने की कीमत', value: inr(gold) },
        { label: 'Making charges', value: inr(making) },
        { label: 'Wastage/अन्य', value: inr(wastage) },
        { label: 'GST (3%)', value: inr(gst) },
        { label: 'प्रति gram असली लागत', value: inr((subtotal + gst) / v.weight) },
      ],
      note: 'Making charges हर ज्वेलर पर अलग होते हैं और बेचने पर वापस नहीं मिलते। Bill पर वजन, purity (BIS hallmark), making charges और GST अलग-अलग लिखवाएं।',
    };
  },
  explainer: {
    heading: 'Making charges पर बचत कैसे करें?',
    paragraphs: [
      'साधारण डिज़ाइन पर making charges 8–12% और भारी कारीगरी वाले गहनों पर 20–25% तक जा सकते हैं। दो-तीन ज्वेलर्स से प्रति gram making charge पूछकर तुलना करें — सिर्फ सोने के भाव की तुलना काफी नहीं है।',
      'पुराना सोना exchange करते समय भी melting/wastage कटौती पूछें। ऊपर के calculator से bill का हर हिस्सा पहले से जांच लें।',
    ],
  },
  compare: [
    { label: 'आज का सोने का भाव', href: '/rates/gold-rate-26-december-2026-hindi/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
  ],
};

const ccMinimum: ToolConfig = {
  accent: '#be123c',
  fields: [
    { key: 'outstanding', label: 'Credit card बकाया', min: 1000, max: 2000000, step: 1000, default: 100000, suffix: '₹' },
    { key: 'apr', label: 'वार्षिक ब्याज दर (APR)', min: 12, max: 60, step: 1, default: 42, suffix: '%' },
    { key: 'minPct', label: 'Minimum due प्रतिशत', min: 2, max: 20, step: 0.5, default: 5, suffix: '%' },
    { key: 'fixed', label: 'तुलना: हर महीने निश्चित भुगतान', min: 1000, max: 200000, step: 500, default: 10000, suffix: '₹' },
  ],
  compute: (v) => {
    const simulate = (pay: (bal: number) => number) => {
      let bal = v.outstanding, months = 0, interest = 0;
      while (bal > 1 && months < 600) {
        const i = (bal * v.apr) / 1200;
        interest += i; bal += i;
        bal -= Math.min(bal, Math.max(pay(bal), i + 1));
        months++;
      }
      return { months, interest };
    };
    const minOnly = simulate((bal) => (bal * v.minPct) / 100);
    const fixedPay = simulate(() => v.fixed);
    return {
      stats: [
        { label: 'सिर्फ minimum due: समय', value: `${minOnly.months} माह`, tone: '#be123c' },
        { label: 'सिर्फ minimum due: कुल ब्याज', value: inr(minOnly.interest) },
        { label: 'निश्चित भुगतान: समय', value: `${fixedPay.months} माह` },
        { label: 'निश्चित भुगतान: कुल ब्याज', value: inr(fixedPay.interest) },
        { label: 'ब्याज की बचत', value: inr(Math.max(0, minOnly.interest - fixedPay.interest)) },
        { label: 'पहला minimum due', value: inr((v.outstanding * v.minPct) / 100) },
      ],
      note: 'Minimum due भरने से late fee बचती है, लेकिन बचे बकाए पर ऊंचा ब्याज लगता रहता है और interest-free period भी खत्म हो जाता है। नया खर्च इस हिसाब में शामिल नहीं है।',
    };
  },
  explainer: {
    heading: 'Minimum due का जाल',
    paragraphs: [
      'Credit card का ब्याज आमतौर पर 36–48% सालाना होता है। सिर्फ 5% minimum due भरने पर बकाया धीरे-धीरे घटता है और कुल ब्याज कई बार मूल रकम के करीब पहुंच जाता है — ऊपर का हिसाब यही दिखाता है।',
      'बेहतर रणनीति: खर्च रोककर एक निश्चित मासिक रकम तय करें, या कम दर वाले personal loan से बकाया बंद करें। जनवरी 2027 से credit card नियमों में बदलाव भी आ रहे हैं, statement ध्यान से पढ़ें।',
    ],
  },
  compare: [
    { label: 'Credit Card EMI Calculator', href: '/calculators/credit-card-emi-calculator/' },
    { label: 'Personal Loan Calculator', href: '/calculators/personal-loan-calculator/' },
    { label: 'Debt Payoff Calculator', href: '/debt-payoff-calculator/' },
  ],
};

const tax234c: ToolConfig = {
  accent: '#7c3aed',
  fields: [
    { key: 'tax', label: 'कुल tax liability (साल भर की)', min: 10000, max: 10000000, step: 5000, default: 300000, suffix: '₹' },
    { key: 'paid', label: 'किस्त की तारीख तक जमा advance tax', min: 0, max: 10000000, step: 5000, default: 150000, suffix: '₹' },
    { key: 'quarter', label: 'कौन-सी किस्त?', min: 15, max: 100, step: 1, default: 75, type: 'select', options: [
      { label: '15 June — 15% (3 माह ब्याज)', value: 15 },
      { label: '15 September — 45% (3 माह ब्याज)', value: 45 },
      { label: '15 December — 75% (3 माह ब्याज)', value: 75 },
      { label: '15 March — 100% (1 माह ब्याज)', value: 100 },
    ] },
  ],
  compute: (v) => {
    const required = (v.tax * v.quarter) / 100;
    const reliefPct = v.quarter === 15 ? 12 : v.quarter === 45 ? 36 : null;
    const shortfall = Math.max(0, required - v.paid);
    const months = v.quarter === 100 ? 1 : 3;
    const relief = reliefPct !== null && v.paid >= (v.tax * reliefPct) / 100;
    const interest = relief ? 0 : shortfall * 0.01 * months;
    return {
      stats: [
        { label: '234C ब्याज (अनुमानित)', value: inr(interest), tone: '#7c3aed' },
        { label: 'इस किस्त तक जरूरी जमा', value: inr(required) },
        { label: 'कमी (shortfall)', value: inr(shortfall) },
        { label: 'ब्याज अवधि', value: `${months} माह @1%/माह` },
        { label: 'Relief सीमा', value: reliefPct ? `${reliefPct}% जमा पर ब्याज नहीं` : 'लागू नहीं' },
        { label: 'Relief मिला?', value: relief ? 'हाँ' : 'नहीं' },
      ],
      note: 'धारा 234C में किस्त की कमी पर 1% प्रति माह ब्याज लगता है। June किस्त में 12% और September में 36% तक जमा हो तो ब्याज नहीं लगता। अंतिम हिसाब ITR utility के अनुसार होगा।',
    };
  },
  explainer: {
    heading: 'Advance tax किस्तें याद रखें',
    paragraphs: [
      'जिनकी tax liability ₹10,000 से ज्यादा है, उन्हें 15 June (15%), 15 September (45%), 15 December (75%) और 15 March (100%) तक advance tax जमा करना होता है। Salary से TDS कटता है तो वह भी जमा में गिना जाता है।',
      '31 दिसंबर की ITR deadline के साथ-साथ December किस्त की कमी पर 234C ब्याज भी जांच लें — ऊपर calculator से अंदाजा लगाकर बची रकम तुरंत जमा करें, ब्याज हर महीने बढ़ता है।',
    ],
  },
  compare: [
    { label: 'Advance Tax Calculator', href: '/calculators/advance-tax-calculator/' },
    { label: 'Income Tax Calculator', href: '/calculators/income-tax-calculator/' },
    { label: 'ITR Late Fee Calculator', href: '/calculators/itr-late-fee-234f-calculator/' },
  ],
};

const itr234f: ToolConfig = {
  accent: '#0369a1',
  fields: [
    { key: 'income', label: 'कुल आय (total income)', min: 0, max: 10000000, step: 10000, default: 900000, suffix: '₹' },
    { key: 'taxDue', label: 'बकाया tax (जमा के बाद बचा)', min: 0, max: 5000000, step: 1000, default: 20000, suffix: '₹' },
    { key: 'months', label: 'देरी (महीने)', min: 1, max: 24, step: 1, default: 3, suffix: 'माह' },
  ],
  compute: (v) => {
    const fee = v.income <= 500000 ? 1000 : 5000;
    const interest234a = v.taxDue * 0.01 * v.months;
    return {
      stats: [
        { label: 'कुल अतिरिक्त लागत', value: inr(fee + interest234a), tone: '#0369a1' },
        { label: '234F late fee', value: inr(fee) },
        { label: '234A ब्याज (1%/माह)', value: inr(interest234a) },
        { label: 'Fee की सीमा', value: v.income <= 500000 ? 'आय ₹5L तक: ₹1,000' : 'आय ₹5L से ज्यादा: ₹5,000' },
        { label: 'हर महीने बढ़ता ब्याज', value: inr(v.taxDue * 0.01) },
        { label: 'सलाह', value: 'आज ही file करें' },
      ],
      note: 'Belated/revised ITR की अंतिम तारीख 31 दिसंबर 2026 है। देर से file करने पर 234F fee के साथ बकाया tax पर 234A ब्याज भी लगता है और पुराने नुकसान (loss) आगे ले जाना मुश्किल हो सकता है।',
    };
  },
  explainer: {
    heading: 'देरी की कीमत हर महीने बढ़ती है',
    paragraphs: [
      'धारा 234F की late fee आय ₹5 लाख तक ₹1,000 और उससे ज्यादा पर ₹5,000 है। इसके अलावा बकाया tax पर धारा 234A में 1% प्रति माह ब्याज जुड़ता रहता है — यानी file जितना टालेंगे, लागत उतनी बढ़ेगी।',
      'अगर refund बनता है तो भी देरी से ब्याज (234A) नहीं, लेकिन fee लग सकती है और refund देर से मिलेगा। 31 दिसंबर 2026 से पहले belated या revised return जरूर file कर दें।',
    ],
  },
  compare: [
    { label: 'Income Tax Calculator', href: '/calculators/income-tax-calculator/' },
    { label: '234C Advance Tax Interest', href: '/calculators/advance-tax-interest-234c-calculator/' },
    { label: 'Tax regime guide (Learn)', href: '/learn/new-tax-regime-vs-old-regime-fy-2026-27-hindi/' },
  ],
};

const prepayVsSip: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'amount', label: 'अतिरिक्त रकम', min: 10000, max: 10000000, step: 10000, default: 500000, suffix: '₹' },
    { key: 'loanRate', label: 'Home loan ब्याज दर', min: 5, max: 15, step: 0.1, default: 8.5, suffix: '%' },
    { key: 'sipReturn', label: 'SIP अनुमानित return', min: 0, max: 20, step: 0.5, default: 12, suffix: '%' },
    { key: 'years', label: 'समय अवधि', min: 1, max: 30, step: 1, default: 10, suffix: 'वर्ष' },
  ],
  compute: (v) => {
    const interestSaved = v.amount * (Math.pow(1 + v.loanRate / 100, v.years) - 1);
    const sipValue = v.amount * Math.pow(1 + v.sipReturn / 100, v.years);
    const sipGain = sipValue - v.amount;
    return {
      stats: [
        { label: 'Prepayment से ब्याज बचत*', value: inr(interestSaved), tone: '#15803d' },
        { label: 'SIP में अनुमानित मूल्य', value: inr(sipValue) },
        { label: 'SIP अनुमानित लाभ', value: inr(sipGain) },
        { label: 'अंतर (SIP − बचत)', value: inr(sipGain - interestSaved) },
        { label: 'निश्चित फायदा', value: 'Prepayment' },
        { label: 'जोखिम', value: 'SIP: market-linked' },
      ],
      note: '*बचत का सरल अनुमान: prepay की रकम उतने वर्षों तक loan दर पर ब्याज बचाती है; असली बचत बचे कार्यकाल और EMI घटाने/अवधि घटाने के चुनाव पर निर्भर है। SIP return गारंटीड नहीं है और उस पर tax भी लगेगा, जबकि ब्याज बचत tax-free और निश्चित है।',
    };
  },
  explainer: {
    heading: 'फैसला सिर्फ return से नहीं होता',
    paragraphs: [
      'गणित में SIP का अनुमानित return loan दर से ज्यादा दिख सकता है, लेकिन वह जोखिम के साथ आता है। Prepayment का फायदा निश्चित है और मानसिक शांति भी देता है — खासकर जब loan दर 9% से ऊपर हो या retirement करीब हो।',
      'बीच का रास्ता भी है: आधी रकम prepay, आधी SIP। Emergency fund और insurance पहले पूरे हों, तभी यह तुलना मायने रखती है।',
    ],
  },
  compare: [
    { label: 'Home Loan Calculator', href: '/calculators/home-loan-calculator/' },
    { label: 'SIP Calculator', href: '/calculators/sip-calculator/' },
    { label: 'Loan Prepayment Calculator', href: '/calculators/loan-prepayment-calculator/' },
  ],
};

const suryaGhar: ToolConfig = {
  accent: '#ea580c',
  fields: [
    { key: 'kw', label: 'Solar system क्षमता', min: 1, max: 10, step: 0.5, default: 3, suffix: 'kW' },
    { key: 'costPerKw', label: 'लागत प्रति kW (अनुमानित)', min: 40000, max: 120000, step: 1000, default: 65000, suffix: '₹' },
    { key: 'unitRate', label: 'बिजली दर (प्रति unit)', min: 3, max: 15, step: 0.5, default: 7, suffix: '₹' },
  ],
  compute: (v) => {
    const subsidy = Math.min(78000, Math.min(v.kw, 2) * 30000 + Math.max(0, Math.min(v.kw, 3) - 2) * 18000);
    const cost = v.kw * v.costPerKw;
    const monthlyUnits = v.kw * 120;
    const monthlySaving = monthlyUnits * v.unitRate;
    const net = cost - subsidy;
    return {
      stats: [
        { label: 'केंद्रीय सब्सिडी', value: inr(subsidy), tone: '#ea580c' },
        { label: 'कुल अनुमानित लागत', value: inr(cost) },
        { label: 'सब्सिडी के बाद आपकी लागत', value: inr(net) },
        { label: 'मासिक उत्पादन (अनुमानित)', value: `${num(monthlyUnits)} units` },
        { label: 'मासिक बिल बचत', value: inr(monthlySaving) },
        { label: 'लागत वसूली (payback)', value: monthlySaving > 0 ? `${(net / (monthlySaving * 12)).toFixed(1)} वर्ष` : '—' },
      ],
      note: 'PM Surya Ghar Muft Bijli Yojana में सब्सिडी: पहले 2 kW पर ₹30,000/kW और तीसरे kW पर ₹18,000 — अधिकतम ₹78,000 (विशेष राज्यों में ₹85,800 तक)। आवेदन pmsuryaghar.gov.in पर, DISCOM approval और net-metering के बाद सब्सिडी खाते में आती है। उत्पादन धूप और छत की दिशा पर निर्भर है।',
    };
  },
  explainer: {
    heading: '300 unit मुफ्त बिजली का हिसाब',
    paragraphs: [
      'योजना का लक्ष्य हर घर को हर महीने 300 unit तक मुफ्त बिजली देना है। 3 kW system औसतन महीने में लगभग 360 unit बनाता है, इसलिए ज्यादातर घरों का बिल लगभग शून्य हो जाता है और अतिरिक्त बिजली grid में जाती है।',
      'सब्सिडी सिर्फ आवासीय (residential) कनेक्शन पर है और vendor DISCOM-registered होना चाहिए। पहले portal पर आवेदन, फिर feasibility approval — बिना approval लगवाने पर सब्सिडी नहीं मिलेगी।',
    ],
  },
  compare: [
    { label: 'PM Surya Ghar Yojana guide', href: '/government-schemes/pm-surya-ghar-muft-bijli-yojana-rooftop-solar-scheme/' },
    { label: 'EMI Calculator', href: '/calculators/emi-calculator/' },
    { label: 'सभी Sarkari Yojana', href: '/schemes/' },
  ],
};

const edu80e: ToolConfig = {
  accent: '#0e7490',
  fields: [
    { key: 'loan', label: 'Education loan राशि', min: 50000, max: 10000000, step: 50000, default: 1500000, suffix: '₹' },
    { key: 'rate', label: 'ब्याज दर', min: 5, max: 18, step: 0.1, default: 11, suffix: '%' },
    { key: 'years', label: 'चुकौती अवधि', min: 1, max: 15, step: 1, default: 7, suffix: 'वर्ष' },
    { key: 'slab', label: 'आपका tax slab', min: 0, max: 42, step: 1, default: 20, suffix: '%' },
  ],
  compute: (v) => {
    const r = v.rate / 1200;
    const n = v.years * 12;
    const emi = (v.loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalInterest = emi * n - v.loan;
    const eligibleYears = Math.min(v.years, 8);
    const eligibleInterest = totalInterest * (eligibleYears / v.years);
    return {
      stats: [
        { label: 'मासिक EMI', value: inr(emi), tone: '#0e7490' },
        { label: 'कुल ब्याज', value: inr(totalInterest) },
        { label: '80E योग्य ब्याज (अनुमानित)', value: inr(eligibleInterest) },
        { label: 'कुल tax बचत (slab पर)', value: inr((eligibleInterest * v.slab) / 100) },
        { label: 'औसत सालाना बचत', value: inr((eligibleInterest * v.slab) / 100 / eligibleYears) },
        { label: 'योग्य अवधि', value: `${eligibleYears} वर्ष (अधिकतम 8)` },
      ],
      note: 'धारा 80E में शिक्षा ऋण के पूरे ब्याज पर कोई सीमा नहीं है, लेकिन यह सिर्फ old tax regime में मिलती है, principal पर नहीं, और अधिकतम 8 assessment years तक। ऋण मान्यता प्राप्त संस्थान से उच्च शिक्षा के लिए और bank/NBFC से लिया होना चाहिए।',
    };
  },
  explainer: {
    heading: '80E का फायदा कब असली होता है?',
    paragraphs: [
      'New regime में 80E कटौती नहीं मिलती, इसलिए शिक्षा ऋण वालों को हर साल दोनों regime की तुलना करनी चाहिए। ब्याज ज्यादा और slab ऊंचा हो तो old regime आगे निकल सकता है।',
      'ब्याज का certificate bank से हर साल लें और ITR में सही धारा में claim करें। माता-पिता ने ऋण लिया है तो कटौती भी वही claim करेंगे, छात्र नहीं।',
    ],
  },
  compare: [
    { label: 'Education Loan Calculator', href: '/calculators/education-loan-calculator/' },
    { label: 'Regime Comparison Calculator', href: '/calculators/income-tax-regime-comparison-calculator/' },
    { label: 'Tax regime guide (Learn)', href: '/learn/new-tax-regime-vs-old-regime-fy-2026-27-hindi/' },
  ],
};

export const Nps80WithdrawalCalculator = () => <GenericTool config={nps80} />;
export const PensionCommutationCalculator = () => <GenericTool config={commutation} />;
export const EpfoPf10WithdrawalCalculator = () => <GenericTool config={epfo10} />;
export const GoldMakingChargesCalculator = () => <GenericTool config={goldMaking} />;
export const CreditCardMinimumDueCalculator = () => <GenericTool config={ccMinimum} />;
export const AdvanceTaxInterest234cCalculator = () => <GenericTool config={tax234c} />;
export const ItrLateFee234fCalculator = () => <GenericTool config={itr234f} />;
export const HomeLoanPrepaymentVsSipCalculator = () => <GenericTool config={prepayVsSip} />;
export const PmSuryaGharSubsidyCalculator = () => <GenericTool config={suryaGhar} />;
export const EducationLoanTax80eCalculator = () => <GenericTool config={edu80e} />;
