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


// ---- 27 Dec 2026 trending tools (rules checked 27 Dec 2026; estimates only) ----
const labourGratuity: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'wage', label: 'मासिक वेतन (Basic+DA, नए कोड में कुल वेतन का कम से कम 50%)', min: 10000, max: 500000, step: 1000, default: 60000, suffix: '₹' },
    { key: 'years', label: 'सेवा वर्ष', min: 1, max: 40, step: 1, default: 7, suffix: 'वर्ष' },
    { key: 'type', label: 'कर्मचारी प्रकार', min: 0, max: 1, step: 1, default: 0, type: 'select', options: [
      { label: 'स्थायी कर्मचारी (5 वर्ष बाद पात्र)', value: 0 },
      { label: 'Fixed-term अनुबंध (1 वर्ष से pro-rata)', value: 1 },
    ] },
  ],
  compute: (v) => {
    const eligible = v.type === 1 ? v.years >= 1 : v.years >= 5;
    const amount = (15 / 26) * v.wage * v.years;
    return {
      stats: [
        { label: 'अनुमानित ग्रेच्युटी', value: eligible ? inr(amount) : 'अभी पात्र नहीं', tone: '#15803d' },
        { label: 'प्रति वर्ष ग्रेच्युटी', value: inr((15 / 26) * v.wage) },
        { label: 'Tax-free सीमा (private)', value: inr(Math.min(amount, 2000000)) },
        { label: 'Taxable हिस्सा (₹20 लाख से ऊपर)', value: inr(Math.max(0, amount - 2000000)) },
        { label: 'पात्रता', value: eligible ? 'पात्र' : (v.type === 1 ? '1 वर्ष पूरे करें' : '5 वर्ष पूरे करें') },
      ],
      note: 'फॉर्मूला: (15/26) × अंतिम वेतन (Basic+DA) × सेवा वर्ष। 21 Nov 2025 से लागू नए लेबर कोड में fixed-term कर्मचारियों को 1 वर्ष से pro-rata ग्रेच्युटी मिलती है; स्थायी कर्मचारियों के लिए 5 वर्ष का नियम जारी है। वेतन की परिभाषा में allowances कुल CTC के 50% से ज्यादा नहीं हो सकते, जिससे Basic बढ़ने पर ग्रेच्युटी भी बढ़ती है। अंतिम राशि कंपनी/राज्य नियमों से तय होगी।',
    };
  },
  explainer: { heading: 'नए लेबर कोड में क्या बदला?', paragraphs: [
    'सबसे बड़ा बदलाव fixed-term कर्मचारियों के लिए है — अब 1 साल के अनुबंध पर भी pro-rata ग्रेच्युटी मिलेगी, पहले 5 साल पूरे करना जरूरी था। स्थायी कर्मचारियों के लिए 5 साल का नियम नहीं बदला है।',
    'दूसरा बदलाव वेतन की परिभाषा है: Basic+DA कुल वेतन का कम से कम 50% होगा। जिनकी CTC में allowances ज्यादा थे, उनका Basic बढ़ेगा और ग्रेच्युटी व PF दोनों का आधार बढ़ जाएगा — ऊपर अपना वेतन डालकर असर देखें।',
  ] },
  compare: [
    { label: 'Gratuity Calculator', href: '/calculators/gratuity-calculator/' },
    { label: 'EPF Calculator', href: '/calculators/epf-calculator/' },
    { label: 'EPF/EPS Pension Guide (Learn)', href: '/learn/epf-eps-pension-complete-guide-hindi-2026/' },
  ],
};

const propertyLtcg: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'sale', label: 'बिक्री मूल्य', min: 500000, max: 200000000, step: 100000, default: 12000000, suffix: '₹' },
    { key: 'cost', label: 'खरीद लागत', min: 100000, max: 100000000, step: 100000, default: 4000000, suffix: '₹' },
    { key: 'ciiBuy', label: 'खरीद वर्ष का CII', min: 100, max: 400, step: 1, default: 200, help: 'FY 2026-27 का CII 384 है; खरीद वर्ष का index डालें।' },
    { key: 'expenses', label: 'बिक्री खर्च (brokerage आदि)', min: 0, max: 2000000, step: 10000, default: 100000, suffix: '₹' },
  ],
  compute: (v) => {
    const gainNew = Math.max(0, v.sale - v.cost - v.expenses);
    const indexed = (v.cost * 384) / Math.max(1, v.ciiBuy);
    const gainOld = Math.max(0, v.sale - indexed - v.expenses);
    const taxNew = gainNew * 0.125, taxOld = gainOld * 0.2;
    return {
      stats: [
        { label: 'नया नियम: 12.5% बिना indexation — tax', value: inr(taxNew), tone: '#b45309' },
        { label: 'पुराना नियम: 20% indexation के साथ — tax', value: inr(taxOld) },
        { label: 'Indexed लागत', value: inr(indexed) },
        { label: 'सस्ता विकल्प', value: taxNew <= taxOld ? '12.5% बिना indexation' : '20% indexation सहित' },
        { label: 'बचत (सस्ते विकल्प से)', value: inr(Math.abs(taxNew - taxOld)) },
      ],
      note: 'दोनों विकल्पों का चुनाव (grandfathering) सिर्फ resident individual/HUF को मिलता है, वह भी 23 जुलाई 2024 से पहले खरीदी property पर; उसके बाद की खरीद पर सिर्फ 12.5% बिना indexation लागू है। ऊपर cess/surcharge शामिल नहीं है। CII FY 2026-27 = 384।',
    };
  },
  explainer: { heading: 'कौन सा विकल्प सस्ता पड़ेगा?', paragraphs: [
    'जितनी पुरानी खरीद और जितनी ज्यादा महंगाई (indexation), उतना पुराना 20% वाला विकल्प फायदेमंद हो सकता है। हाल की खरीद पर आमतौर पर 12.5% बिना indexation सस्ता पड़ता है क्योंकि दर काफी कम है।',
    'ऊपर दोनों tax साथ-साथ दिखते हैं — ITR भरते समय वही विकल्प चुनें जो कम tax दे, बशर्ते आप grandfathering के पात्र हों। Section 54/54EC की छूट अलग से लागू हो सकती है।',
  ] },
  compare: [
    { label: 'Capital Gains Tax Calculator', href: '/calculators/capital-gains-tax-calculator/' },
    { label: 'Income Tax Calculator', href: '/calculators/income-tax-calculator/' },
    { label: 'Stamp Duty Calculator', href: '/calculators/stamp-duty-calculator/' },
  ],
};

const equityTax: ToolConfig = {
  accent: '#0f766e',
  fields: [
    { key: 'gain', label: 'कुल gain (लाभ)', min: 0, max: 50000000, step: 10000, default: 500000, suffix: '₹' },
    { key: 'type', label: 'Holding अवधि', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: '12 महीने से कम (STCG 20%)', value: 0 },
      { label: '12 महीने या ज्यादा (LTCG 12.5%)', value: 1 },
    ] },
    { key: 'usedExemption', label: 'इस साल पहले से इस्तेमाल LTCG छूट (₹1.25 लाख तक)', min: 0, max: 125000, step: 5000, default: 0, suffix: '₹' },
  ],
  compute: (v) => {
    const exempt = v.type === 1 ? Math.min(v.gain, Math.max(0, 125000 - v.usedExemption)) : 0;
    const taxable = Math.max(0, v.gain - exempt);
    const rate = v.type === 1 ? 0.125 : 0.2;
    const tax = taxable * rate, cess = tax * 0.04;
    return {
      stats: [
        { label: 'कुल tax (4% cess सहित)', value: inr(tax + cess), tone: '#0f766e' },
        { label: 'Taxable gain', value: inr(taxable) },
        { label: 'छूट वाला हिस्सा', value: inr(exempt) },
        { label: 'लागू दर', value: v.type === 1 ? '12.5%' : '20%' },
        { label: 'Tax के बाद बचा gain', value: inr(v.gain - tax - cess) },
      ],
      note: 'Listed equity/equity mutual fund पर STCG 20% और LTCG 12.5% (सालाना ₹1.25 लाख छूट के ऊपर) लागू है; surcharge अलग से लग सकता है। हर साल ₹1.25 लाख तक LTCG book करके (tax harvesting) छूट का फायदा लिया जा सकता है — लेकिन exit load और STT का खर्च भी गिनें।',
    };
  },
  explainer: { heading: '₹1.25 लाख छूट का सही इस्तेमाल', paragraphs: [
    'LTCG छूट हर वित्तीय वर्ष मिलती है, इसलिए बड़े gain को दो सालों में बांटने से दो बार छूट मिल सकती है। ऊपर "पहले से इस्तेमाल छूट" डालकर देखें कि इस साल कितनी छूट बची है।',
    'STCG पर कोई छूट नहीं है और दर 20% है — 12 महीने पूरे होने से कुछ दिन पहले बेचना महंगा पड़ सकता है, इसलिए holding अवधि जरूर जांचें।',
  ] },
  compare: [
    { label: 'Capital Gains Calculator', href: '/calculators/capital-gains-tax-calculator/' },
    { label: 'SIP Calculator', href: '/calculators/sip-calculator/' },
    { label: 'Mutual Fund Returns Calculator', href: '/calculators/mutual-fund-returns-calculator/' },
  ],
};

const gstSlab: ToolConfig = {
  accent: '#c2410c',
  fields: [
    { key: 'price', label: 'पुरानी GST सहित कीमत', min: 100, max: 10000000, step: 100, default: 41300, suffix: '₹' },
    { key: 'oldRate', label: 'पुराना GST slab', min: 0, max: 4, step: 1, default: 3, type: 'select', options: [
      { label: '5%', value: 0 }, { label: '12%', value: 1 }, { label: '18%', value: 2 }, { label: '28%', value: 3 }, { label: '28% + cess (लगभग 43%)', value: 4 },
    ] },
    { key: 'newRate', label: 'नया GST 2.0 slab', min: 0, max: 3, step: 1, default: 2, type: 'select', options: [
      { label: 'Nil (0%)', value: 0 }, { label: '5%', value: 1 }, { label: '18%', value: 2 }, { label: '40%', value: 3 },
    ] },
  ],
  compute: (v) => {
    const oldRates = [5, 12, 18, 28, 43], newRates = [0, 5, 18, 40];
    const base = v.price / (1 + oldRates[v.oldRate] / 100);
    const newPrice = base * (1 + newRates[v.newRate] / 100);
    return {
      stats: [
        { label: 'नई कीमत (GST 2.0)', value: inr(newPrice), tone: '#c2410c' },
        { label: 'बचत / अतिरिक्त', value: (v.price - newPrice >= 0 ? 'बचत ' : 'अतिरिक्त ') + inr(Math.abs(v.price - newPrice)) },
        { label: 'Base कीमत (GST बिना)', value: inr(base) },
        { label: 'पुराना GST', value: inr(v.price - base) },
        { label: 'नया GST', value: inr(newPrice - base) },
      ],
      note: '22 सितंबर 2025 से GST के मुख्य slab 5%, 18% और 40% (sin/luxury) हैं; individual health/life insurance premium पर GST Nil है। असली कीमत HSN, मूल्य सीमा और कंपनी के price revision पर निर्भर करती है — बिल पर नया slab जांचें।',
    };
  },
  explainer: { heading: 'GST 2.0 में आपकी बचत कैसे गिनें?', paragraphs: [
    'पहले पुरानी कीमत से base price निकालें, फिर उस पर नया slab लगाएं — यही हिसाब ऊपर का calculator करता है। AC, cement, छोटी कार जैसी चीजें 28% से 18% पर आईं, इसलिए बड़ी बचत दिखती है।',
    'ध्यान दें: कुछ चीजें महंगी भी हुई हैं, जैसे ₹2,500 से ऊपर के कपड़े 5% से 18% पर गए। खरीद से पहले बिल में GST दर जरूर देखें।',
  ] },
  compare: [
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
    { label: 'GST 2.0 Complete Guide (Learn)', href: '/learn/gst-2-0-complete-guide-hindi-2026/' },
    { label: 'Car Loan Calculator', href: '/calculators/car-loan-calculator/' },
  ],
};

const kccSubvention: ToolConfig = {
  accent: '#65a30d',
  fields: [
    { key: 'loan', label: 'KCC ऋण राशि', min: 10000, max: 1000000, step: 10000, default: 300000, suffix: '₹' },
    { key: 'months', label: 'ऋण अवधि', min: 1, max: 12, step: 1, default: 12, suffix: 'माह' },
    { key: 'prompt', label: 'समय पर चुकौती (prompt repayment)', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: 'हां — 3% अतिरिक्त छूट मिलेगी', value: 1 },
      { label: 'नहीं', value: 0 },
    ] },
  ],
  compute: (v) => {
    const eligibleAmt = Math.min(v.loan, 300000);
    const excess = Math.max(0, v.loan - 300000);
    const effRate = v.prompt === 1 ? 4 : 7;
    const interestEligible = (eligibleAmt * effRate * v.months) / 1200;
    const interestExcess = (excess * 9 * v.months) / 1200;
    const withoutSubvention = (v.loan * 9 * v.months) / 1200;
    return {
      stats: [
        { label: 'कुल ब्याज (subvention के साथ)', value: inr(interestEligible + interestExcess), tone: '#65a30d' },
        { label: 'प्रभावी दर (₹3 लाख तक)', value: `${effRate}% सालाना` },
        { label: 'बिना योजना ब्याज (9% मानकर)', value: inr(withoutSubvention) },
        { label: 'अनुमानित बचत', value: inr(Math.max(0, withoutSubvention - interestEligible - interestExcess)) },
        { label: 'कुल चुकौती राशि', value: inr(v.loan + interestEligible + interestExcess) },
      ],
      note: 'Modified Interest Subvention Scheme में ₹3 लाख तक के crop loan पर बैंक 7% पर देता है और समय पर चुकाने पर 3% अतिरिक्त छूट से प्रभावी दर 4% रह जाती है। Budget 2025-26 में सीमा ₹5 लाख करने की घोषणा हुई, लेकिन RBI के FY2025-26 circular में रियायती दर ₹3 लाख तक दिखी — ₹3 लाख से ऊपर बैंक से पुष्टि करें। ऊपर ₹3 लाख से ऊपर 9% माना गया है।',
    };
  },
  explainer: { heading: '4% ब्याज का फायदा कैसे मिलेगा?', paragraphs: [
    'शर्त सिर्फ समय पर चुकौती है: देय तारीख तक पूरा ऋण चुकाने पर 3% prompt repayment incentive मिलता है, वरना दर 7% रहती है। देरी होने पर छूट भी जाती है और credit history भी बिगड़ती है।',
    'KCC में फसल ऋण के साथ पशुपालन/मछली पालन के लिए भी सीमा मिल सकती है। अपनी land holding और scale of finance के हिसाब से बैंक सीमा तय करता है।',
  ] },
  compare: [
    { label: 'Loan Calculator', href: '/calculators/loan-calculator/' },
    { label: 'EMI Calculator', href: '/calculators/emi-calculator/' },
    { label: 'PM-Kisan Status Guide', href: '/government-schemes/pm-kisan-status-check-2026-by-aadhaar/' },
  ],
};

const senior80ttb: ToolConfig = {
  accent: '#7c3aed',
  fields: [
    { key: 'interest', label: 'सालाना ब्याज आय (FD/RD/बचत खाता)', min: 0, max: 2000000, step: 5000, default: 180000, suffix: '₹' },
    { key: 'slab', label: 'आपका tax slab (old regime)', min: 0, max: 30, step: 5, default: 20, suffix: '%' },
  ],
  compute: (v) => {
    const deduction = Math.min(v.interest, 50000);
    return {
      stats: [
        { label: '80TTB कटौती', value: inr(deduction), tone: '#7c3aed' },
        { label: 'अनुमानित tax बचत (cess सहित)', value: inr((deduction * v.slab * 1.04) / 100) },
        { label: 'Taxable ब्याज आय', value: inr(Math.max(0, v.interest - deduction)) },
        { label: 'Advance tax', value: 'Business आय न हो तो छूट' },
      ],
      note: '60 वर्ष या उससे अधिक उम्र के निवासियों को धारा 80TTB में ब्याज आय पर ₹50,000 तक कटौती मिलती है — सिर्फ old regime में। New regime में यह कटौती नहीं है, इसलिए regime चुनने से पहले दोनों का tax तुलना करें। ₹1 लाख तक बढ़ाने की चर्चा की पुष्टि enacted कानून से नहीं हुई है (27 Dec 2026)।',
    };
  },
  explainer: { heading: 'Senior citizen के लिए regime कैसे चुनें?', paragraphs: [
    'अगर आपकी ब्याज आय ज्यादा है और 80C/80D जैसी कटौतियां भी हैं, तो old regime फायदेमंद हो सकता है। सिर्फ pension और थोड़ा ब्याज है तो new regime का कम slab अक्सर बेहतर रहता है।',
    'एक और फायदा: business/profession आय न हो तो senior citizen को advance tax भरने से छूट है — tax सीधे ITR के समय self-assessment से भरा जा सकता है, ब्याज जुर्माने के बिना।',
  ] },
  compare: [
    { label: 'Regime Comparison Calculator', href: '/calculators/income-tax-regime-comparison-calculator/' },
    { label: 'SCSS Calculator', href: '/calculators/scss-calculator/' },
    { label: 'Senior Citizen FD Rates', href: '/rates/senior-citizen-fd-rates-december-2026-hindi/' },
  ],
};

const health80d: ToolConfig = {
  accent: '#dc2626',
  fields: [
    { key: 'selfPremium', label: 'अपना/परिवार का health premium (सालाना)', min: 0, max: 200000, step: 1000, default: 30000, suffix: '₹' },
    { key: 'parentsPremium', label: 'माता-पिता का health premium', min: 0, max: 200000, step: 1000, default: 45000, suffix: '₹' },
    { key: 'parentsSenior', label: 'माता-पिता senior citizen हैं?', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: 'हां — सीमा ₹50,000', value: 1 }, { label: 'नहीं — सीमा ₹25,000', value: 0 },
    ] },
    { key: 'slab', label: 'आपका tax slab (old regime)', min: 0, max: 30, step: 5, default: 20, suffix: '%' },
  ],
  compute: (v) => {
    const selfDed = Math.min(v.selfPremium, 25000);
    const parentsDed = Math.min(v.parentsPremium, v.parentsSenior === 1 ? 50000 : 25000);
    const total = selfDed + parentsDed;
    return {
      stats: [
        { label: 'कुल 80D कटौती (old regime)', value: inr(total), tone: '#dc2626' },
        { label: 'अपने premium पर कटौती', value: inr(selfDed) },
        { label: 'माता-पिता premium पर कटौती', value: inr(parentsDed) },
        { label: 'अनुमानित tax बचत (cess सहित)', value: inr((total * v.slab * 1.04) / 100) },
        { label: 'New regime में 80D', value: '₹0 (कटौती नहीं)' },
      ],
      note: '80D कटौती सिर्फ old regime में मिलती है: अपने परिवार के लिए ₹25,000 (खुद senior हों तो ₹50,000) और माता-पिता के लिए अलग से ₹25,000/₹50,000। Preventive health check-up पर ₹5,000 इसी सीमा के अंदर शामिल है। GST 2.0 के बाद individual health premium पर GST Nil है, इसलिए premium खुद भी घटा है।',
    };
  },
  explainer: { heading: '80D के लिए old regime चुनें या नहीं?', paragraphs: [
    'सिर्फ 80D के लिए old regime चुनना तभी फायदेमंद है जब कुल कटौतियां (80C + 80D + HRA आदि) new regime के कम slab का फायदा पार कर जाएं। ऊपर tax बचत देखकर regime comparison calculator से दोनों का कुल tax मिलाएं।',
    'Premium हमेशा बैंक/online माध्यम से भरें — cash premium पर कटौती नहीं मिलती (health check-up अपवाद है)। माता-पिता का premium आप भरें तभी आपकी कटौती बनेगी।',
  ] },
  compare: [
    { label: 'Section 80D Calculator', href: '/calculators/section-80d-calculator/' },
    { label: 'Regime Comparison Calculator', href: '/calculators/income-tax-regime-comparison-calculator/' },
    { label: 'Health Insurance Calculator', href: '/calculators/health-insurance-calculator/' },
  ],
};

const endowmentIrr: ToolConfig = {
  accent: '#0369a1',
  fields: [
    { key: 'premium', label: 'सालाना premium', min: 5000, max: 1000000, step: 1000, default: 50000, suffix: '₹' },
    { key: 'years', label: 'Premium भरने के वर्ष', min: 1, max: 40, step: 1, default: 20, suffix: 'वर्ष' },
    { key: 'maturity', label: 'Maturity पर मिलने वाली राशि', min: 10000, max: 50000000, step: 10000, default: 1600000, suffix: '₹' },
    { key: 'maturityYear', label: 'Maturity वर्ष (शुरुआत से)', min: 1, max: 50, step: 1, default: 20, suffix: 'वर्ष' },
  ],
  compute: (v) => {
    const cash = (r: number) => {
      let npv = 0;
      for (let t = 0; t < v.years; t++) npv -= v.premium / Math.pow(1 + r, t);
      npv += v.maturity / Math.pow(1 + r, v.maturityYear);
      return npv;
    };
    let lo = -0.5, hi = 1;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (cash(mid) > 0) lo = mid; else hi = mid; }
    const irr = ((lo + hi) / 2) * 100;
    const paid = v.premium * v.years;
    return {
      stats: [
        { label: 'Policy का IRR (सालाना return)', value: `${irr.toFixed(2)}%`, tone: '#0369a1' },
        { label: 'कुल premium भरा', value: inr(paid) },
        { label: 'Maturity राशि', value: inr(v.maturity) },
        { label: 'कुल लाभ', value: inr(v.maturity - paid) },
        { label: 'PPF (7.1%) से तुलना', value: irr >= 7.1 ? 'PPF से बेहतर' : 'PPF से कम' },
      ],
      note: 'Endowment/money-back policy का IRR आमतौर पर 4–5.5% रहता है; bonus और final additional bonus guaranteed नहीं होते। IRDAI के Oct 2024 नियमों के बाद 1 वर्ष premium भरने पर भी special surrender value मिल सकती है — surrender से पहले IRR और बचे वर्षों का हिसाब जरूर देखें।',
    };
  },
  explainer: { heading: 'IRR से policy की असली तस्वीर', paragraphs: [
    'Maturity राशि बड़ी लगती है, लेकिन 20 साल में भरा premium और महंगाई गिनने पर return अक्सर FD/PPF से भी कम निकलता है। IRR वही एक संख्या है जो हर साल के premium को सही समय पर रखकर असली return बताती है।',
    'Insurance और investment अलग रखें: सुरक्षा के लिए term plan और निवेश के लिए PPF/index fund का संयोजन आमतौर पर endowment से आगे रहता है। पुरानी policy बंद करने से पहले surrender value और tax असर जांचें।',
  ] },
  compare: [
    { label: 'Life Insurance Calculator', href: '/calculators/life-insurance-calculator/' },
    { label: 'PPF Calculator', href: '/calculators/ppf-calculator/' },
    { label: 'Term Insurance Calculator', href: '/calculators/term-insurance-calculator/' },
  ],
};

const goldLoanLtv: ToolConfig = {
  accent: '#a16207',
  fields: [
    { key: 'grams', label: 'सोने का वजन (22K)', min: 1, max: 1000, step: 1, default: 50, suffix: 'gram' },
    { key: 'rate', label: 'सोने का भाव (प्रति gram, 22K)', min: 3000, max: 30000, step: 100, default: 11500, suffix: '₹' },
  ],
  compute: (v) => {
    const value = v.grams * v.rate;
    const tier = (loan: number) => (loan <= 250000 ? 0.85 : loan <= 500000 ? 0.8 : 0.75);
    let loan = value * 0.75;
    for (let i = 0; i < 20; i++) loan = value * tier(loan);
    const ltv = tier(loan);
    return {
      stats: [
        { label: 'अधिकतम gold loan', value: inr(loan), tone: '#a16207' },
        { label: 'सोने का मूल्य', value: inr(value) },
        { label: 'लागू LTV', value: `${Math.round(ltv * 100)}%` },
        { label: 'LTV tier', value: ltv === 0.85 ? '₹2.5 लाख तक — 85%' : ltv === 0.8 ? '₹2.5–5 लाख — 80%' : '₹5 लाख से ऊपर — 75%' },
      ],
      note: 'RBI के 6 जून 2025 के directions (1 अप्रैल 2026 तक compliance) के तहत consumption gold loan पर LTV tier हैं: ₹2.5 लाख तक 85%, ₹2.5–5 लाख 80%, उससे ऊपर 75%। बैंक सोने की शुद्धता और हाल के भाव के औसत से मूल्य तय करता है, इसलिए असली राशि थोड़ी अलग हो सकती है।',
    };
  },
  explainer: { heading: 'छोटे loan पर ज्यादा LTV क्यों?', paragraphs: [
    'नए tiered LTV से छोटे ऋण लेने वालों को सोने के मूल्य का बड़ा हिस्सा मिलता है — ₹2.5 लाख तक 85%। बड़े loan पर 75% की सीमा बैंक और ग्राहक दोनों का जोखिम सीमित रखती है।',
    'Loan लेते समय ब्याज दर, processing fee और नीलामी की शर्तें जरूर पढ़ें। समय पर ब्याज भरते रहने से सोना सुरक्षित रहता है और credit score भी बनता है।',
  ] },
  compare: [
    { label: 'Gold Loan EMI Calculator', href: '/calculators/gold-loan-emi-calculator/' },
    { label: 'Aaj ka Gold Rate', href: '/rates/gold-rate-27-december-2026-hindi/' },
    { label: 'Personal Loan Calculator', href: '/calculators/personal-loan-calculator/' },
  ],
};

const rewardPoints: ToolConfig = {
  accent: '#be185d',
  fields: [
    { key: 'points', label: 'Reward points', min: 0, max: 1000000, step: 100, default: 20000 },
    { key: 'valuePerPoint', label: 'प्रति point मूल्य (₹)', min: 0.05, max: 2, step: 0.05, default: 0.25, suffix: '₹' },
    { key: 'spend', label: 'Points कमाने के लिए किया खर्च', min: 1000, max: 10000000, step: 1000, default: 400000, suffix: '₹' },
    { key: 'annualFee', label: 'Card की सालाना fee (GST सहित)', min: 0, max: 50000, step: 100, default: 1180, suffix: '₹' },
  ],
  compute: (v) => {
    const worth = v.points * v.valuePerPoint;
    const effReturn = v.spend > 0 ? (worth / v.spend) * 100 : 0;
    const breakEven = effReturn > 0 ? v.annualFee / (effReturn / 100) : 0;
    return {
      stats: [
        { label: 'Points का कुल मूल्य', value: inr(worth), tone: '#be185d' },
        { label: 'खर्च पर प्रभावी return', value: `${effReturn.toFixed(2)}%` },
        { label: 'Fee निकालने के लिए जरूरी खर्च', value: breakEven ? inr(breakEven) : '—' },
        { label: 'Fee के बाद शुद्ध फायदा', value: inr(worth - v.annualFee) },
      ],
      note: 'Point का मूल्य redemption तरीके से बदलता है — statement credit पर अक्सर सबसे कम, flight/hotel transfer पर सबसे ज्यादा। बैंक कभी भी point value घटा (devalue) सकता है और points expire भी होते हैं, इसलिए जमा करने के बजाय समय पर इस्तेमाल करें।',
    };
  },
  explainer: { heading: 'Points का असली मूल्य कैसे पहचानें?', paragraphs: [
    'Card कंपनियां "10x points" जैसे बड़े अंक दिखाती हैं, लेकिन असली सवाल प्रति point रुपया मूल्य है। ऊपर दोनों डालकर प्रभावी return निकालें — 1% से नीचे return वाला card आमतौर पर साधारण cashback card से हार जाता है।',
    'सालाना fee तभी वसूल है जब rewards का मूल्य fee से साफ ज्यादा हो। Fee waiver की खर्च सीमा पूरी करने के लिए बेवजह खर्च करना उल्टा पड़ता है।',
  ] },
  compare: [
    { label: 'Credit Card EMI Calculator', href: '/calculators/credit-card-emi-calculator/' },
    { label: 'Credit Card Finder', href: '/calculators/credit-card-finder/' },
    { label: 'Budget Calculator', href: '/calculators/budget-calculator/' },
  ],
};

export const NewLabourCodeGratuityCalculator = () => <GenericTool config={labourGratuity} />;
export const LtcgPropertyIndexationCalculator = () => <GenericTool config={propertyLtcg} />;
export const StcgLtcgEquityTaxCalculator = () => <GenericTool config={equityTax} />;
export const Gst20SlabSavingsCalculator = () => <GenericTool config={gstSlab} />;
export const KisanCreditCardSubventionCalculator = () => <GenericTool config={kccSubvention} />;
export const SeniorCitizen80ttbCalculator = () => <GenericTool config={senior80ttb} />;
export const HealthInsurance80dCalculator = () => <GenericTool config={health80d} />;
export const EndowmentPolicyIrrCalculator = () => <GenericTool config={endowmentIrr} />;
export const GoldLoanLtv2026Calculator = () => <GenericTool config={goldLoanLtv} />;
export const CreditCardRewardPointsCalculator = () => <GenericTool config={rewardPoints} />;

// 28 Dec 2026 batch
// MoneyCal trending tools batch 28 Dec 2026. Paste into src/calculators/trending/tools.tsx
// (imports of GenericTool, inr, num, ToolConfig already exist there).
// Rules checked 28 Dec 2026; estimates only.

const ltcgHarvesting: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'value', label: 'फंड/शेयर की मौजूदा वैल्यू', min: 10000, max: 100000000, step: 10000, default: 2000000, suffix: '₹' },
    { key: 'cost', label: 'कुल खरीद लागत', min: 0, max: 100000000, step: 10000, default: 1400000, suffix: '₹' },
    { key: 'booked', label: 'इस साल पहले बुक किया LTCG', min: 0, max: 125000, step: 1000, default: 0, suffix: '₹', help: '₹1.25 लाख छूट सभी शेयरों व इक्विटी फंडों पर मिलाकर है।' },
  ],
  compute: (v) => {
    const gain = Math.max(0, v.value - v.cost);
    const gainRatio = v.value > 0 ? gain / v.value : 0;
    const remaining = Math.max(0, 125000 - v.booked);
    const bookable = Math.min(remaining, gain);
    const sellValue = gainRatio > 0 ? Math.min(v.value, bookable / gainRatio) : 0;
    const taxSaved = bookable * 0.125 * 1.04;
    const taxIfSellAll = Math.max(0, gain - remaining) * 0.125 * 1.04;
    return {
      stats: [
        { label: 'बेचने की रकम (छूट भरने के लिए)', value: inr(sellValue), tone: '#15803d' },
        { label: 'टैक्स-फ्री बुक होगा गेन', value: inr(bookable) },
        { label: 'बची हुई छूट', value: inr(remaining) },
        { label: 'भविष्य का टैक्स बचेगा (सेस सहित)', value: inr(taxSaved) },
        { label: 'कुल अनरियलाइज्ड गेन', value: inr(gain) },
        { label: 'पूरा बेचने पर आज टैक्स', value: inr(taxIfSellAll) },
      ],
      note: 'सिर्फ 12 महीने से पुरानी यूनिट बेचें, वरना गेन शॉर्ट-टर्म होकर 20% पर टैक्सेबल होगा। एग्जिट लोड और ब्रोकरेज बचत से ज्यादा हो तो हार्वेस्टिंग का फायदा घट जाता है। बेचकर दोबारा खरीदने पर नई होल्डिंग अवधि शुरू होती है।',
    };
  },
  explainer: { heading: 'हर साल छूट क्यों इस्तेमाल करें?', paragraphs: [
    '₹1.25 लाख की LTCG छूट आगे नहीं बढ़ती — जिस साल यूनिट नहीं बेचीं, उस साल की छूट खत्म। उतनी यूनिट बेचकर दोबारा खरीदने से लागत ऊंची दर्ज होती है और भविष्य का टैक्सेबल गेन घट जाता है।',
    'भारत में वॉश-सेल नियम नहीं है, इसलिए दोबारा खरीद कानूनी है। दिसंबर-जनवरी में हिसाब लगाकर 31 मार्च से पहले बिक्री पूरी करना सुरक्षित रहता है।',
  ] },
  compare: [
    { label: 'STCG/LTCG Equity Tax Calculator', href: '/calculators/stcg-ltcg-equity-tax-calculator/' },
    { label: 'Capital Gains Tax Calculator', href: '/calculators/capital-gains-tax-calculator/' },
    { label: 'Mutual Fund Returns Calculator', href: '/calculators/mutual-fund-returns-calculator/' },
  ],
};

const jointHomeLoan: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'interest', label: 'साल भर का कुल ब्याज', min: 0, max: 5000000, step: 5000, default: 460000, suffix: '₹' },
    { key: 'principal', label: 'साल भर का मूलधन भुगतान', min: 0, max: 3000000, step: 5000, default: 180000, suffix: '₹' },
    { key: 'shareA', label: 'पहले सह-मालिक का हिस्सा', min: 0, max: 100, step: 5, default: 50, suffix: '%' },
    { key: 'slabA', label: 'पहले का टैक्स स्लैब', min: 0, max: 42, step: 1, default: 30, suffix: '%' },
    { key: 'slabB', label: 'दूसरे का टैक्स स्लैब', min: 0, max: 42, step: 1, default: 20, suffix: '%' },
    { key: 'otherA', label: 'पहले का अन्य 80C निवेश', min: 0, max: 150000, step: 5000, default: 60000, suffix: '₹' },
    { key: 'otherB', label: 'दूसरे का अन्य 80C निवेश', min: 0, max: 150000, step: 5000, default: 60000, suffix: '₹' },
  ],
  compute: (v) => {
    const claim = (share: number, other: number) => ({
      interest: Math.min((v.interest * share) / 100, 200000),
      principal: Math.min((v.principal * share) / 100, Math.max(0, 150000 - other)),
    });
    const a = claim(v.shareA, v.otherA);
    const b = claim(100 - v.shareA, v.otherB);
    const saveA = (a.interest + a.principal) * (v.slabA / 100) * 1.04;
    const saveB = (b.interest + b.principal) * (v.slabB / 100) * 1.04;
    const solo = claim(100, v.otherA);
    const soloSave = (solo.interest + solo.principal) * (v.slabA / 100) * 1.04;
    return {
      stats: [
        { label: 'दोनों की कुल टैक्स बचत', value: inr(saveA + saveB), tone: '#b45309' },
        { label: 'पहले सह-मालिक की बचत', value: inr(saveA) },
        { label: 'दूसरे सह-मालिक की बचत', value: inr(saveB) },
        { label: 'कुल ब्याज छूट (दोनों)', value: inr(a.interest + b.interest) },
        { label: 'कुल मूलधन छूट (दोनों)', value: inr(a.principal + b.principal) },
        { label: 'अकेले नाम से अतिरिक्त फायदा', value: inr(saveA + saveB - soloSave) },
      ],
      note: 'केवल पुरानी व्यवस्था और स्वयं-निवास घर के लिए। दोनों का सह-मालिक व सह-उधारकर्ता होना और EMI में अपने पैसे से योगदान जरूरी है। नई व्यवस्था में यह छूट नहीं मिलती।',
    };
  },
  explainer: { heading: 'छूट दोगुनी कैसे होती है?', paragraphs: [
    'ब्याज पर ₹2 लाख और 80C में ₹1.5 लाख की सीमा हर व्यक्ति की अलग है, इसलिए दो सह-मालिक मिलकर ₹7 लाख तक कटौती का दावा कर सकते हैं। हिस्सा, लोन और EMI भुगतान का अनुपात एक जैसा रखें।',
    '80C सीमा EPF-PPF के साथ साझा है, इसलिए मूलधन का पूरा हिस्सा हमेशा नहीं समाता — ऊपर अन्य निवेश घटाकर ही हिसाब लगाया गया है।',
  ] },
  compare: [
    { label: 'Home Loan Calculator', href: '/calculators/home-loan-calculator/' },
    { label: 'Section 80C Calculator', href: '/calculators/section-80c-calculator/' },
    { label: 'Home loan rates — December 2026', href: '/rates/home-loan-interest-rates-december-2026/' },
  ],
};

const epfVpf: ToolConfig = {
  accent: '#a16207',
  fields: [
    { key: 'basicDa', label: 'मासिक Basic + DA', min: 5000, max: 500000, step: 1000, default: 80000, suffix: '₹' },
    { key: 'vpf', label: 'मासिक VPF (extra)', min: 0, max: 200000, step: 1000, default: 10000, suffix: '₹' },
    { key: 'balance', label: 'मौजूदा PF बैलेंस', min: 0, max: 50000000, step: 10000, default: 600000, suffix: '₹' },
    { key: 'years', label: 'कितने साल योगदान जारी रहेगा', min: 1, max: 40, step: 1, default: 15, suffix: 'वर्ष' },
    { key: 'rate', label: 'EPF ब्याज दर (अनुमान)', min: 5, max: 12, step: 0.05, default: 8.25, suffix: '%', help: 'FY 2025-26 के लिए 8.25% घोषित; आगे की दर बदल सकती है।' },
    { key: 'slab', label: 'आपका टैक्स स्लैब', min: 0, max: 42, step: 1, default: 30, suffix: '%' },
  ],
  compute: (v) => {
    const mandatory = v.basicDa * 0.12 * 12;
    const vpfAnnual = v.vpf * 12;
    const ownTotal = mandatory + vpfAnnual;
    const excess = Math.max(0, ownTotal - 250000);
    const taxableInterest = excess * (v.rate / 100);
    const headroomMonthly = Math.max(0, (250000 - mandatory) / 12);
    const r = v.rate / 100;
    const annualTotal = mandatory * 2 + vpfAnnual;
    const corpus = v.balance * Math.pow(1 + r, v.years) + annualTotal * ((Math.pow(1 + r, v.years) - 1) / r);
    const vpfCorpus = vpfAnnual * ((Math.pow(1 + r, v.years) - 1) / r);
    return {
      stats: [
        { label: 'अनुमानित कुल PF कॉर्पस', value: inr(corpus), tone: '#a16207' },
        { label: 'सिर्फ VPF से बना हिस्सा', value: inr(vpfCorpus) },
        { label: 'टैक्स-फ्री सीमा तक मासिक हेडरूम', value: inr(headroomMonthly) },
        { label: 'आपका सालाना योगदान (EPF+VPF)', value: inr(ownTotal) },
        { label: '₹2.5 लाख से ऊपर का हिस्सा', value: inr(excess) },
        { label: 'उस पर टैक्स (अनुमानित, सेस सहित)', value: inr(taxableInterest * (v.slab / 100) * 1.04) },
      ],
      note: 'सीमा पार होने पर सिर्फ अतिरिक्त हिस्से का ब्याज टैक्सेबल होता है, मूलधन नहीं। नियोक्ता VPF पर मैचिंग योगदान नहीं देता। आपातकालीन फंड अलग रखें — PF निकासी नियमों से बंधी है।',
    };
  },
  explainer: { heading: 'VPF किसके लिए सही है?', paragraphs: [
    'EPF दर आमतौर पर बैंक FD से ऊंची होती है, इसलिए कर्ज-मुक्त नौकरीपेशा के लिए VPF मजबूत डेट विकल्प है। ₹2.5 लाख सीमा के अंदर ब्याज पूरी तरह टैक्स-फ्री रहता है।',
    'दर हर साल घोषित होती है और आगे बदल सकती है, इसलिए लंबे अनुमान को गारंटी न समझें। VPF प्रतिशत बदलने की समय-सीमा HR से पूछ लें।',
  ] },
  compare: [
    { label: 'EPF Calculator', href: '/calculators/epf-calculator/' },
    { label: 'EPF interest rate 8.25%', href: '/rates/epf-interest-rate-8-25-percent-2026/' },
    { label: 'EPF-EPS pension guide', href: '/learn/epf-eps-pension-complete-guide-hindi-2026/' },
  ],
};

const fdLadder: ToolConfig = {
  accent: '#047857',
  fields: [
    { key: 'total', label: 'कुल रकम', min: 10000, max: 50000000, step: 10000, default: 500000, suffix: '₹' },
    { key: 'rungs', label: 'हिस्सों की संख्या (साल)', min: 2, max: 7, step: 1, default: 5, suffix: 'हिस्से' },
    { key: 'rate', label: 'औसत FD दर', min: 3, max: 12, step: 0.05, default: 6.5, suffix: '%', help: 'अपने बैंक की मौजूदा कार्ड दर डालें; दरें बदलती रहती हैं।' },
    { key: 'slab', label: 'आपका टैक्स स्लैब', min: 0, max: 42, step: 1, default: 20, suffix: '%' },
  ],
  compute: (v) => {
    const rungs = Math.round(v.rungs);
    const each = v.total / rungs;
    const maturities = Array.from({ length: rungs }, (_, i) => each * Math.pow(1 + v.rate / 400, 4 * (i + 1)));
    const totalMaturity = maturities.reduce((s, x) => s + x, 0);
    const interest = totalMaturity - v.total;
    const singleInterest = v.total * Math.pow(1 + v.rate / 400, 4 * rungs) - v.total;
    return {
      stats: [
        { label: 'हर हिस्से की रकम', value: inr(each), tone: '#047857' },
        { label: 'पहले साल maturity', value: inr(maturities[0]) },
        { label: `आखिरी (${rungs}वें) साल maturity`, value: inr(maturities[rungs - 1]) },
        { label: 'कुल ब्याज (सभी हिस्से)', value: inr(interest) },
        { label: 'टैक्स के बाद ब्याज (अनुमानित)', value: inr(interest * (1 - (v.slab / 100) * 1.04)) },
        { label: 'एक बड़ी FD से ब्याज अंतर', value: inr(singleInterest - interest) },
      ],
      note: 'एक बड़ी FD का ब्याज ज्यादा दिखेगा, लेकिन बीच में पैसा नहीं मिलेगा और तोड़ने पर पेनल्टी लगेगी। Mature हिस्से को सबसे लंबी अवधि में दोबारा लगाते रहने से ladder का असली फायदा मिलता है। FD ब्याज हर साल स्लैब पर टैक्सेबल है।',
    };
  },
  explainer: { heading: 'Ladder क्यों बनाएं?', paragraphs: [
    'हर साल एक हिस्सा mature होने से जरूरत पर पेनल्टी के बिना पैसा मिलता है और दरें बढ़ने पर दोबारा निवेश ऊंची दर पर होता है। दिसंबर 2026 में रेपो दर 6.00% हुई है, इसलिए यह लचीलापन खास काम का है।',
    'बड़ी रकम अलग-अलग बैंकों में रखने से DICGC की प्रति बैंक ₹5 लाख बीमा सीमा का बेहतर उपयोग होता है।',
  ] },
  compare: [
    { label: 'FD Calculator', href: '/calculators/fd-calculator/' },
    { label: 'SBI FD rates — December 2026', href: '/rates/sbi-fd-rates-december-2026-hindi/' },
    { label: 'Bank FD rates — December 2026', href: '/rates/bank-fd-interest-rates-december-2026/' },
  ],
};

const rentalYield: ToolConfig = {
  accent: '#1d4ed8',
  fields: [
    { key: 'price', label: 'प्रॉपर्टी की कुल लागत', min: 500000, max: 200000000, step: 100000, default: 8000000, suffix: '₹', help: 'स्टाम्प ड्यूटी व रजिस्ट्रेशन समेत।' },
    { key: 'rent', label: 'मासिक किराया', min: 1000, max: 1000000, step: 500, default: 25000, suffix: '₹' },
    { key: 'vacancy', label: 'साल में खाली महीने', min: 0, max: 6, step: 0.5, default: 1, suffix: 'माह' },
    { key: 'costs', label: 'सालाना खर्च (maintenance, टैक्स आदि)', min: 0, max: 2000000, step: 5000, default: 60000, suffix: '₹' },
    { key: 'appreciation', label: 'अपेक्षित कीमत-वृद्धि', min: 0, max: 20, step: 0.5, default: 6, suffix: '%' },
  ],
  compute: (v) => {
    const grossYield = (v.rent * 12 * 100) / v.price;
    const netIncome = v.rent * (12 - v.vacancy) - v.costs;
    const netYield = (netIncome * 100) / v.price;
    const payback = netIncome > 0 ? v.price / netIncome : 0;
    const rentFor4 = (v.price * 0.04 + v.costs) / Math.max(1, 12 - v.vacancy);
    return {
      stats: [
        { label: 'Net rental yield', value: `${netYield.toFixed(2)}%`, tone: '#1d4ed8' },
        { label: 'Gross rental yield', value: `${grossYield.toFixed(2)}%` },
        { label: 'सालाना शुद्ध किराया आय', value: inr(netIncome) },
        { label: 'Payback अवधि (सिर्फ किराए से)', value: payback ? `${payback.toFixed(1)} वर्ष` : '—' },
        { label: 'कुल रिटर्न (yield + कीमत-वृद्धि)', value: `${(netYield + v.appreciation).toFixed(2)}%` },
        { label: '4% net yield के लिए जरूरी किराया', value: inr(rentFor4) },
      ],
      note: 'टैक्स शामिल नहीं है — किराए पर 30% standard deduction के बाद स्लैब टैक्स लगता है। होम लोन ब्याज yield को और नीचे ले जाता है। बड़े शहरों में net yield आमतौर पर 2.5–3% रहती है।',
    };
  },
  explainer: { heading: 'Gross नहीं, net yield देखें', paragraphs: [
    'विज्ञापन में दिखने वाली gross yield खर्च और खाली महीने नहीं गिनती। Maintenance, प्रॉपर्टी टैक्स और एक खाली महीना मिलकर yield को एक प्रतिशत से ज्यादा घटा सकते हैं।',
    'कुल रिटर्न = net yield + कीमत-वृद्धि। दोनों कम हों तो वही पैसा वित्तीय निवेश में लगाना गणित में आगे निकल सकता है।',
  ] },
  compare: [
    { label: 'Property Investment Calculator', href: '/calculators/property-investment-calculator/' },
    { label: 'Rent vs Buy Calculator', href: '/calculators/rent-vs-buy-calculator/' },
    { label: 'Stamp Duty Calculator', href: '/calculators/stamp-duty-calculator/' },
  ],
};

const homeLoanReset: ToolConfig = {
  accent: '#be185d',
  fields: [
    { key: 'outstanding', label: 'बकाया मूलधन', min: 100000, max: 100000000, step: 50000, default: 3200000, suffix: '₹' },
    { key: 'oldRate', label: 'पुरानी दर', min: 5, max: 20, step: 0.05, default: 8, suffix: '%' },
    { key: 'newRate', label: 'Reset के बाद नई दर', min: 5, max: 20, step: 0.05, default: 8.75, suffix: '%' },
    { key: 'months', label: 'बचे हुए महीने (मूल योजना)', min: 6, max: 360, step: 1, default: 168, suffix: 'माह' },
  ],
  compute: (v) => {
    const emi = (p: number, annual: number, n: number) => {
      const r = annual / 1200;
      return (p * r) / (1 - Math.pow(1 + r, -n));
    };
    const oldEmi = emi(v.outstanding, v.oldRate, v.months);
    const newEmi = emi(v.outstanding, v.newRate, v.months);
    const rNew = v.newRate / 1200;
    const canKeep = oldEmi > v.outstanding * rNew;
    const newTenure = canKeep ? -Math.log(1 - (v.outstanding * rNew) / oldEmi) / Math.log(1 + rNew) : 0;
    const extraInterestTenure = canKeep ? oldEmi * newTenure - newEmi * v.months : 0;
    const pvOldEmi = oldEmi * ((1 - Math.pow(1 + rNew, -v.months)) / rNew);
    const prepay = Math.max(0, v.outstanding - pvOldEmi);
    return {
      stats: [
        { label: 'नई EMI (tenure वही)', value: inr(newEmi), tone: '#be185d' },
        { label: 'EMI में मासिक वृद्धि', value: inr(newEmi - oldEmi) },
        { label: 'EMI वही रखने पर extra tenure', value: canKeep ? `${Math.max(0, newTenure - v.months).toFixed(0)} माह` : 'संभव नहीं' },
        { label: 'Tenure बढ़ाने की extra ब्याज लागत', value: canKeep ? inr(extraInterestTenure) : '—' },
        { label: 'EMI व tenure स्थिर रखने को prepay', value: inr(prepay) },
        { label: 'मौजूदा EMI', value: inr(oldEmi) },
      ],
      note: 'RBI नियमों में चुनाव आपका है — EMI बढ़ाएं, tenure बढ़ाएं या दोनों का मेल। बैंक को चुनाव लिखित में भेजकर पुष्टि लें। दर आगे स्थिर मानी गई है; अगले reset पर हिसाब फिर बदलेगा।',
    };
  },
  explainer: { heading: 'Tenure बढ़ाना महंगा क्यों है?', paragraphs: [
    'EMI वही रखने से ब्याज ज्यादा महीनों तक लगता है, इसलिए कुल लागत EMI बढ़ाने के मुकाबले कई गुना हो जाती है। बजट में जगह हो तो EMI बढ़ाना सबसे सस्ता रास्ता है।',
    'एकमुश्त रकम हो तो prepayment मूलधन घटाकर हर आगे के महीने का ब्याज कम करता है। नई समाप्ति तिथि सेवानिवृत्ति के बाद न जाए, यह भी जांच लें।',
  ] },
  compare: [
    { label: 'Home Loan Calculator', href: '/calculators/home-loan-calculator/' },
    { label: 'Loan Prepayment Calculator', href: '/calculators/loan-prepayment-calculator/' },
    { label: 'Repo rate December 2026 — EMI असर', href: '/rates/rbi-repo-rate-december-2026-emi-asar-hindi/' },
  ],
};

const sgbVsEtf: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'amount', label: 'निवेश राशि', min: 10000, max: 50000000, step: 10000, default: 500000, suffix: '₹' },
    { key: 'years', label: 'अवधि', min: 1, max: 15, step: 1, default: 8, suffix: 'वर्ष' },
    { key: 'growth', label: 'सोने की सालाना वृद्धि (अनुमान)', min: 0, max: 25, step: 0.5, default: 10, suffix: '%' },
    { key: 'expense', label: 'Gold ETF expense ratio', min: 0, max: 2, step: 0.05, default: 0.5, suffix: '%' },
    { key: 'slab', label: 'आपका टैक्स स्लैब', min: 0, max: 42, step: 1, default: 30, suffix: '%' },
    { key: 'sgbType', label: 'SGB खरीद का तरीका', min: 0, max: 1, step: 1, default: 0, type: 'select', options: [
      { label: 'मूल निर्गम से खरीदा था', value: 0 },
      { label: 'शेयर बाजार से खरीदा', value: 1 },
    ] },
  ],
  compute: (v) => {
    const goldValue = v.amount * Math.pow(1 + v.growth / 100, v.years);
    const gain = goldValue - v.amount;
    const interestNet = v.amount * 0.025 * v.years * (1 - (v.slab / 100) * 1.04);
    const sgbTaxFree = v.sgbType === 0 && v.years >= 8;
    const sgbTax = sgbTaxFree ? 0 : Math.max(0, gain) * 0.125 * 1.04;
    const sgbNet = goldValue - sgbTax + interestNet;
    const etfValue = v.amount * Math.pow(1 + (v.growth - v.expense) / 100, v.years);
    const etfTax = Math.max(0, etfValue - v.amount) * 0.125 * 1.04;
    const etfNet = etfValue - etfTax;
    return {
      stats: [
        { label: 'SGB शुद्ध मूल्य (टैक्स बाद)', value: inr(sgbNet), tone: '#b45309' },
        { label: 'Gold ETF शुद्ध मूल्य (टैक्स बाद)', value: inr(etfNet) },
        { label: 'अंतर', value: inr(Math.abs(sgbNet - etfNet)) },
        { label: 'SGB ब्याज (टैक्स बाद, कुल)', value: inr(interestNet) },
        { label: 'SGB गेन पर टैक्स', value: sgbTaxFree ? 'शून्य (maturity छूट)' : inr(sgbTax) },
        { label: 'ETF गेन पर टैक्स', value: inr(etfTax) },
      ],
      note: 'फरवरी 2024 के बाद कोई नई SGB किश्त नहीं आई है; बाजार से खरीदे SGB का गेन maturity पर भी टैक्सेबल है। SGB ब्याज निर्गम कीमत पर मिलता है — यहां निर्गम कीमत निवेश राशि मानी गई है। सोने की वृद्धि अनुमान है, गारंटी नहीं।',
    };
  },
  explainer: { heading: 'अप्रैल 2026 से टैक्स बदला', paragraphs: [
    'SGB maturity छूट अब सिर्फ मूल निर्गम से खरीदकर आठ साल रखने वालों को है। बाजार से खरीदा बॉन्ड टैक्स के मामले में Gold ETF जैसा ही है, ऊपर से तरलता पतली है।',
    'Gold ETF हर ट्रेडिंग दिन बिकता है लेकिन expense ratio हर साल कटता है। तरलता चाहिए तो ETF, और पुराना मूल-निर्गम SGB हो तो maturity तक रखना आमतौर पर फायदेमंद है।',
  ] },
  compare: [
    { label: 'Gold ETF vs Physical Calculator', href: '/calculators/gold-etf-vs-physical-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gold rate 27 December 2026', href: '/rates/gold-rate-27-december-2026-hindi/' },
  ],
};

const ulipVsTermMf: ToolConfig = {
  accent: '#4338ca',
  fields: [
    { key: 'budget', label: 'सालाना बजट (बीमा + निवेश)', min: 10000, max: 2000000, step: 5000, default: 100000, suffix: '₹' },
    { key: 'years', label: 'अवधि', min: 5, max: 40, step: 1, default: 15, suffix: 'वर्ष' },
    { key: 'ret', label: 'बाजार रिटर्न (खर्च-पूर्व अनुमान)', min: 0, max: 20, step: 0.5, default: 12, suffix: '%' },
    { key: 'ulipDrag', label: 'ULIP कुल खर्च-भार', min: 0, max: 5, step: 0.05, default: 1.85, suffix: '%', help: 'Benefit illustration से असली खर्च निकालकर डालें।' },
    { key: 'mfExpense', label: 'Mutual fund expense ratio', min: 0, max: 2.5, step: 0.05, default: 0.2, suffix: '%' },
    { key: 'termPremium', label: 'Term plan सालाना premium', min: 0, max: 200000, step: 1000, default: 12000, suffix: '₹' },
  ],
  compute: (v) => {
    const fvAnnuity = (pmt: number, r: number, n: number) => (r === 0 ? pmt * n : pmt * ((Math.pow(1 + r, n) - 1) / r));
    const ulipValue = fvAnnuity(v.budget, (v.ret - v.ulipDrag) / 100, v.years);
    const ulipGain = ulipValue - v.budget * v.years;
    const ulipTax = v.budget > 250000 ? Math.max(0, ulipGain - 125000) * 0.125 * 1.04 : 0;
    const mfInvest = Math.max(0, v.budget - v.termPremium);
    const mfValue = fvAnnuity(mfInvest, (v.ret - v.mfExpense) / 100, v.years);
    const mfGain = mfValue - mfInvest * v.years;
    const mfTax = Math.max(0, mfGain - 125000) * 0.125 * 1.04;
    return {
      stats: [
        { label: 'ULIP शुद्ध मूल्य (टैक्स बाद)', value: inr(ulipValue - ulipTax), tone: '#4338ca' },
        { label: 'Term + MF शुद्ध मूल्य (टैक्स बाद)', value: inr(mfValue - mfTax) },
        { label: 'कुल जमा (दोनों में)', value: inr(v.budget * v.years) },
        { label: 'ULIP पर टैक्स', value: ulipTax === 0 ? 'शून्य (₹2.5 लाख सीमा के अंदर)' : inr(ulipTax) },
        { label: 'MF पर LTCG टैक्स (एक साथ बेचने पर)', value: inr(mfTax) },
        { label: 'ULIP कवर (लगभग 10 गुना premium)', value: inr(v.budget * 10) },
      ],
      note: 'कवर का अंतर सबसे बड़ा है — term plan में उसी बजट के हिस्से से कहीं ज्यादा कवर मिलता है। MF टैक्स हर साल ₹1.25 लाख गेन हार्वेस्ट करके घटाया जा सकता है। ULIP में 5 साल lock-in है।',
    };
  },
  explainer: { heading: 'सिर्फ अंतिम रकम न देखें', paragraphs: [
    'कम-खर्च ULIP टैक्स-फ्री maturity की वजह से पैसों में आगे निकल सकता है, लेकिन कवर premium का लगभग 10 गुना ही रहता है। परिवार की आय-सुरक्षा के लिए term कवर का कोई विकल्प नहीं है।',
    'पुराने या ऑफलाइन ULIP का खर्च इस उदाहरण से काफी ज्यादा हो सकता है — अपने benefit illustration के आंकड़े डालकर ही तुलना करें।',
  ] },
  compare: [
    { label: 'Term Insurance Calculator', href: '/calculators/term-insurance-calculator/' },
    { label: 'Endowment Policy IRR Calculator', href: '/calculators/endowment-policy-irr-calculator/' },
    { label: 'SIP Calculator', href: '/calculators/sip-calculator/' },
  ],
};

const arrears89: ToolConfig = {
  accent: '#0f766e',
  fields: [
    { key: 'arrears', label: 'मिले हुए कुल arrears', min: 0, max: 10000000, step: 5000, default: 100000, suffix: '₹' },
    { key: 'taxCurrWith', label: 'इस साल टैक्स (arrears समेत)', min: 0, max: 10000000, step: 100, default: 113100, suffix: '₹' },
    { key: 'taxCurrWithout', label: 'इस साल टैक्स (arrears बिना)', min: 0, max: 10000000, step: 100, default: 97500, suffix: '₹' },
    { key: 'taxPriorWith', label: 'पिछले वर्षों का टैक्स (arrears जुड़ने पर)', min: 0, max: 10000000, step: 100, default: 50400, suffix: '₹', help: 'सभी संबंधित वर्षों का कुल, सेस समेत।' },
    { key: 'taxPriorWithout', label: 'पिछले वर्षों का टैक्स (arrears बिना)', min: 0, max: 10000000, step: 100, default: 40000, suffix: '₹' },
  ],
  compute: (v) => {
    const extraCurrent = Math.max(0, v.taxCurrWith - v.taxCurrWithout);
    const extraPrior = Math.max(0, v.taxPriorWith - v.taxPriorWithout);
    const relief = Math.max(0, extraCurrent - extraPrior);
    const effectiveTax = extraCurrent - relief;
    return {
      stats: [
        { label: 'धारा 89(1) राहत', value: inr(relief), tone: '#0f766e' },
        { label: 'इस साल arrears पर अतिरिक्त टैक्स', value: inr(extraCurrent) },
        { label: 'समय पर मिलता तो टैक्स', value: inr(extraPrior) },
        { label: 'राहत के बाद प्रभावी टैक्स', value: inr(effectiveTax) },
        { label: 'Arrears पर प्रभावी टैक्स दर', value: v.arrears > 0 ? `${((effectiveTax / v.arrears) * 100).toFixed(1)}%` : '—' },
      ],
      note: 'ITR से पहले ई-फाइलिंग पोर्टल पर Form 10E (Annexure I) भरना अनिवार्य है, वरना राहत अस्वीकार हो सकती है। पिछले वर्षों के आंकड़े उस समय के स्लैब और चुनी व्यवस्था के अनुसार रखें; अंतिम गणना Form 10E utility से मिलाएं।',
    };
  },
  explainer: { heading: 'राहत का सिद्धांत', paragraphs: [
    'Arrears मिलने वाले साल की आय माने जाते हैं, इसलिए कई वर्षों की रकम एक साथ ऊंचे स्लैब में धकेल सकती है। धारा 89(1) वही अतिरिक्त टैक्स वापस करती है जो समय पर भुगतान मिलने पर न लगता।',
    'राहत एकतरफा है — पिछले वर्षों में टैक्स ज्यादा बनता हो तो राहत शून्य होगी, अतिरिक्त टैक्स नहीं देना पड़ेगा। नियोक्ता से वर्षवार विभाजन लिखित में ले लें।',
  ] },
  compare: [
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: 'Income Tax Calculator', href: '/calculators/income-tax-calculator/' },
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
  ],
};

const nps80ccd1b: ToolConfig = {
  accent: '#1d4ed8',
  fields: [
    { key: 'contrib', label: 'NPS Tier 1 में अपना योगदान', min: 0, max: 500000, step: 5000, default: 50000, suffix: '₹' },
    { key: 'other80c', label: 'अन्य 80C निवेश (EPF, PPF आदि)', min: 0, max: 150000, step: 5000, default: 150000, suffix: '₹' },
    { key: 'slab', label: 'आपका टैक्स स्लैब', min: 0, max: 42, step: 1, default: 30, suffix: '%' },
    { key: 'regime', label: 'टैक्स व्यवस्था', min: 0, max: 1, step: 1, default: 0, type: 'select', options: [
      { label: 'पुरानी व्यवस्था', value: 0 },
      { label: 'नई व्यवस्था', value: 1 },
    ] },
    { key: 'employer', label: 'नियोक्ता का NPS योगदान (सालाना)', min: 0, max: 2000000, step: 5000, default: 0, suffix: '₹' },
    { key: 'basicDa', label: 'सालाना Basic + DA', min: 0, max: 10000000, step: 50000, default: 960000, suffix: '₹' },
  ],
  compute: (v) => {
    const space80c = Math.max(0, 150000 - v.other80c);
    const totalDeduction = v.regime === 0 ? Math.min(v.contrib, space80c + 50000) : 0;
    const in80c = Math.min(totalDeduction, space80c);
    const extra1b = totalDeduction - in80c;
    const taxSaved = totalDeduction * (v.slab / 100) * 1.04;
    const employerCap = v.basicDa * (v.regime === 1 ? 0.14 : 0.10);
    const employerDeduction = Math.min(v.employer, employerCap);
    return {
      stats: [
        { label: 'कुल टैक्स बचत (अपने योगदान पर)', value: inr(taxSaved), tone: '#1d4ed8' },
        { label: 'कुल कटौती योग्य NPS', value: inr(totalDeduction) },
        { label: '80C सीमा के अंदर हिस्सा', value: inr(in80c) },
        { label: '80CCD(1B) अतिरिक्त हिस्सा', value: inr(extra1b) },
        { label: 'नियोक्ता योगदान की कटौती', value: inr(employerDeduction) },
        { label: 'नियोक्ता कटौती की सीमा', value: inr(employerCap) },
      ],
      note: '80CCD(1B) सिर्फ पुरानी व्यवस्था में है; नई व्यवस्था में अपने योगदान पर कटौती नहीं, सिर्फ नियोक्ता योगदान Basic+DA के 14% तक कटौती योग्य है। NPS लंबी अवधि का निवेश है — सिर्फ टैक्स के लिए न डालें।',
    };
  },
  explainer: { heading: 'Extra ₹50,000 क्यों खास है?', paragraphs: [
    'यह कटौती 80C की ₹1.5 लाख सीमा के ऊपर मिलती है, इसलिए EPF से सीमा भर जाने पर भी NPS में ₹50,000 डालकर ऊंचे स्लैब में ₹15,600 तक बचाया जा सकता है।',
    'लेकिन व्यवस्था का चुनाव पहले करें — नई व्यवस्था में यह बचत शून्य है और पैसा NPS की शर्तों में बंद रहेगा। योगदान वित्त वर्ष के अंदर Tier 1 खाते में पहुंचना चाहिए।',
  ] },
  compare: [
    { label: 'NPS Calculator', href: '/calculators/nps-calculator/' },
    { label: 'NPS नए नियम — Learn guide', href: '/learn/nps-new-rules-2026-complete-guide-hindi/' },
    { label: 'NPS annuity rates — December 2026', href: '/rates/nps-annuity-rates-december-2026-hindi/' },
  ],
};

export const LtcgTaxHarvesting125LakhCalculator = () => <GenericTool config={ltcgHarvesting} />;
export const JointHomeLoanTaxBenefitCalculator = () => <GenericTool config={jointHomeLoan} />;
export const EpfVpfExtraContributionCalculator = () => <GenericTool config={epfVpf} />;
export const FdLadderCalculator = () => <GenericTool config={fdLadder} />;
export const RentalYieldPropertyCalculator = () => <GenericTool config={rentalYield} />;
export const HomeLoanRateResetEmiCalculator = () => <GenericTool config={homeLoanReset} />;
export const SovereignGoldBondVsGoldEtfCalculator = () => <GenericTool config={sgbVsEtf} />;
export const UlipVsTermPlusMutualFundCalculator = () => <GenericTool config={ulipVsTermMf} />;
export const SalaryArrearsTaxRelief89Calculator = () => <GenericTool config={arrears89} />;
export const Nps80ccd1bExtra50000TaxSavingCalculator = () => <GenericTool config={nps80ccd1b} />;

// 29 Dec 2026 batch
// MoneyCal trending tools batch 29 Dec 2026. Paste into src/calculators/trending/tools.tsx
// (imports of GenericTool, inr, num, ToolConfig already exist there).
// Rules checked 29 Dec 2026; estimates only. Cluster tools: gold/silver, DA/8th CPC, PM Kisan.

const goldLoanPerGram: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'weight', label: 'सोने का कुल वजन', min: 1, max: 1000, step: 1, default: 20, suffix: 'ग्राम' },
    { key: 'carat', label: 'शुद्धता (कैरेट)', min: 14, max: 24, step: 1, default: 22, suffix: 'K' },
    { key: 'rate', label: '24K भाव प्रति ग्राम', min: 5000, max: 30000, step: 10, default: 12610, suffix: '₹', help: 'डिफॉल्ट दिल्ली बोर्ड भाव 29 दिसंबर 2026 के आसपास का है।' },
    { key: 'ltv', label: 'बैंक का LTV', min: 50, max: 75, step: 1, default: 75, suffix: '%', help: 'RBI सीमा अधिकतम 75% है।' },
  ],
  compute: (v) => {
    const pure = v.weight * (v.carat / 24);
    const value = pure * v.rate;
    const loan = value * (v.ltv / 100);
    return {
      stats: [
        { label: 'अधिकतम गोल्ड लोन', value: inr(loan), tone: '#b45309' },
        { label: 'प्रति ग्राम लोन', value: inr(loan / v.weight) },
        { label: 'सोने का कुल मूल्य', value: inr(value) },
        { label: 'शुद्ध सोना', value: num(pure) + ' ग्राम' },
      ],
      note: 'बैंक पत्थरों का वजन घटाकर और अपनी मूल्यांकन नीति से भाव लगाते हैं, इसलिए असली रकम शाखा के मूल्यांकन पर तय होगी। ब्याज दर और प्रोसेसिंग फीस अलग से जांचें।',
    };
  },
  explainer: { heading: 'प्रति ग्राम लोन क्यों बदलता है?', paragraphs: [
    'भाव, कैरेट और LTV — तीनों बदलते ही प्रति ग्राम रकम बदल जाती है। 22 कैरेट गहनों पर लोन 24 कैरेट की तुलना में करीब 8% कम बैठता है।',
    'RBI ने LTV की सीमा 75% तय की है। ज्यादा लोन के लालच में ऊंची ब्याज दर वाला विकल्प कुल लागत बढ़ा सकता है।',
  ] },
  compare: [
    { label: 'Gold Loan LTV 2026 Calculator', href: '/calculators/gold-loan-ltv-2026-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
  ],
};
export const GoldLoanPerGramValueCalculator = () => <GenericTool config={goldLoanPerGram} />;

const daArrearsEstimator: ToolConfig = {
  accent: '#1d4ed8',
  fields: [
    { key: 'basic', label: 'Basic Pay', min: 18000, max: 250000, step: 100, default: 56100, suffix: '₹' },
    { key: 'currentDa', label: 'मौजूदा DA', min: 0, max: 100, step: 1, default: 58, suffix: '%' },
    { key: 'newDa', label: 'संभावित नया DA (अनुमान)', min: 0, max: 110, step: 1, default: 61, suffix: '%' },
    { key: 'months', label: 'एरियर के महीने', min: 1, max: 12, step: 1, default: 3, suffix: 'महीने' },
  ],
  compute: (v) => {
    const diff = Math.max(0, v.newDa - v.currentDa);
    const monthly = (v.basic * diff) / 100;
    return {
      stats: [
        { label: 'कुल एरियर (अनुमान)', value: inr(monthly * v.months), tone: '#1d4ed8' },
        { label: 'मासिक DA अंतर', value: inr(monthly) },
        { label: 'DA बढ़ोतरी', value: num(diff) + '%' },
        { label: 'नया मासिक DA', value: inr((v.basic * v.newDa) / 100) },
      ],
      note: 'नया DA प्रतिशत अभी घोषित नहीं है — जनवरी 2026 का DA CPI-IW नवंबर आंकड़े (31 दिसंबर 2026) पर निर्भर है। एरियर पर टैक्स और NPS कटौती अलग से लगेगी।',
    };
  },
  explainer: { heading: 'एरियर कैसे बनता है?', paragraphs: [
    'DA पिछली तारीख से लागू होता है और भुगतान बाद में होता है; बीच के महीनों का अंतर एरियर के रूप में एक साथ मिलता है।',
    'मासिक अंतर को महीनों से गुणा करने पर कुल एरियर निकलता है। पेंशनभोगियों पर यही हिसाब DR के रूप में लागू होता है।',
  ] },
  compare: [
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'DA Salary Increment Calculator', href: '/calculators/da-salary-increment-calculator/' },
  ],
};
export const DaArrearsEstimatorCalculator = () => <GenericTool config={daArrearsEstimator} />;

const eighthPayInhand: ToolConfig = {
  accent: '#7c3aed',
  fields: [
    { key: 'basic', label: 'मौजूदा Basic Pay (7th CPC)', min: 18000, max: 250000, step: 100, default: 56100, suffix: '₹' },
    { key: 'fitment', label: 'फिटमेंट फैक्टर (परिदृश्य)', min: 1.5, max: 3, step: 0.01, default: 1.83, help: '1.83 JPMorgan/Axis का विश्लेषक अनुमान है, आधिकारिक नहीं।' },
    { key: 'da', label: 'नए Basic पर DA (परिदृश्य)', min: 0, max: 60, step: 1, default: 0, suffix: '%' },
    { key: 'hra', label: 'HRA प्रतिशत', min: 0, max: 30, step: 1, default: 27, suffix: '%' },
  ],
  compute: (v) => {
    const newBasic = v.basic * v.fitment;
    const daAmt = (newBasic * v.da) / 100;
    const gross = newBasic + daAmt + (newBasic * v.hra) / 100;
    const nps = (newBasic + daAmt) * 0.10;
    return {
      stats: [
        { label: 'अनुमानित इन-हैंड (टैक्स से पहले)', value: inr(gross - nps), tone: '#7c3aed' },
        { label: 'नया Basic Pay', value: inr(newBasic) },
        { label: 'Gross सैलरी', value: inr(gross) },
        { label: 'NPS कटौती (10%)', value: inr(nps) },
      ],
      note: 'यह परिदृश्य-आधारित अनुमान है। 8th CPC की सिफारिशें और फिटमेंट फैक्टर अभी आधिकारिक रूप से घोषित नहीं हैं; आयकर इसमें घटाया नहीं गया है।',
    };
  },
  explainer: { heading: 'इन-हैंड कैसे निकलता है?', paragraphs: [
    'नया Basic बनने के बाद उस पर DA और HRA जुड़कर gross बनता है, फिर NPS अंशदान कटकर इन-हैंड का अनुमान मिलता है।',
    'फिटमेंट फैक्टर बदलकर अलग-अलग परिदृश्य देखें — 1.83 सिर्फ विश्लेषकों का अनुमान है, वादा नहीं।',
  ] },
  compare: [
    { label: '8th Pay Commission Salary Calculator', href: '/calculators/8th-pay-commission-calculator/' },
    { label: 'DA Arrears Estimator', href: '/calculators/da-arrears-estimator-calculator/' },
  ],
};
export const EighthPayCommissionInhandSalaryCalculator = () => <GenericTool config={eighthPayInhand} />;

const pmKisanTracker: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'total', label: 'कुल किस्त अवधि (जब से जुड़े)', min: 1, max: 25, step: 1, default: 15, suffix: 'किस्तें' },
    { key: 'received', label: 'मिली हुई किस्तें', min: 0, max: 25, step: 1, default: 12, suffix: 'किस्तें' },
  ],
  compute: (v) => {
    const rec = Math.min(v.received, v.total);
    const missed = Math.max(0, v.total - rec);
    return {
      stats: [
        { label: 'अब तक मिला कुल लाभ', value: inr(rec * 2000), tone: '#15803d' },
        { label: 'छूटी किस्तों की रकम', value: inr(missed * 2000) },
        { label: 'छूटी किस्तें', value: num(missed) },
        { label: 'सालाना योजना लाभ', value: inr(6000) },
      ],
      note: '24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी। 25वीं किस्त की तारीख घोषित नहीं है; अवधि दिसंबर 2026–मार्च 2027 है। छूटी किस्त का कारण status में देखें।',
    };
  },
  explainer: { heading: 'छूटी किस्त का कारण कैसे जानें?', paragraphs: [
    'pmkisan.gov.in पर beneficiary status में eKYC, land seeding और बैंक DBT मैपिंग की स्थिति दिखती है — जो pending हो, वही किस्त रोकता है।',
    'कारण ठीक होने पर कई मामलों में रुकी किस्तें बाद में जारी हुई हैं, पर यह सत्यापन पर निर्भर है।',
  ] },
  compare: [
    { label: 'Kisan Credit Card Interest Calculator', href: '/calculators/kisan-credit-card-interest-subvention-calculator/' },
    { label: 'PM Surya Ghar Subsidy Calculator', href: '/calculators/pm-surya-ghar-subsidy-calculator/' },
  ],
};
export const PmKisanBenefitYearTrackerCalculator = () => <GenericTool config={pmKisanTracker} />;

const silverWeightPrice: ToolConfig = {
  accent: '#0284c7',
  fields: [
    { key: 'weight', label: 'चांदी का वजन', min: 1, max: 5000, step: 1, default: 100, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'भाव प्रति किलो (IBJA)', min: 50000, max: 400000, step: 100, default: 146864, suffix: '₹', help: 'डिफॉल्ट IBJA 28 दिसंबर 2026 बंद भाव है।' },
  ],
  compute: (v) => {
    const base = (v.weight * v.rateKg) / 1000;
    const gst = base * 0.03;
    return {
      stats: [
        { label: 'कुल कीमत (GST समेत)', value: inr(base + gst), tone: '#0284c7' },
        { label: 'मूल कीमत', value: inr(base) },
        { label: 'GST (3%)', value: inr(gst) },
        { label: 'प्रति ग्राम (GST समेत)', value: inr(v.rateKg / 1000 * 1.03) },
      ],
      note: 'गहनों पर मेकिंग चार्ज अलग जुड़ेगा और शहर का बोर्ड भाव IBJA से अलग हो सकता है। बेचते समय GST वापस नहीं मिलता।',
    };
  },
  explainer: { heading: 'प्रति किलो से प्रति ग्राम कैसे?', paragraphs: [
    'चांदी का भाव प्रति किलो बोला जाता है; उसे 1,000 से भाग देने पर प्रति ग्राम भाव मिलता है — ₹1,46,864 प्रति किलो यानी ₹146.86 प्रति ग्राम।',
    'खुदरा खरीद में इस पर 3% GST जुड़ता है, इसलिए GST समेत प्रति ग्राम करीब ₹151.27 बैठता है।',
  ] },
  compare: [
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
  ],
};
export const SilverWeightPriceCalculator = () => <GenericTool config={silverWeightPrice} />;

const goldJewelleryBill: ToolConfig = {
  accent: '#db2777',
  fields: [
    { key: 'weight', label: 'शुद्ध सोने का वजन', min: 1, max: 200, step: 0.1, default: 10, suffix: 'ग्राम' },
    { key: 'rate', label: 'प्रति ग्राम कैरेट भाव', min: 5000, max: 20000, step: 10, default: 11559, suffix: '₹', help: 'डिफॉल्ट 22K का हिसाबी भाव (24K ₹12,610 × 22/24) है।' },
    { key: 'making', label: 'मेकिंग चार्ज', min: 0, max: 35, step: 1, default: 14, suffix: '%' },
    { key: 'wastage', label: 'वैस्टेज चार्ज', min: 0, max: 10, step: 0.5, default: 2, suffix: '%' },
  ],
  compute: (v) => {
    const gold = v.weight * v.rate;
    const making = (gold * v.making) / 100;
    const wastage = (gold * v.wastage) / 100;
    const gst = (gold + making + wastage) * 0.03;
    return {
      stats: [
        { label: 'कुल बिल (GST समेत)', value: inr(gold + making + wastage + gst), tone: '#db2777' },
        { label: 'सोने की कीमत', value: inr(gold) },
        { label: 'मेकिंग + वैस्टेज', value: inr(making + wastage) },
        { label: 'GST (3%)', value: inr(gst) },
      ],
      note: 'बिल में शुद्ध वजन, उस दिन का भाव, मेकिंग और GST अलग-अलग लिखवाएं। कुछ ज्वैलर मेकिंग फ्लैट प्रति ग्राम लगाते हैं — तरीका पहले पूछ लें।',
    };
  },
  explainer: { heading: 'बिल की जांच कैसे करें?', paragraphs: [
    'पहले सोने की कीमत (वजन × भाव), फिर मेकिंग-वैस्टेज, और अंत में कुल पर 3% GST — यही क्रम सही बिल का है।',
    'BIS हॉलमार्क वाले गहने ही लें ताकि शुद्धता पर विवाद न हो।',
  ] },
  compare: [
    { label: 'Gold Making Charges Calculator', href: '/calculators/gold-making-charges-calculator/' },
    { label: 'Gold Loan Per Gram Calculator', href: '/calculators/gold-loan-per-gram-value-calculator/' },
  ],
};
export const GoldJewelleryBillCalculator = () => <GenericTool config={goldJewelleryBill} />;

const goldVsSgb: ToolConfig = {
  accent: '#dc2626',
  fields: [
    { key: 'amount', label: 'निवेश रकम', min: 10000, max: 5000000, step: 10000, default: 200000, suffix: '₹' },
    { key: 'years', label: 'अवधि', min: 1, max: 8, step: 1, default: 8, suffix: 'साल' },
    { key: 'growth', label: 'सोने की सालाना बढ़त (अनुमान)', min: 0, max: 20, step: 0.5, default: 9, suffix: '%' },
  ],
  compute: (v) => {
    const f = Math.pow(1 + v.growth / 100, v.years);
    const sgb = v.amount * f + v.amount * 0.025 * v.years;
    const physical = (v.amount / 1.03) * f;
    return {
      stats: [
        { label: 'SGB कुल मूल्य (ब्याज समेत)', value: inr(sgb), tone: '#dc2626' },
        { label: 'फिजिकल गोल्ड मूल्य', value: inr(physical) },
        { label: 'SGB का अतिरिक्त फायदा', value: inr(sgb - physical) },
        { label: 'SGB ब्याज (2.5%/साल)', value: inr(v.amount * 0.025 * v.years) },
      ],
      note: 'बढ़त अनुमान है, गारंटी नहीं। SGB की नई किस्त 29 दिसंबर 2026 तक घोषित नहीं है; द्वितीयक बाजार का भाव अलग हो सकता है। SGB ब्याज टैक्सेबल है।',
    };
  },
  explainer: { heading: 'अंतर कहां से आता है?', paragraphs: [
    'SGB में खरीद पर GST नहीं लगता और हर साल निवेश मूल्य पर 2.5% अतिरिक्त ब्याज मिलता है — लंबी अवधि में यही अंतर बड़ा हो जाता है।',
    'फिजिकल सोने में GST और मेकिंग पहले दिन से लागत बढ़ाते हैं, जो बेचते समय वापस नहीं मिलते।',
  ] },
  compare: [
    { label: 'SGB vs Gold ETF Calculator', href: '/calculators/sovereign-gold-bond-vs-gold-etf-calculator/' },
    { label: 'Gold Coin Premium Calculator', href: '/calculators/gold-coin-premium-calculator/' },
  ],
};
export const GoldVsSgbReturnCalculator = () => <GenericTool config={goldVsSgb} />;

const daIncrement: ToolConfig = {
  accent: '#2563eb',
  fields: [
    { key: 'basic', label: 'Basic Pay', min: 18000, max: 250000, step: 100, default: 44900, suffix: '₹' },
    { key: 'currentDa', label: 'मौजूदा DA', min: 0, max: 100, step: 1, default: 58, suffix: '%' },
    { key: 'hike', label: 'संभावित बढ़ोतरी (प्रतिशत अंक)', min: 0, max: 15, step: 1, default: 3, suffix: '%' },
  ],
  compute: (v) => {
    const monthly = (v.basic * v.hike) / 100;
    return {
      stats: [
        { label: 'मासिक सैलरी वृद्धि', value: inr(monthly), tone: '#2563eb' },
        { label: 'सालाना वृद्धि', value: inr(monthly * 12) },
        { label: 'नया कुल DA (मासिक)', value: inr((v.basic * (v.currentDa + v.hike)) / 100) },
        { label: 'NPS में अतिरिक्त जाएगा', value: inr(monthly * 0.10) },
      ],
      note: 'बढ़ोतरी का प्रतिशत अभी घोषित नहीं है; यह परिदृश्य हिसाब है। DA पूरी तरह टैक्सेबल है और ट्रांसपोर्ट अलाउंस जैसी मदों पर भी असर पड़ सकता है।',
    };
  },
  explainer: { heading: 'वृद्धि Basic पर ही क्यों?', paragraphs: [
    'DA की गणना मूल वेतन पर होती है, इसलिए एक ही प्रतिशत बढ़ोतरी पर ऊंचे Basic वालों की रकम में वृद्धि ज्यादा होती है।',
    'DA बढ़ते ही NPS अंशदान भी बढ़ता है, क्योंकि वह Basic+DA पर कटता है।',
  ] },
  compare: [
    { label: 'DA Arrears Estimator', href: '/calculators/da-arrears-estimator-calculator/' },
    { label: 'Salary Hike Calculator', href: '/calculators/salary-hike-calculator/' },
  ],
};
export const DaSalaryIncrementCalculator = () => <GenericTool config={daIncrement} />;

const pensionDr: ToolConfig = {
  accent: '#65a30d',
  fields: [
    { key: 'pension', label: 'मूल पेंशन (Basic Pension)', min: 9000, max: 125000, step: 100, default: 28500, suffix: '₹' },
    { key: 'currentDr', label: 'मौजूदा DR', min: 0, max: 100, step: 1, default: 58, suffix: '%' },
    { key: 'hike', label: 'संभावित बढ़ोतरी (प्रतिशत अंक)', min: 0, max: 15, step: 1, default: 3, suffix: '%' },
    { key: 'months', label: 'एरियर के महीने', min: 0, max: 12, step: 1, default: 3, suffix: 'महीने' },
  ],
  compute: (v) => {
    const monthly = (v.pension * v.hike) / 100;
    return {
      stats: [
        { label: 'मासिक पेंशन वृद्धि', value: inr(monthly), tone: '#65a30d' },
        { label: 'सालाना वृद्धि', value: inr(monthly * 12) },
        { label: 'एरियर (अनुमान)', value: inr(monthly * v.months) },
        { label: 'नया कुल DR (मासिक)', value: inr((v.pension * (v.currentDr + v.hike)) / 100) },
      ],
      note: 'DR की दर DA के बराबर होती है और अभी 58% है। नया प्रतिशत CPI-IW नवंबर आंकड़े के बाद घोषित होगा; यह हिसाब अनुमान है।',
    };
  },
  explainer: { heading: 'DR किस पर गिना जाता है?', paragraphs: [
    'महंगाई राहत हमेशा मूल पेंशन पर गिनी जाती है, कुल पेंशन पर नहीं — इसलिए पर्ची की basic pension ही सही आधार है।',
    '80 वर्ष की आयु पर मूल पेंशन में जुड़ने वाली अतिरिक्त राशि पर भी DR उसी दर से मिलता है।',
  ] },
  compare: [
    { label: 'Pension Calculator', href: '/calculators/pension-calculator/' },
    { label: 'DA Arrears Estimator', href: '/calculators/da-arrears-estimator-calculator/' },
  ],
};
export const PensionDaDrIncreaseCalculator = () => <GenericTool config={pensionDr} />;

const goldCoinPremium: ToolConfig = {
  accent: '#ea580c',
  fields: [
    { key: 'weight', label: 'सिक्के का वजन', min: 1, max: 100, step: 1, default: 10, suffix: 'ग्राम' },
    { key: 'carat', label: 'शुद्धता (कैरेट)', min: 22, max: 24, step: 1, default: 24, suffix: 'K' },
    { key: 'rate', label: '24K भाव प्रति ग्राम', min: 5000, max: 30000, step: 10, default: 12610, suffix: '₹' },
    { key: 'premium', label: 'मांगा गया प्रीमियम', min: 0, max: 25, step: 0.5, default: 12, suffix: '%' },
  ],
  compute: (v) => {
    const melt = v.weight * (v.carat / 24) * v.rate;
    const prem = (melt * v.premium) / 100;
    const gst = (melt + prem) * 0.03;
    return {
      stats: [
        { label: 'कुल कीमत (GST समेत)', value: inr(melt + prem + gst), tone: '#ea580c' },
        { label: 'पिघला मूल्य (Melt Value)', value: inr(melt) },
        { label: 'प्रीमियम रकम', value: inr(prem) },
        { label: 'मूल्य से कुल अतिरिक्त', value: inr(prem + gst) },
      ],
      note: 'बायबैक आमतौर पर पिघले मूल्य पर होता है — प्रीमियम और GST वापस नहीं मिलते। निवेश के लिए कम प्रीमियम वाला विकल्प या SGB से तुलना करें।',
    };
  },
  explainer: { heading: 'प्रीमियम कब ठीक है?', paragraphs: [
    'उपहार या संग्रह के लिए ब्रांडेड सिक्के का प्रीमियम समझा जा सकता है, लेकिन शुद्ध निवेश में हर अतिरिक्त प्रतिशत सीधे रिटर्न घटाता है।',
    'टैम्पर-प्रूफ पैक और बायबैक नीति लिखित में लेना सिक्के की दोबारा बिक्री आसान करता है।',
  ] },
  compare: [
    { label: 'Gold vs SGB Return Calculator', href: '/calculators/gold-vs-sgb-return-calculator/' },
    { label: 'Gold Jewellery Bill Calculator', href: '/calculators/gold-jewellery-bill-calculator/' },
  ],
};
export const GoldCoinPremiumCalculator = () => <GenericTool config={goldCoinPremium} />;

// 30 Dec 2026 batch
// 30 Dec 2026 batch — calculators. Rules/figures checked 30 Dec 2026 morning;
// estimates only. Cluster tools: gold/silver, DA/8th CPC, PM Kisan.

const goldCityCompare: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'rateA', label: 'पहले शहर का 24K भाव (प्रति 10 ग्राम)', min: 50000, max: 300000, step: 10, default: 124540, suffix: '₹', help: 'डिफॉल्ट दिल्ली बोर्ड भाव 30 दिसंबर 2026 सुबह का है।' },
    { key: 'rateB', label: 'दूसरे शहर का 24K भाव (प्रति 10 ग्राम)', min: 50000, max: 300000, step: 10, default: 125110, suffix: '₹', help: 'डिफॉल्ट चेन्नई बोर्ड भाव है; मुंबई ₹1,24,750, कोलकाता ₹1,24,590 था।' },
    { key: 'grams', label: 'खरीद का वजन', min: 1, max: 1000, step: 1, default: 50, suffix: 'ग्राम' },
    { key: 'travel', label: 'यात्रा का कुल खर्च', min: 0, max: 100000, step: 100, default: 2000, suffix: '₹' },
  ],
  compute: (v) => {
    const diff10 = Math.abs(v.rateA - v.rateB);
    const saving = (diff10 * v.grams) / 10;
    const costA = (v.rateA * v.grams) / 10;
    const costB = (v.rateB * v.grams) / 10;
    return {
      stats: [
        { label: 'शुद्ध बचत (यात्रा खर्च घटाकर)', value: inr(saving - v.travel), tone: '#b45309' },
        { label: 'प्रति 10 ग्राम अंतर', value: inr(diff10) },
        { label: 'कुल बचत (यात्रा से पहले)', value: inr(saving) },
        { label: 'पहले शहर में कुल कीमत', value: inr(costA) },
        { label: 'दूसरे शहर में कुल कीमत', value: inr(costB) },
        { label: 'सस्ता शहर', value: v.rateA <= v.rateB ? 'पहला शहर' : 'दूसरा शहर' },
      ],
      note: 'बोर्ड भाव दिन में बदल सकता है और मेकिंग चार्ज हर ज्वेलर पर अलग होता है — सस्ता भाव ऊंचे मेकिंग से कट सकता है। GST दोनों शहरों में 3% ही है। मेकिंग और GST इस हिसाब में शामिल नहीं हैं।',
    };
  },
  explainer: { heading: 'दूसरे शहर जाना कब फायदेमंद है?', paragraphs: [
    '30 दिसंबर 2026 सुबह दिल्ली (₹1,24,540) और चेन्नई (₹1,25,110) के बीच अंतर ₹570 प्रति 10 ग्राम था। 50 ग्राम पर बचत ₹2,850 बनती है, लेकिन ₹2,000 यात्रा खर्च घटाने पर शुद्ध बचत सिर्फ ₹850 रह जाती है।',
    'वजन छोटा हो तो यात्रा खर्च बचत को खा जाता है। फैसला लेने से पहले मेकिंग चार्ज की भी तुलना करें, क्योंकि असली अंतर वहीं से बनता या बिगड़ता है।',
  ] },
  compare: [
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
  ],
};
export const GoldRateCityCompareCalculator = () => <GenericTool config={goldCityCompare} />;

const silverCoinVsBar: ToolConfig = {
  accent: '#475569',
  fields: [
    { key: 'weight', label: 'चांदी का वजन', min: 1, max: 5000, step: 1, default: 100, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'भाव प्रति किलो (IBJA)', min: 50000, max: 400000, step: 100, default: 148028, suffix: '₹', help: 'डिफॉल्ट IBJA 29 दिसंबर 2026 शाम का 999 भाव है।' },
    { key: 'coinPremium', label: 'सिक्के का प्रीमियम', min: 0, max: 30, step: 0.5, default: 8, suffix: '%' },
    { key: 'barPremium', label: 'बार का प्रीमियम', min: 0, max: 30, step: 0.5, default: 2, suffix: '%' },
  ],
  compute: (v) => {
    const base = (v.weight * v.rateKg) / 1000;
    const coin = base * (1 + v.coinPremium / 100) * 1.03;
    const bar = base * (1 + v.barPremium / 100) * 1.03;
    return {
      stats: [
        { label: 'सिक्का महंगा पड़ेगा (कुल अंतर)', value: inr(coin - bar), tone: '#475569' },
        { label: 'सिक्के की कुल कीमत (GST समेत)', value: inr(coin) },
        { label: 'बार की कुल कीमत (GST समेत)', value: inr(bar) },
        { label: 'धातु की मूल कीमत', value: inr(base) },
        { label: 'प्रति ग्राम अंतर', value: inr((coin - bar) / v.weight) },
        { label: 'सस्ता विकल्प', value: coin <= bar ? 'सिक्का' : 'बार' },
      ],
      note: 'बायबैक आमतौर पर धातु मूल्य पर होता है — प्रीमियम और 3% GST वापस नहीं मिलते। उपहार या संग्रह के लिए सिक्का ठीक है, शुद्ध निवेश में कम प्रीमियम वाला विकल्प बेहतर बैठता है।',
    };
  },
  explainer: { heading: 'प्रीमियम ही असली अंतर है', paragraphs: [
    'दोनों में चांदी वही होती है; सिक्के पर ढलाई, डिज़ाइन और पैकेजिंग का प्रीमियम जुड़ता है, इसलिए वह बार से महंगा पड़ता है। 100 ग्राम पर 8% बनाम 2% प्रीमियम का अंतर GST समेत करीब ₹915 बनता है।',
    'बड़ा वजन लेने पर प्रति ग्राम प्रीमियम घटता है। खरीद से पहले दोनों का प्रीमियम प्रतिशत पूछकर यहां डालें और अंतर देखकर फैसला करें।',
  ] },
  compare: [
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
  ],
};
export const SilverCoinVsBarCalculator = () => <GenericTool config={silverCoinVsBar} />;

const transportAllowanceDa: ToolConfig = {
  accent: '#1d4ed8',
  fields: [
    { key: 'baseTa', label: 'Transport Allowance की मूल दर', min: 100, max: 20000, step: 50, default: 3600, suffix: '₹', help: 'सैलरी स्लिप में दर्ज मूल दर डालें; शहर श्रेणी और पे लेवल से तय होती है।' },
    { key: 'currentDa', label: 'मौजूदा DA', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'जुलाई 2026 से DA 63% लागू है।' },
    { key: 'newDa', label: 'संभावित नया DA (अनुमान)', min: 0, max: 110, step: 1, default: 68, suffix: '%', help: '68% सिर्फ परिदृश्य है; असली प्रतिशत नवंबर CPI-IW (31 दिसंबर 2026) के बाद घोषित होगा।' },
  ],
  compute: (v) => {
    const current = v.baseTa * (1 + v.currentDa / 100);
    const next = v.baseTa * (1 + v.newDa / 100);
    const monthly = next - current;
    return {
      stats: [
        { label: 'नया कुल Transport Allowance (अनुमान)', value: inr(next), tone: '#1d4ed8' },
        { label: 'मौजूदा कुल TA', value: inr(current) },
        { label: 'मासिक वृद्धि', value: inr(monthly) },
        { label: 'सालाना वृद्धि', value: inr(monthly * 12) },
        { label: 'TA पर DA हिस्सा (नया)', value: inr((v.baseTa * v.newDa) / 100) },
      ],
      note: 'यह अनुमानित हिसाब है: TA की मूल दर पर लागू DA दर से भत्ता जुड़ता है। असली भुगतान सरकार के DA आदेश और कार्यालय की गणना से तय होगा। दिव्यांग कर्मचारियों की मूल दर दोगुनी होती है।',
    };
  },
  explainer: { heading: 'DA बढ़ते ही TA क्यों बढ़ता है?', paragraphs: [
    'Transport Allowance DA से जुड़ा है — मूल दर पर उसी दर से महंगाई भत्ता मिलता है जो उस समय लागू हो। इसलिए DA संशोधन के साथ TA अपने आप बढ़ जाता है, जिसे कई कर्मचारी हिसाब में छोड़ देते हैं।',
    'मूल दर ₹3,600 हो तो 63% DA पर TA ₹5,868 और 68% के परिदृश्य में ₹6,048 होगा — हर महीने ₹180 अतिरिक्त। अंतिम आंकड़ा DA आदेश के बाद ही पक्का होगा।',
  ] },
  compare: [
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: 'CTC Calculator', href: '/calculators/ctc-calculator/' },
  ],
};
export const TransportAllowanceDaCalculator = () => <GenericTool config={transportAllowanceDa} />;

const eighthPayFitmentScenario: ToolConfig = {
  accent: '#7c3aed',
  fields: [
    { key: 'basic', label: 'मौजूदा Basic Pay (7th CPC)', min: 18000, max: 250000, step: 100, default: 56100, suffix: '₹' },
    { key: 'currentDa', label: 'मौजूदा DA', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'जुलाई 2026 से DA 63% लागू है; असली बढ़ोतरी Basic+DA से नापी जाती है।' },
  ],
  compute: (v) => {
    const basicDa = v.basic * (1 + v.currentDa / 100);
    const f183 = v.basic * 1.83;
    const f228 = v.basic * 2.28;
    const f286 = v.basic * 2.86;
    return {
      stats: [
        { label: 'मौजूदा Basic + DA', value: inr(basicDa), tone: '#7c3aed' },
        { label: 'Fitment 1.83 पर नई Basic', value: inr(f183) },
        { label: '1.83 पर असली बढ़ोतरी', value: inr(f183 - basicDa) },
        { label: 'Fitment 2.28 पर नई Basic', value: inr(f228) },
        { label: '2.28 पर असली बढ़ोतरी', value: inr(f228 - basicDa) },
        { label: 'Fitment 2.86 पर नई Basic', value: inr(f286) },
      ],
      note: 'कोई भी फिटमेंट आधिकारिक नहीं है: 1.83 Axis/JPMorgan का विश्लेषक अनुमान, 2.28/2.86 MOFSL के परिदृश्य और NC-JCM की मांग 3.83 है। नई Basic में DA समा जाता है और DA फिर शून्य से शुरू होता है।',
    };
  },
  explainer: { heading: 'असली बढ़ोतरी Basic+DA से नापें', paragraphs: [
    'सिर्फ फिटमेंट से गुणा करने पर बढ़ोतरी जरूरत से ज्यादा दिखती है, क्योंकि नई Basic में मौजूदा DA समा जाता है। Basic ₹56,100 और DA 63% पर Basic+DA ₹91,443 है; 1.83 पर नई Basic ₹1,02,663 यानी असली बढ़ोतरी करीब ₹11,220 होगी।',
    'HRA, TA और NPS कटौती नई Basic पर नए नियमों से तय होंगे। आयोग की सिफारिशें और सरकार का फैसला आने तक हर आंकड़ा परिदृश्य ही है।',
  ] },
  compare: [
    { label: '8th Pay Commission Calculator', href: '/calculators/8th-pay-commission-calculator/' },
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'CTC Calculator', href: '/calculators/ctc-calculator/' },
  ],
};
export const EighthPayFitmentScenarioCalculator = () => <GenericTool config={eighthPayFitmentScenario} />;

const pmKisan25viKist: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'received', label: 'अब तक मिली किस्तें', min: 0, max: 24, step: 1, default: 24, suffix: 'किस्तें' },
    { key: 'perKist', label: 'प्रति किस्त रकम', min: 500, max: 5000, step: 100, default: 2000, suffix: '₹', help: 'मौजूदा रकम ₹2,000 है; 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी।' },
    { key: 'scenario', label: 'संभावित बढ़ी किस्त (परिदृश्य)', min: 500, max: 10000, step: 100, default: 3000, suffix: '₹', help: '₹3,000 सिर्फ चर्चा/परिदृश्य है, आधिकारिक घोषणा नहीं हुई है।' },
  ],
  compute: (v) => {
    const totalReceived = v.received * v.perKist;
    return {
      stats: [
        { label: '25वीं किस्त में मिलेगा', value: inr(v.perKist), tone: '#15803d' },
        { label: 'अब तक मिला कुल', value: inr(totalReceived) },
        { label: '25वीं किस्त समेत कुल', value: inr(totalReceived + v.perKist) },
        { label: 'सालाना लाभ (मौजूदा)', value: inr(v.perKist * 3) },
        { label: 'सालाना लाभ (परिदृश्य रकम पर)', value: inr(v.scenario * 3) },
        { label: '25वीं किस्त की तारीख', value: 'घोषित नहीं' },
      ],
      note: '25वीं किस्त की तारीख घोषित नहीं है; अवधि दिसंबर 2026–मार्च 2027 है। किस्त के लिए eKYC, land seeding और बैंक DBT मैपिंग सही होना जरूरी है — स्थिति pmkisan.gov.in पर जांचें।',
    };
  },
  explainer: { heading: 'कुल लाभ का हिसाब', paragraphs: [
    'PM Kisan में साल में ₹2,000 की तीन किस्तों से कुल ₹6,000 मिलते हैं। 24 किस्तें मिल चुकी हों तो कुल ₹48,000 हुआ और 25वीं किस्त जुड़ने पर ₹50,000 हो जाएगा।',
    'किस्त बढ़कर ₹3,000 होने की चर्चा है, लेकिन 30 दिसंबर 2026 तक कोई आधिकारिक घोषणा नहीं हुई। परिदृश्य वाला आंकड़ा सिर्फ संभावित हिसाब देखने के लिए है।',
  ] },
  compare: [
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: 'EPF Calculator', href: '/calculators/epf-calculator/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
  ],
};
export const PmKisan25viKistAmountCalculator = () => <GenericTool config={pmKisan25viKist} />;

const goldPurityValue: ToolConfig = {
  accent: '#db2777',
  fields: [
    { key: 'weight', label: 'कुल वजन', min: 0.1, max: 1000, step: 0.1, default: 10, suffix: 'ग्राम' },
    { key: 'purity', label: 'शुद्धता (हॉलमार्क अंक)', min: 585, max: 999, step: 1, default: 916, type: 'select', options: [
      { label: '999 — 24K (99.9% शुद्ध)', value: 999 },
      { label: '995 — 24K (99.5% शुद्ध)', value: 995 },
      { label: '916 — 22K (91.6% शुद्ध)', value: 916 },
      { label: '750 — 18K (75% शुद्ध)', value: 750 },
      { label: '585 — 14K (58.5% शुद्ध)', value: 585 },
    ] },
    { key: 'rate', label: '24K भाव प्रति ग्राम', min: 5000, max: 30000, step: 1, default: 12451, suffix: '₹', help: 'डिफॉल्ट IBJA 29 दिसंबर 2026 शाम के 999 भाव ₹1,24,505/10g से लिया है।' },
  ],
  compute: (v) => {
    const pure = (v.weight * v.purity) / 1000;
    const value = pure * v.rate;
    return {
      stats: [
        { label: 'शुद्ध सोना', value: `${pure.toFixed(2)} ग्राम`, tone: '#db2777' },
        { label: 'धातु का कुल मूल्य', value: inr(value) },
        { label: 'अन्य धातु का वजन', value: `${(v.weight - pure).toFixed(2)} ग्राम` },
        { label: 'प्रति ग्राम प्रभावी भाव', value: inr((v.rate * v.purity) / 1000) },
        { label: 'शुद्धता प्रतिशत', value: `${(v.purity / 10).toFixed(1)}%` },
      ],
      note: 'मूल्य सिर्फ शुद्ध सोने के ग्राम पर बनता है; मेकिंग चार्ज और 3% GST इसके ऊपर अलग से जुड़ते हैं। खरीद पर BIS हॉलमार्क अंक और बिल की शुद्धता जरूर मिलाएं।',
    };
  },
  explainer: { heading: '916 और 750 का मतलब', paragraphs: [
    '916 का मतलब 91.6% शुद्ध सोना यानी 22 कैरेट और 750 का मतलब 75% यानी 18 कैरेट है। 10 ग्राम के 916 गहने में शुद्ध सोना 9.16 ग्राम होता है, जिसका मूल्य ₹12,451 प्रति ग्राम पर करीब ₹1,14,050 बनता है।',
    'बाकी हिस्सा मजबूती के लिए मिलाई गई धातु है, जिसकी कीमत सोने के भाव से नहीं गिनी जाती। बेचते या exchange करते समय भी हिसाब शुद्ध ग्राम पर ही होता है।',
  ] },
  compare: [
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
    { label: 'Gold Loan EMI Calculator', href: '/calculators/gold-loan-emi-calculator/' },
  ],
};
export const GoldPurity916750ValueCalculator = () => <GenericTool config={goldPurityValue} />;

const silverGstMaking: ToolConfig = {
  accent: '#0284c7',
  fields: [
    { key: 'weight', label: 'चांदी का वजन', min: 1, max: 10000, step: 1, default: 500, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'भाव प्रति किलो (IBJA)', min: 50000, max: 400000, step: 100, default: 148028, suffix: '₹', help: 'डिफॉल्ट IBJA 29 दिसंबर 2026 शाम का 999 भाव है।' },
    { key: 'makingPct', label: 'मेकिंग चार्ज', min: 0, max: 40, step: 0.5, default: 10, suffix: '%' },
  ],
  compute: (v) => {
    const metal = (v.weight * v.rateKg) / 1000;
    const making = (metal * v.makingPct) / 100;
    const gst = (metal + making) * 0.03;
    const total = metal + making + gst;
    return {
      stats: [
        { label: 'कुल बिल (GST समेत)', value: inr(total), tone: '#0284c7' },
        { label: 'धातु की कीमत', value: inr(metal) },
        { label: 'मेकिंग चार्ज', value: inr(making) },
        { label: 'GST (3%)', value: inr(gst) },
        { label: 'प्रति ग्राम असली लागत', value: inr(total / v.weight) },
        { label: 'भाव से ऊपर कुल अतिरिक्त', value: inr(making + gst) },
      ],
      note: 'बिल पर वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाएं। बेचते समय मेकिंग और GST वापस नहीं मिलते, इसलिए निवेश के लिए कम मेकिंग वाला विकल्प चुनें।',
    };
  },
  explainer: { heading: 'बिल का सही क्रम', paragraphs: [
    'पहले धातु कीमत (वजन × भाव), फिर मेकिंग चार्ज, और अंत में कुल पर 3% GST — यही सही बिल का क्रम है। 500 ग्राम चांदी पर 10% मेकिंग से बिल करीब ₹83,858 बनता है।',
    'मेकिंग 15% मांगने वाले ज्वेलर पर वही बिल करीब ₹87,671 तक जाएगा। इसलिए सिर्फ प्रति किलो भाव नहीं, मेकिंग प्रतिशत की भी तुलना करें।',
  ] },
  compare: [
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
  ],
};
export const SilverGstMakingChargesCalculator = () => <GenericTool config={silverGstMaking} />;

const pensionDrArrears: ToolConfig = {
  accent: '#65a30d',
  fields: [
    { key: 'pension', label: 'मूल पेंशन (Basic Pension)', min: 9000, max: 200000, step: 100, default: 28500, suffix: '₹', help: 'PPO में दर्ज basic pension डालें, कुल पेंशन नहीं।' },
    { key: 'oldDr', label: 'पुराना DR', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'जुलाई 2026 से DR 63% लागू है।' },
    { key: 'newDr', label: 'संभावित नया DR (अनुमान)', min: 0, max: 110, step: 1, default: 68, suffix: '%', help: '68% सिर्फ परिदृश्य है; असली दर नवंबर CPI-IW (31 दिसंबर 2026) के बाद घोषित होगी।' },
    { key: 'months', label: 'एरियर के महीने', min: 0, max: 12, step: 1, default: 3, suffix: 'महीने' },
  ],
  compute: (v) => {
    const monthlyDiff = (v.pension * (v.newDr - v.oldDr)) / 100;
    return {
      stats: [
        { label: 'कुल एरियर (अनुमान)', value: inr(monthlyDiff * v.months), tone: '#65a30d' },
        { label: 'मासिक DR अंतर', value: inr(monthlyDiff) },
        { label: 'पुराना मासिक DR', value: inr((v.pension * v.oldDr) / 100) },
        { label: 'नया मासिक DR (अनुमान)', value: inr((v.pension * v.newDr) / 100) },
        { label: 'सालाना अतिरिक्त', value: inr(monthlyDiff * 12) },
        { label: 'नई कुल मासिक पेंशन (अनुमान)', value: inr(v.pension * (1 + v.newDr / 100)) },
      ],
      note: 'DR हमेशा मूल पेंशन पर गिना जाता है। 80 वर्ष पर जुड़ने वाली अतिरिक्त राशि भी मूल पेंशन में शामिल करके डालें। असली एरियर PPO आधारित हिसाब से तय होगा और नया प्रतिशत अभी घोषित नहीं है।',
    };
  },
  explainer: { heading: 'एरियर कैसे बनता है?', paragraphs: [
    'नई DR दर पिछली तारीख से लागू होती है और भुगतान बाद में होता है; बीच के महीनों का अंतर एरियर बनता है। मूल पेंशन ₹28,500 पर 63% से 68% के परिदृश्य में मासिक अंतर ₹1,425 और तीन महीने का एरियर ₹4,275 होगा।',
    'DR की दर DA के बराबर होती है। जनवरी 2027 के संशोधन का प्रतिशत नवंबर 2026 के CPI-IW आंकड़े पर निर्भर है, जो 31 दिसंबर 2026 को आना है।',
  ] },
  compare: [
    { label: 'Pension Calculator', href: '/calculators/pension-calculator/' },
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'Retirement Calculator', href: '/calculators/retirement-calculator/' },
  ],
};
export const PensionDrArrearsCalculator = () => <GenericTool config={pensionDrArrears} />;

const daCpiThreshold: ToolConfig = {
  accent: '#2563eb',
  fields: [
    { key: 'avgSoFar', label: 'अब तक का औसत CPI-IW (2016 आधार)', min: 100, max: 250, step: 0.01, default: 155, help: 'बीते महीनों का औसत सूचकांक डालें; डिफॉल्ट उदाहरण मान है।' },
    { key: 'monthsLeft', label: 'बचे महीने', min: 1, max: 11, step: 1, default: 1, suffix: 'महीने', help: 'नवंबर 2026 का CPI 31 दिसंबर 2026 को आना है।' },
    { key: 'targetAvg', label: 'लक्ष्य 12-महीना औसत', min: 100, max: 250, step: 0.01, default: 155.67, help: '68% DA के लिए अनुमानित सीमा औसत करीब 155.67 है।' },
    { key: 'targetDa', label: 'लक्ष्य DA', min: 0, max: 110, step: 1, default: 68, suffix: '%', help: '68% अनुमान है, आधिकारिक घोषणा नहीं। मौजूदा DA 63% है।' },
  ],
  compute: (v) => {
    const monthsDone = 12 - v.monthsLeft;
    const requiredTotal = v.targetAvg * 12;
    const doneTotal = v.avgSoFar * monthsDone;
    const requiredMonthly = (requiredTotal - doneTotal) / v.monthsLeft;
    return {
      stats: [
        { label: 'बचे महीनों में आवश्यक मासिक CPI', value: num(requiredMonthly), tone: '#2563eb' },
        { label: 'लक्ष्य कुल योग (12 महीने)', value: num(requiredTotal) },
        { label: 'बीते महीनों का योग', value: num(doneTotal) },
        { label: 'अभी कमी (कुल योग में)', value: num(requiredTotal - doneTotal) },
        { label: 'लक्ष्य DA (परिदृश्य)', value: `${num(v.targetDa)}%` },
        { label: 'मौजूदा DA', value: '63%' },
      ],
      note: 'यह सरल सीमा-आधारित अनुमान है। असली DA सरकार CPI-IW श्रृंखला और लागू सूत्र से निकालकर आदेश जारी करती है; अंतिम प्रतिशत आदेश से ही पक्का होगा।',
    };
  },
  explainer: { heading: '12 महीने का औसत ही खेल है', paragraphs: [
    'DA किसी एक महीने के CPI से नहीं, 12 महीनों के औसत से बनता है। 68% के लिए औसत करीब 155.67 चाहिए; पहले 11 महीनों का औसत 155.0 हो तो अंतिम महीने का CPI करीब 163 आना होगा।',
    'जनवरी 2027 के संशोधन के लिए नवंबर 2026 का आंकड़ा 31 दिसंबर 2026 को आएगा। आंकड़ा आवश्यक स्तर से कम रहा तो DA 68% से नीचे बन सकता है।',
  ] },
  compare: [
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'Inflation Calculator', href: '/calculators/inflation-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
  ],
};
export const DaCpiThresholdCalculator = () => <GenericTool config={daCpiThreshold} />;

const pmKisanEligibility: ToolConfig = {
  accent: '#16a34a',
  fields: [
    { key: 'land', label: 'खेती योग्य जमीन परिवार के नाम है?', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: 'हां, जमीन परिवार के नाम दर्ज है', value: 1 },
      { label: 'नहीं, जमीन अपने नाम नहीं है', value: 0 },
    ] },
    { key: 'exclusion', label: 'बहिष्करण श्रेणी लागू है?', min: 0, max: 1, step: 1, default: 0, type: 'select', options: [
      { label: 'नहीं, कोई बहिष्करण श्रेणी नहीं', value: 0 },
      { label: 'हां — सरकारी नौकरी / आयकर / ₹10,000+ पेंशन / पेशेवर / संस्थागत', value: 1 },
    ] },
    { key: 'ekyc', label: 'eKYC पूरा है?', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: 'हां, eKYC पूरा है', value: 1 },
      { label: 'नहीं, eKYC pending है', value: 0 },
    ] },
    { key: 'seeding', label: 'Land seeding हो चुकी है?', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: 'हां, land seeding हो चुकी है', value: 1 },
      { label: 'नहीं, land seeding pending है', value: 0 },
    ] },
  ],
  compute: (v) => {
    const eligible = v.land === 1 && v.exclusion === 0;
    const ready = eligible && v.ekyc === 1 && v.seeding === 1;
    const verdict = !eligible ? 'अपात्र' : ready ? 'पात्र — किस्त के लिए तैयार' : 'पात्र, पर किस्त रुकेगी';
    const nextStep = v.land !== 1
      ? 'जमीन अभिलेख ठीक कराएं'
      : v.exclusion === 1
        ? 'बहिष्करण श्रेणी में हैं'
        : v.ekyc !== 1
          ? 'eKYC पूरा करें'
          : v.seeding !== 1
            ? 'Land seeding कराएं'
            : 'Beneficiary status जांचें';
    return {
      stats: [
        { label: 'पात्रता निष्कर्ष', value: verdict, tone: '#16a34a' },
        { label: 'अगला कदम', value: nextStep },
        { label: 'जमीन अपने नाम', value: v.land === 1 ? 'हां' : 'नहीं' },
        { label: 'बहिष्करण श्रेणी', value: v.exclusion === 1 ? 'लागू है' : 'नहीं' },
        { label: 'eKYC स्थिति', value: v.ekyc === 1 ? 'पूरा' : 'Pending' },
        { label: 'Land seeding', value: v.seeding === 1 ? 'हो चुकी' : 'Pending' },
      ],
      note: 'यह प्रारंभिक जांच है, अंतिम फैसला नहीं। असली स्थिति pmkisan.gov.in पर beneficiary status और राज्य भू-अभिलेख सत्यापन से तय होती है। 25वीं किस्त की तारीख अभी घोषित नहीं है।',
    };
  },
  explainer: { heading: 'पात्रता के दो स्तर', paragraphs: [
    'पहला स्तर पात्रता है: भूमिधारी किसान परिवार होना और बहिष्करण श्रेणी — संस्थागत भूमिधारक, आयकरदाता, सरकारी कर्मचारी, ₹10,000 या अधिक मासिक पेंशन वाले और पेशेवर — में न आना।',
    'दूसरा स्तर किस्त की तैयारी है: eKYC, land seeding और बैंक DBT मैपिंग। पात्र होते हुए भी इनमें से कुछ pending हो तो किस्त रुक जाती है, इसलिए अगला कदम वही पूरा करना है।',
  ] },
  compare: [
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: 'EPF Calculator', href: '/calculators/epf-calculator/' },
    { label: 'Pension Calculator', href: '/calculators/pension-calculator/' },
  ],
};
export const PmKisanEligibilityCheckerCalculator = () => <GenericTool config={pmKisanEligibility} />;

// 31 Dec 2026 batch
// 31 Dec 2026 batch — calculators. Figures: IBJA 30 Dec 2026 PM close
// (24K ₹1,22,846/10g, 22K ₹1,12,527/10g, 18K ₹92,135/10g, silver ₹1,44,230/kg);
// 31 Dec AM rate not out at writing (~12:30 PM). DA 63% since 1 Jul 2026;
// Jan 2027 67/68% estimate only. 8th CPC fitment not announced, report ~May 2027.
// PM Kisan 24th installment 30 Oct 2026, 25th date not announced, ₹2,000.

const goldOldExchange: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'oldWeight', label: 'पुराने सोने का वजन', min: 0.1, max: 1000, step: 0.1, default: 10, suffix: 'ग्राम' },
    { key: 'oldRate', label: 'पुराने सोने का भाव प्रति 10 ग्राम (22K)', min: 50000, max: 300000, step: 1, default: 112527, suffix: '₹', help: 'डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का 22K बंद भाव है; 31 दिसंबर सुबह का भाव दोपहर करीब 12:30 बजे आएगा।' },
    { key: 'deduction', label: 'ज्वेलर की कटौती', min: 0, max: 30, step: 0.5, default: 2, suffix: '%', help: '2% सिर्फ assumption है, हर दुकान पर अलग होती है।' },
    { key: 'newWeight', label: 'नए गहने का वजन', min: 0.1, max: 1000, step: 0.1, default: 15, suffix: 'ग्राम' },
    { key: 'making', label: 'नए गहने का मेकिंग चार्ज', min: 0, max: 40, step: 0.5, default: 12, suffix: '%', help: '12% सिर्फ assumption है, डिज़ाइन के हिसाब से बदलता है।' },
  ],
  compute: (v) => {
    const oldValue = ((v.oldWeight * v.oldRate) / 10) * (1 - v.deduction / 100);
    const newMetal = (v.newWeight * v.oldRate) / 10;
    const makingAmt = (newMetal * v.making) / 100;
    const gst = (newMetal + makingAmt) * 0.03;
    const bill = newMetal + makingAmt + gst;
    return {
      stats: [
        { label: 'जेब से देना पड़ेगा (शुद्ध देय)', value: inr(bill - oldValue), tone: '#b45309' },
        { label: 'पुराने सोने का मूल्य (कटौती बाद)', value: inr(oldValue) },
        { label: 'नए गहने का कुल बिल (GST समेत)', value: inr(bill) },
        { label: 'नए गहने की धातु कीमत', value: inr(newMetal) },
        { label: 'मेकिंग चार्ज', value: inr(makingAmt) },
        { label: 'GST (3%)', value: inr(gst) },
      ],
      note: 'कटौती और मेकिंग पहले से पूछकर लिखित में लें। बिल पर पुराने सोने का वजन, शुद्धता, कटौती, मेकिंग और GST अलग-अलग दर्ज करवाएं। भाव खरीद वाले दिन का डालें।',
    };
  },
  explainer: { heading: 'कटौती ही सौदा तय करती है', paragraphs: [
    '30 दिसंबर 2026 शाम को IBJA 22K भाव ₹1,12,527 प्रति 10 ग्राम था। 10 ग्राम पुराने सोने पर 2% कटौती (assumption) से मूल्य करीब ₹1,10,276 गिना जाएगा।',
    '15 ग्राम नया गहना 12% मेकिंग (assumption) और 3% GST के साथ करीब ₹1,94,717 का पड़ेगा, यानी जेब से करीब ₹84,440 देने होंगे। कटौती ज्यादा बताने वाले ज्वेलर से तुलना जरूर करें।',
  ] },
  compare: [
    { label: 'Gold Purity Weight Converter', href: '/calculators/gold-purity-weight-converter-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
  ],
};
export const GoldOldExchangeNetPayableCalculator = () => <GenericTool config={goldOldExchange} />;

const silverPayalPrice: ToolConfig = {
  accent: '#475569',
  fields: [
    { key: 'weight', label: 'पायल का कुल वजन (जोड़ी)', min: 1, max: 2000, step: 1, default: 50, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'चांदी का भाव प्रति किलो (IBJA)', min: 50000, max: 400000, step: 10, default: 144230, suffix: '₹', help: 'डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का बंद भाव है।' },
    { key: 'making', label: 'मेकिंग चार्ज', min: 0, max: 40, step: 0.5, default: 12, suffix: '%', help: '12% सिर्फ assumption है, डिज़ाइन और दुकान से बदलता है।' },
  ],
  compute: (v) => {
    const metal = (v.weight * v.rateKg) / 1000;
    const makingAmt = (metal * v.making) / 100;
    const gst = (metal + makingAmt) * 0.03;
    const total = metal + makingAmt + gst;
    return {
      stats: [
        { label: 'पायल की कुल कीमत (GST समेत)', value: inr(total), tone: '#475569' },
        { label: 'धातु की कीमत', value: inr(metal) },
        { label: 'मेकिंग चार्ज', value: inr(makingAmt) },
        { label: 'GST (3%)', value: inr(gst) },
        { label: 'प्रति ग्राम असली लागत', value: inr(total / v.weight) },
        { label: 'भाव से ऊपर कुल अतिरिक्त', value: inr(makingAmt + gst) },
      ],
      note: 'बिल पर वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाएं। बेचते समय मेकिंग और GST वापस नहीं मिलते, इसलिए दो-तीन दुकानों का मेकिंग प्रतिशत तुलना करें।',
    };
  },
  explainer: { heading: 'बिल का सही क्रम', paragraphs: [
    'पहले धातु कीमत (वजन × भाव), फिर मेकिंग, अंत में कुल पर 3% GST। 30 दिसंबर 2026 शाम के IBJA भाव ₹1,44,230/किलो पर 50 ग्राम पायल का बिल 12% मेकिंग (assumption) से करीब ₹8,319 बनेगा।',
    'प्रति ग्राम असली लागत करीब ₹166 पड़ेगी। डिज़ाइन भारी हो तो मेकिंग बढ़ सकता है, इसलिए दुकान का मेकिंग प्रतिशत पूछकर यहां डालें।',
  ] },
  compare: [
    { label: 'Silver Bar Breakeven Calculator', href: '/calculators/silver-bar-breakeven-rise-calculator/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
  ],
};
export const SilverPayalPriceCalculator = () => <GenericTool config={silverPayalPrice} />;

const goldMonthlySipGrams: ToolConfig = {
  accent: '#d97706',
  fields: [
    { key: 'monthly', label: 'हर महीने की रकम', min: 500, max: 500000, step: 500, default: 10000, suffix: '₹' },
    { key: 'months', label: 'अवधि', min: 1, max: 240, step: 1, default: 36, suffix: 'महीने' },
    { key: 'rate10', label: 'आज का 24K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 122846, suffix: '₹', help: 'डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का 24K बंद भाव है।' },
    { key: 'rise', label: 'सालाना भाव बढ़ोतरी (परिदृश्य)', min: -10, max: 30, step: 0.5, default: 8, suffix: '%', help: '8% सिर्फ assumption परिदृश्य है, गारंटी नहीं। भाव गिर भी सकता है।' },
  ],
  compute: (v) => {
    const rateGram = v.rate10 / 10;
    let grams = 0;
    for (let m = 0; m < v.months; m++) {
      grams += v.monthly / (rateGram * Math.pow(1 + v.rise / 100, m / 12));
    }
    const invested = v.monthly * v.months;
    const flatGrams = invested / rateGram;
    const endRate = rateGram * Math.pow(1 + v.rise / 100, v.months / 12);
    return {
      stats: [
        { label: 'कुल जमा सोना (परिदृश्य)', value: `${grams.toFixed(2)} ग्राम`, tone: '#d97706' },
        { label: 'कुल लगाई रकम', value: inr(invested) },
        { label: 'भाव स्थिर रहे तो जमा', value: `${flatGrams.toFixed(2)} ग्राम` },
        { label: 'अंत में भाव (परिदृश्य, प्रति ग्राम)', value: inr(endRate) },
        { label: 'अंत में जमा सोने का मूल्य (परिदृश्य)', value: inr(grams * endRate) },
        { label: 'औसत खरीद भाव प्रति ग्राम', value: inr(invested / grams) },
      ],
      note: 'बढ़ोतरी सिर्फ assumption परिदृश्य है, भविष्यवाणी नहीं। डिजिटल गोल्ड, ETF या फिजिकल माध्यम की लागत (शुल्क, GST, मेकिंग) इसमें शामिल नहीं है।',
    };
  },
  explainer: { heading: 'भाव बढ़े तो ग्राम घटते हैं', paragraphs: [
    '30 दिसंबर 2026 शाम को IBJA 24K भाव ₹1,22,846 प्रति 10 ग्राम था। हर महीने ₹10,000 से 36 महीनों में भाव स्थिर रहे तो करीब 29.30 ग्राम जमा होगा।',
    'सालाना 8% बढ़ोतरी के assumption परिदृश्य में जमा करीब 26.25 ग्राम रहेगा, लेकिन अंत मूल्य करीब ₹4,06,251 हो सकता है क्योंकि शुरुआती खरीद सस्ती मिली थी।',
  ] },
  compare: [
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Silver ETF Vs Coin Calculator', href: '/calculators/silver-etf-vs-coin-cost-calculator/' },
    { label: 'SIP Calculator', href: '/calculators/sip-calculator/' },
  ],
};
export const GoldMonthlySipGramsCalculator = () => <GenericTool config={goldMonthlySipGrams} />;

const silverEtfVsCoin: ToolConfig = {
  accent: '#1e40af',
  fields: [
    { key: 'amount', label: 'निवेश रकम', min: 1000, max: 10000000, step: 1000, default: 100000, suffix: '₹' },
    { key: 'years', label: 'अवधि', min: 1, max: 30, step: 1, default: 5, suffix: 'साल' },
    { key: 'expense', label: 'Silver ETF expense ratio', min: 0, max: 3, step: 0.05, default: 0.5, suffix: '%', help: '0.5% सिर्फ assumption है, असली दर फंड दस्तावेज में देखें।' },
    { key: 'premium', label: 'सिक्के का प्रीमियम', min: 0, max: 30, step: 0.5, default: 8, suffix: '%', help: '8% सिर्फ assumption है; सिक्के पर इसके ऊपर 3% GST भी लगेगा।' },
    { key: 'rise', label: 'सालाना भाव बढ़ोतरी (परिदृश्य)', min: -10, max: 30, step: 0.5, default: 8, suffix: '%', help: '8% सिर्फ assumption परिदृश्य है, गारंटी नहीं।' },
  ],
  compute: (v) => {
    const growth = Math.pow(1 + v.rise / 100, v.years);
    const etf = v.amount * growth * Math.pow(1 - v.expense / 100, v.years);
    const metal = v.amount / ((1 + v.premium / 100) * 1.03);
    const coin = metal * growth;
    return {
      stats: [
        { label: 'लागत बाद आगे कौन', value: etf >= coin ? 'Silver ETF' : 'चांदी का सिक्का', tone: '#1e40af' },
        { label: 'ETF का अंत मूल्य (परिदृश्य)', value: inr(etf) },
        { label: 'सिक्के का बायबैक मूल्य (परिदृश्य)', value: inr(coin) },
        { label: 'दोनों का अंतर', value: inr(Math.abs(etf - coin)) },
        { label: 'सिक्के में मिली धातु कीमत', value: inr(metal) },
        { label: 'ETF लागत बाद बची रकम (बढ़ोतरी बिना)', value: inr(v.amount * Math.pow(1 - v.expense / 100, v.years)) },
      ],
      note: 'बायबैक आमतौर पर धातु मूल्य पर होता है — प्रीमियम और 3% GST वापस नहीं मिलते। ETF में ब्रोकरेज और बाजार भाव का अंतर अलग से हो सकता है। बढ़ोतरी assumption परिदृश्य है।',
    };
  },
  explainer: { heading: 'लागत का ढांचा ही अंतर है', paragraphs: [
    '30 दिसंबर 2026 शाम को IBJA चांदी भाव ₹1,44,230 प्रति किलो था। ₹1,00,000 में 8% प्रीमियम (assumption) और 3% GST के बाद सिक्के में सिर्फ करीब ₹89,896 की धातु मिलेगी।',
    'पांच साल में सालाना 8% बढ़ोतरी के assumption परिदृश्य में ETF करीब ₹1,43,296 और सिक्का करीब ₹1,32,086 रह सकता है — अंतर लागत के ढांचे से आता है, भाव दोनों में एक जैसा मिलता है।',
  ] },
  compare: [
    { label: 'Silver Bar Breakeven Calculator', href: '/calculators/silver-bar-breakeven-rise-calculator/' },
    { label: 'Gold Monthly SIP Grams Calculator', href: '/calculators/gold-monthly-sip-grams-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
  ],
};
export const SilverEtfVsCoinCostCalculator = () => <GenericTool config={silverEtfVsCoin} />;

const daJanuary2027Gain: ToolConfig = {
  accent: '#2563eb',
  fields: [
    { key: 'basic', label: 'Basic Pay', min: 18000, max: 250000, step: 100, default: 56100, suffix: '₹' },
    { key: 'newDa', label: 'संभावित नया DA (estimate)', min: 63, max: 75, step: 1, default: 68, suffix: '%', help: '67/68% सिर्फ estimate है, घोषित नहीं। नवंबर CPI-IW आज 31 दिसंबर 2026 को, दिसंबर का 29 जनवरी 2027 को आएगा।' },
    { key: 'months', label: 'एरियर के महीने', min: 0, max: 12, step: 1, default: 3, suffix: 'महीने' },
  ],
  compute: (v) => {
    const gain = (v.basic * (v.newDa - 63)) / 100;
    const gain67 = (v.basic * 4) / 100;
    return {
      stats: [
        { label: 'मासिक सैलरी बढ़ोतरी (estimate)', value: inr(gain), tone: '#2563eb' },
        { label: 'कुल एरियर (estimate)', value: inr(gain * v.months) },
        { label: 'मौजूदा मासिक DA (63%)', value: inr((v.basic * 63) / 100) },
        { label: 'नया मासिक DA (estimate)', value: inr((v.basic * v.newDa) / 100) },
        { label: 'DA 67% बने तो मासिक बढ़ोतरी', value: inr(gain67) },
        { label: 'सालाना बढ़ोतरी (estimate)', value: inr(gain * 12) },
      ],
      note: 'मौजूदा DA 63% है (1 जुलाई 2026 से)। नया प्रतिशत घोषित नहीं है — असली आंकड़ा सरकार के आदेश से ही पक्का होगा। DA से जुड़े भत्ते और NPS कटौती भी बदल सकते हैं।',
    };
  },
  explainer: { heading: 'हर 1% DA का मतलब', paragraphs: [
    'DA Basic Pay पर गिना जाता है, इसलिए Basic ₹56,100 पर हर 1% का मतलब ₹561 मासिक है। 63% से 68% के estimate परिदृश्य में बढ़ोतरी ₹2,805 महीना और तीन महीने का एरियर ₹8,415 बनेगा।',
    'DA 67% ही बने तो बढ़ोतरी ₹2,244 महीना रहेगी। नवंबर CPI-IW आज 31 दिसंबर 2026 को आना है, घोषणा उसके और दिसंबर आंकड़े के बाद होगी।',
  ] },
  compare: [
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: '8th Pay Arrears Calculator', href: '/calculators/eighth-pay-arrears-months-calculator/' },
  ],
};
export const DaJanuary2027SalaryGainCalculator = () => <GenericTool config={daJanuary2027Gain} />;

const eighthPayArrearsMonths: ToolConfig = {
  accent: '#7c3aed',
  fields: [
    { key: 'basic', label: 'मौजूदा Basic Pay (7th CPC)', min: 18000, max: 250000, step: 100, default: 56100, suffix: '₹' },
    { key: 'fitment', label: 'Fitment factor (परिदृश्य)', min: 1, max: 4, step: 0.01, default: 1.83, help: '1.83 सिर्फ चर्चित assumption है, घोषित नहीं। आयोग की रिपोर्ट करीब मई 2027 तक अपेक्षित है।' },
    { key: 'months', label: 'देरी के महीने (परिदृश्य)', min: 0, max: 60, step: 1, default: 18, suffix: 'महीने', help: 'लागू तारीख से भुगतान तक के संभावित महीने; यह भी तय नहीं है।' },
  ],
  compute: (v) => {
    const newBasic = v.basic * v.fitment;
    const current = v.basic * 1.63;
    const monthly = newBasic - current;
    return {
      stats: [
        { label: 'कुल एरियर (estimate)', value: inr(monthly * v.months), tone: '#7c3aed' },
        { label: 'मासिक अंतर (estimate)', value: inr(monthly) },
        { label: 'नई Basic (परिदृश्य)', value: inr(newBasic) },
        { label: 'मौजूदा Basic + DA (63%)', value: inr(current) },
        { label: 'सालाना अंतर (estimate)', value: inr(monthly * 12) },
      ],
      note: 'यह पूरा हिसाब estimate है: fitment घोषित नहीं है और लागू तारीख भी तय नहीं। HRA, TA और NPS नए नियमों से तय होंगे, इसलिए असली एरियर अलग हो सकता है।',
    };
  },
  explainer: { heading: 'एरियर = मासिक अंतर × महीने', paragraphs: [
    'Basic ₹56,100 और DA 63% (1 जुलाई 2026 से लागू) पर मौजूदा Basic+DA ₹91,443 है। Fitment 1.83 के assumption परिदृश्य में नई Basic करीब ₹1,02,663 और मासिक अंतर करीब ₹11,220 होगा।',
    '18 महीने देरी के परिदृश्य में एरियर करीब ₹2,01,960 बन सकता है। नई Basic में DA समा जाता है और DA शून्य से शुरू होता है, इसलिए तुलना Basic+DA से ही करें।',
  ] },
  compare: [
    { label: '8th Pay Commission Calculator', href: '/calculators/8th-pay-commission-calculator/' },
    { label: 'DA January 2027 Calculator', href: '/calculators/da-january-2027-salary-gain-calculator/' },
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
  ],
};
export const EighthPayArrearsMonthsCalculator = () => <GenericTool config={eighthPayArrearsMonths} />;

const pensionDrJanuary2027: ToolConfig = {
  accent: '#65a30d',
  fields: [
    { key: 'pension', label: 'मूल पेंशन (Basic Pension)', min: 9000, max: 200000, step: 100, default: 40000, suffix: '₹', help: 'PPO में दर्ज basic pension डालें, कुल पेंशन नहीं।' },
    { key: 'newDr', label: 'संभावित नया DR (estimate)', min: 63, max: 75, step: 1, default: 68, suffix: '%', help: '68% सिर्फ estimate है, घोषित नहीं। नवंबर CPI-IW आज 31 दिसंबर 2026 को आएगा।' },
    { key: 'months', label: 'एरियर के महीने', min: 0, max: 12, step: 1, default: 3, suffix: 'महीने' },
  ],
  compute: (v) => {
    const gain = (v.pension * (v.newDr - 63)) / 100;
    return {
      stats: [
        { label: 'मासिक पेंशन बढ़ोतरी (estimate)', value: inr(gain), tone: '#65a30d' },
        { label: 'कुल एरियर (estimate)', value: inr(gain * v.months) },
        { label: 'मौजूदा कुल पेंशन (DR 63%)', value: inr(v.pension * 1.63) },
        { label: 'नई कुल पेंशन (estimate)', value: inr(v.pension * (1 + v.newDr / 100)) },
        { label: 'मौजूदा मासिक DR', value: inr((v.pension * 63) / 100) },
        { label: 'सालाना बढ़ोतरी (estimate)', value: inr(gain * 12) },
      ],
      note: 'मौजूदा DR 63% है (1 जुलाई 2026 से), नया प्रतिशत घोषित नहीं है। DR मूल पेंशन पर गिना जाता है; 80 वर्ष की अतिरिक्त राशि भी मूल पेंशन में जोड़कर डालें।',
    };
  },
  explainer: { heading: 'DR मूल पेंशन पर गिना जाता है', paragraphs: [
    'मूल पेंशन ₹40,000 पर DR 63% से कुल पेंशन ₹65,200 बनती है। 68% के estimate परिदृश्य में यह ₹67,200 हो जाएगी — हर महीने ₹2,000 अतिरिक्त और तीन महीने का एरियर ₹6,000।',
    'DR की दर DA के बराबर होती है। असली प्रतिशत CPI-IW आंकड़ों के बाद सरकार घोषित करेगी, तब तक यह estimate ही है।',
  ] },
  compare: [
    { label: 'Pension Calculator', href: '/calculators/pension-calculator/' },
    { label: 'DA January 2027 Calculator', href: '/calculators/da-january-2027-salary-gain-calculator/' },
    { label: 'Retirement Calculator', href: '/calculators/retirement-calculator/' },
  ],
};
export const PensionDrJanuary2027GainCalculator = () => <GenericTool config={pensionDrJanuary2027} />;

const pmKisanMissedInstallments: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'missed', label: 'छूटी हुई किस्तें', min: 0, max: 24, step: 1, default: 2, suffix: 'किस्तें', help: 'हर किस्त ₹2,000 की है; 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी।' },
    { key: 'ekyc', label: 'eKYC पूरा है?', min: 0, max: 1, step: 1, default: 0, type: 'select', options: [
      { label: 'नहीं, eKYC pending है', value: 0 },
      { label: 'हां, eKYC पूरा है', value: 1 },
    ] },
    { key: 'seeding', label: 'Land seeding हो चुकी है?', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: 'हां, land seeding हो चुकी है', value: 1 },
      { label: 'नहीं, land seeding pending है', value: 0 },
    ] },
    { key: 'dbt', label: 'बैंक DBT मैपिंग सही है?', min: 0, max: 1, step: 1, default: 1, type: 'select', options: [
      { label: 'हां, DBT मैपिंग सही है', value: 1 },
      { label: 'नहीं / पता नहीं', value: 0 },
    ] },
  ],
  compute: (v) => {
    const amount = v.missed * 2000;
    const ready = v.ekyc === 1 && v.seeding === 1 && v.dbt === 1;
    const nextStep = v.ekyc !== 1
      ? 'पहले eKYC पूरा करें'
      : v.seeding !== 1
        ? 'Land seeding कराएं'
        : v.dbt !== 1
          ? 'बैंक में DBT मैपिंग ठीक कराएं'
          : 'Beneficiary status जांचें';
    return {
      stats: [
        { label: 'अटकी हुई कुल रकम', value: inr(amount), tone: '#15803d' },
        { label: 'सबसे पहला कदम', value: nextStep },
        { label: 'तैयारी स्थिति', value: ready ? 'तीनों जांच पूरी' : 'कुछ pending है' },
        { label: 'eKYC स्थिति', value: v.ekyc === 1 ? 'पूरा' : 'Pending' },
        { label: 'Land seeding', value: v.seeding === 1 ? 'हो चुकी' : 'Pending' },
        { label: '25वीं किस्त की तारीख', value: 'घोषित नहीं' },
      ],
      note: 'अटकी रकम का भुगतान वजह ठीक होने और सत्यापन के बाद सरकार के नियमों से होता है, गारंटी नहीं है। असली कारण pmkisan.gov.in पर beneficiary status में देखें, किसी बिचौलिए को पैसे न दें।',
    };
  },
  explainer: { heading: 'रकम से पहले वजह ठीक करें', paragraphs: [
    'हर किस्त ₹2,000 की है, इसलिए दो छूटी किस्तों का मतलब ₹4,000 अटका हुआ है। 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी और 25वीं की तारीख घोषित नहीं है।',
    'किस्त रुकने की आम वजहें eKYC pending, land seeding न होना और DBT मैपिंग की गड़बड़ी हैं। जो pending दिखे, वही पहले ठीक करवाएं।',
  ] },
  compare: [
    { label: 'PM Kisan Eligibility Checker', href: '/calculators/pm-kisan-eligibility-checker-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: 'EPF Calculator', href: '/calculators/epf-calculator/' },
  ],
};
export const PmKisanMissedInstallmentsCalculator = () => <GenericTool config={pmKisanMissedInstallments} />;

const goldPurityWeightConverter: ToolConfig = {
  accent: '#db2777',
  fields: [
    { key: 'weight', label: 'गहने का कुल वजन', min: 0.1, max: 1000, step: 0.1, default: 10, suffix: 'ग्राम' },
    { key: 'purity', label: 'शुद्धता (हॉलमार्क अंक)', min: 585, max: 999, step: 1, default: 916, type: 'select', options: [
      { label: '916 — 22K (91.6% शुद्ध)', value: 916 },
      { label: '750 — 18K (75% शुद्ध)', value: 750 },
      { label: '999 — 24K (99.9% शुद्ध)', value: 999 },
      { label: '585 — 14K (58.5% शुद्ध)', value: 585 },
    ] },
    { key: 'rate10', label: '24K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 122846, suffix: '₹', help: 'डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का 24K बंद भाव है; 22K ₹1,12,527 और 18K ₹92,135 था।' },
  ],
  compute: (v) => {
    const pure = (v.weight * v.purity) / 1000;
    const value = (pure * v.rate10) / 10;
    const reverse = v.weight / (v.purity / 1000);
    return {
      stats: [
        { label: 'शुद्ध 24K सोना', value: `${pure.toFixed(2)} ग्राम`, tone: '#db2777' },
        { label: 'शुद्ध सोने का मूल्य', value: inr(value) },
        { label: 'अन्य धातु का वजन', value: `${(v.weight - pure).toFixed(2)} ग्राम` },
        { label: 'इतना शुद्ध सोना पाने को गहना चाहिए', value: `${reverse.toFixed(2)} ग्राम` },
        { label: 'शुद्धता प्रतिशत', value: `${(v.purity / 10).toFixed(1)}%` },
        { label: 'प्रति ग्राम प्रभावी भाव', value: inr((v.rate10 / 10) * (v.purity / 1000)) },
      ],
      note: 'मूल्य सिर्फ शुद्ध ग्राम पर बनता है; मेकिंग और 3% GST ऊपर से जुड़ते हैं। खरीद पर BIS हॉलमार्क अंक और बिल की शुद्धता मिलाएं।',
    };
  },
  explainer: { heading: '916 मतलब 9.16 ग्राम शुद्ध', paragraphs: [
    '30 दिसंबर 2026 शाम को IBJA 24K भाव ₹1,22,846, 22K ₹1,12,527 और 18K ₹92,135 प्रति 10 ग्राम था। 10 ग्राम के 916 गहने में शुद्ध सोना 9.16 ग्राम होता है, मूल्य करीब ₹1,12,527।',
    'उल्टा हिसाब भी देखें: 10 ग्राम शुद्ध सोना चाहिए तो 22K में करीब 10.92 ग्राम का गहना लेना पड़ेगा। बेचते या exchange करते समय हिसाब शुद्ध ग्राम पर ही होता है।',
  ] },
  compare: [
    { label: 'Gold Old Exchange Calculator', href: '/calculators/gold-old-exchange-net-payable-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gram to Tola Converter', href: '/calculators/gram-to-tola-converter/' },
  ],
};
export const GoldPurityWeightConverterCalculator = () => <GenericTool config={goldPurityWeightConverter} />;

const silverBarBreakeven: ToolConfig = {
  accent: '#334155',
  fields: [
    { key: 'weight', label: 'बार का वजन', min: 10, max: 30000, step: 10, default: 1000, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'आज का भाव प्रति किलो (IBJA)', min: 50000, max: 400000, step: 10, default: 144230, suffix: '₹', help: 'डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का बंद भाव है।' },
    { key: 'premium', label: 'बार का प्रीमियम', min: 0, max: 30, step: 0.5, default: 2, suffix: '%', help: '2% सिर्फ assumption है, ब्रांड और वजन से बदलता है।' },
    { key: 'buybackCut', label: 'बायबैक कटौती (assumption)', min: 0, max: 10, step: 0.5, default: 1, suffix: '%', help: '1% सिर्फ assumption है; बेचने की शर्त पहले पूछ लें।' },
  ],
  compute: (v) => {
    const metal = (v.weight * v.rateKg) / 1000;
    const buyPrice = metal * (1 + v.premium / 100) * 1.03;
    const riseNeeded = ((1 + v.premium / 100) * 1.03) / (1 - v.buybackCut / 100) - 1;
    const breakevenRate = v.rateKg * (1 + riseNeeded);
    return {
      stats: [
        { label: 'मुनाफे के लिए जरूरी बढ़ोतरी', value: `${(riseNeeded * 100).toFixed(2)}%`, tone: '#334155' },
        { label: 'Breakeven भाव प्रति किलो', value: inr(breakevenRate) },
        { label: 'खरीद कीमत (प्रीमियम+GST समेत)', value: inr(buyPrice) },
        { label: 'धातु की मूल कीमत', value: inr(metal) },
        { label: 'शुरुआती अतिरिक्त लागत', value: inr(buyPrice - metal) },
        { label: 'आज बेचने पर अनुमानित बायबैक', value: inr(metal * (1 - v.buybackCut / 100)) },
      ],
      note: 'प्रीमियम और 3% GST बायबैक में वापस नहीं मिलते, इसलिए भाव को पहले यह लागत पार करनी पड़ती है। भाव बढ़ोतरी की कोई गारंटी नहीं है।',
    };
  },
  explainer: { heading: 'पहले लागत, फिर मुनाफा', paragraphs: [
    '30 दिसंबर 2026 शाम को IBJA चांदी भाव ₹1,44,230 प्रति किलो था। एक किलो बार पर 2% प्रीमियम (assumption) और 3% GST से खरीद कीमत करीब ₹1,51,528 बनेगी, यानी भाव से 5.06% ऊपर।',
    'बायबैक में 1% कटौती का assumption भी हो तो मुनाफे के लिए भाव करीब 6.12% बढ़कर ₹1,53,059 प्रति किलो पहुंचना होगा। छोटा बार लेने पर प्रति ग्राम प्रीमियम आमतौर पर ज्यादा पड़ता है।',
  ] },
  compare: [
    { label: 'Silver ETF Vs Coin Calculator', href: '/calculators/silver-etf-vs-coin-cost-calculator/' },
    { label: 'Silver Payal Price Calculator', href: '/calculators/silver-payal-price-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
  ],
};
export const SilverBarBreakevenRiseCalculator = () => <GenericTool config={silverBarBreakeven} />;

// 1 Jan 2027 batch
// 1 Jan 2027 batch — calculators. Figures: IBJA 31 Dec 2026 PM close
// (24K ₹1,23,272/10g, 22K ₹1,12,917/10g, silver ₹1,46,462/kg).
// DA current 63%; Jan 2027 ~68% estimate only (Nov AICPI-IW 157.5,
// announcement expected Mar/Apr 2027, arrears from January).
// 8th CPC fitment not announced — scenarios only. DA merger hypothetical,
// no announcement. PM Kisan ₹2,000/installment, 25th date not announced.

const goldBudgetGrams2027: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'budget', label: 'कुल बजट', min: 1000, max: 10000000, step: 500, default: 100000, suffix: '₹' },
    { key: 'rate', label: '22K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 112917, suffix: '₹', help: 'डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का 22K बंद भाव है।' },
    { key: 'making', label: 'मेकिंग चार्ज', min: 0, max: 40, step: 0.5, default: 12, suffix: '%', help: '12% सिर्फ assumption है, हर डिज़ाइन और दुकान पर अलग होता है।' },
  ],
  compute: (v) => {
    const perGram = v.rate / 10;
    const effectivePerGram = perGram * (1 + v.making / 100) * 1.03;
    const grams = v.budget / effectivePerGram;
    const gramsMetalOnly = v.budget / perGram;
    return {
      stats: [
        { label: 'बजट में आएगा सोना (मेकिंग + GST समेत)', value: grams.toFixed(2) + ' ग्राम', tone: '#b45309' },
        { label: 'सिर्फ धातु कीमत पर ग्राम', value: gramsMetalOnly.toFixed(2) + ' ग्राम' },
        { label: 'प्रति ग्राम असली लागत', value: inr(effectivePerGram) },
        { label: 'मेकिंग + GST में गया हिस्सा', value: inr(v.budget - grams * perGram) },
      ],
      note: 'मेकिंग चार्ज पहले पूछकर ग्राम का अंदाज़ा घर से लगाएं। बिल पर वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाएं। भाव खरीद वाले दिन का डालें।',
    };
  },
  explainer: { heading: 'एक लाख में एक ग्राम कहां गया', paragraphs: [
    '31 दिसंबर 2026 शाम को IBJA 22K भाव ₹1,12,917 प्रति 10 ग्राम था। सिर्फ धातु कीमत पर ₹1,00,000 में करीब 8.86 ग्राम सोना बनता है।',
    'लेकिन 12% मेकिंग (assumption) और 3% GST जुड़ते ही वही बजट करीब 7.68 ग्राम सोना देता है। मेकिंग जितनी कम, ग्राम उतने ज़्यादा।',
  ] },
  compare: [
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
    { label: 'Budget Calculator', href: '/calculators/budget-calculator/' },
  ],
};
export const GoldBudgetGrams2027Calculator = () => <GenericTool config={goldBudgetGrams2027} />;

const silverCoin100GramPremium: ToolConfig = {
  accent: '#475569',
  fields: [
    { key: 'weight', label: 'सिक्के का वजन', min: 1, max: 5000, step: 1, default: 100, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'चांदी का भाव प्रति किलो (IBJA)', min: 50000, max: 400000, step: 10, default: 146462, suffix: '₹', help: 'डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का बंद भाव है।' },
    { key: 'premium', label: 'दुकान का प्रीमियम', min: 0, max: 50, step: 0.5, default: 8, suffix: '%', help: '8% सिर्फ assumption है, हर दुकान और ब्रांड पर अलग होता है।' },
  ],
  compute: (v) => {
    const metal = (v.weight * v.rateKg) / 1000;
    const premiumAmt = (metal * v.premium) / 100;
    const gst = (metal + premiumAmt) * 0.03;
    const total = metal + premiumAmt + gst;
    const breakeven = (total / metal - 1) * 100;
    return {
      stats: [
        { label: 'सिक्के का कुल बिल (GST समेत)', value: inr(total), tone: '#475569' },
        { label: 'धातु की कीमत (भाव पर)', value: inr(metal) },
        { label: 'प्रीमियम', value: inr(premiumAmt) },
        { label: 'GST (3%)', value: inr(gst) },
        { label: 'भाव से ऊपर कुल अतिरिक्त', value: inr(total - metal) },
        { label: 'पैसा बराबर करने को भाव बढ़े', value: breakeven.toFixed(2) + '%' },
      ],
      note: 'बेचते समय कीमत धातु के वजन पर बनती है, प्रीमियम और GST वापस नहीं मिलता। शुद्धता और वापस खरीद की शर्त बिल पर लिखवाएं।',
    };
  },
  explainer: { heading: 'प्रीमियम ही मुनाफा खाता है', paragraphs: [
    '31 दिसंबर 2026 शाम को IBJA चांदी भाव ₹1,46,462 प्रति किलो था, यानी 100 ग्राम की धातु कीमत करीब ₹14,646।',
    '8% प्रीमियम (assumption) और 3% GST के साथ बिल करीब ₹16,292 बनता है। सिर्फ पैसा बराबर करने के लिए भाव को करीब 11.24% बढ़ना होगा।',
  ] },
  compare: [
    { label: 'Gold ETF vs Physical Calculator', href: '/calculators/gold-etf-vs-physical-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
  ],
};
export const SilverCoin100GramPremiumCalculator = () => <GenericTool config={silverCoin100GramPremium} />;

const daArrearsJanMar2027: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'basic', label: 'महीने का बेसिक पे', min: 10000, max: 300000, step: 100, default: 56100, suffix: '₹' },
    { key: 'oldDa', label: 'पुराना DA', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'अभी DA 63% चल रहा है।' },
    { key: 'newDa', label: 'नया DA (जनवरी 2027 अनुमान)', min: 0, max: 100, step: 1, default: 68, suffix: '%', help: '68% सिर्फ अनुमान है (Nov AICPI-IW 157.5), घोषणा Mar/Apr 2027 में अपेक्षित है।' },
    { key: 'months', label: 'एरियर्स के महीने', min: 1, max: 12, step: 1, default: 3, suffix: 'महीने' },
  ],
  compute: (v) => {
    const monthlyGain = (v.basic * (v.newDa - v.oldDa)) / 100;
    const arrears = monthlyGain * v.months;
    return {
      stats: [
        { label: 'कुल DA एरियर्स (अनुमान)', value: inr(arrears), tone: '#15803d' },
        { label: 'हर महीने का फायदा', value: inr(monthlyGain) },
        { label: 'पुराना DA (महीने का)', value: inr((v.basic * v.oldDa) / 100) },
        { label: 'नया DA (महीने का, अनुमान)', value: inr((v.basic * v.newDa) / 100) },
      ],
      note: 'नया DA 68% अनुमान है, घोषणा बाकी है। बढ़ोतरी जनवरी से लागू मानी जाती है, इसलिए घोषणा तक का अंतर एरियर्स बनता है। घोषणा के बाद असली प्रतिशत डालकर हिसाब ताज़ा करें।',
    };
  },
  explainer: { heading: 'घोषणा देर से, एरियर्स जनवरी से', paragraphs: [
    'अभी DA 63% है। नवंबर 2026 AICPI-IW 157.5 के आधार पर जनवरी 2027 से करीब 68% होने का अनुमान है, घोषणा मार्च-अप्रैल में अपेक्षित है।',
    '₹56,100 बेसिक पर 5% बढ़ोतरी से महीने का फायदा ₹2,805 और तीन महीने का एरियर्स करीब ₹8,415 बनता है।',
  ] },
  compare: [
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: '8th Pay Commission Calculator', href: '/calculators/8th-pay-commission-calculator/' },
  ],
};
export const DaArrearsJanuaryMarch2027Calculator = () => <GenericTool config={daArrearsJanMar2027} />;

const eighthPayLevelCompare: ToolConfig = {
  accent: '#1d4ed8',
  fields: [
    { key: 'basic', label: 'लेवल का वर्तमान बेसिक पे', min: 10000, max: 300000, step: 100, default: 56100, suffix: '₹', help: 'डिफॉल्ट Level 10 की शुरुआती बेसिक ₹56,100 है।' },
    { key: 'customFitment', label: 'अपना फिटमेंट scenario', min: 1, max: 4, step: 0.01, default: 2.28, suffix: 'x', help: 'फिटमेंट अभी घोषित नहीं हुआ है, ये सिर्फ scenario है।' },
  ],
  compute: (v) => {
    const scenarios = [1.92, 2.28, 2.57];
    return {
      stats: [
        { label: 'अपने फिटमेंट पर नई बेसिक (scenario)', value: inr(v.basic * v.customFitment), tone: '#1d4ed8' },
        ...scenarios.map((f) => ({ label: 'फिटमेंट ' + f + ' पर नई बेसिक (scenario)', value: inr(v.basic * f) })),
        { label: 'वर्तमान बेसिक', value: inr(v.basic) },
      ],
      note: 'फिटमेंट फैक्टर अभी घोषित नहीं हुआ है — ये अंक सिर्फ scenario हैं, पक्की सैलरी नहीं। DA आमतौर पर नई बेसिक में समाहित होता है, इसलिए कुल तनख्वाह की तुलना सावधानी से करें।',
    };
  },
  explainer: { heading: 'फिटमेंट ही नई बेसिक तय करता है', paragraphs: [
    'नई बेसिक = वर्तमान बेसिक × फिटमेंट फैक्टर। फिटमेंट अभी घोषित नहीं है, इसलिए यहां तीन scenario दिखाए गए हैं।',
    'Level 10 की ₹56,100 बेसिक पर फिटमेंट 1.92 पर करीब ₹1,07,712, 2.28 पर करीब ₹1,27,908 और 2.57 पर करीब ₹1,44,177 बनता है।',
  ] },
  compare: [
    { label: '8th Pay Commission Calculator', href: '/calculators/8th-pay-commission-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
  ],
};
export const EighthPayLevelSalaryCompareCalculator = () => <GenericTool config={eighthPayLevelCompare} />;

const pmKisanKhadBeejCoverage: ToolConfig = {
  accent: '#4d7c0f',
  fields: [
    { key: 'beej', label: 'बीज का खर्च', min: 0, max: 500000, step: 100, default: 6000, suffix: '₹', help: 'डिफॉल्ट सिर्फ उदाहरण है, हर फसल और इलाके में खर्च अलग होता है।' },
    { key: 'khad', label: 'खाद का खर्च', min: 0, max: 500000, step: 100, default: 4500, suffix: '₹', help: 'डिफॉल्ट सिर्फ उदाहरण है।' },
    { key: 'anya', label: 'अन्य खर्च (कीटनाशक, मजदूरी, सिंचाई)', min: 0, max: 500000, step: 100, default: 0, suffix: '₹' },
    { key: 'kist', label: 'PM Kisan एक किस्त', min: 0, max: 10000, step: 100, default: 2000, suffix: '₹', help: 'हर किस्त ₹2,000 की होती है, 25वीं किस्त की तारीख अभी घोषित नहीं है।' },
  ],
  compute: (v) => {
    const total = v.beej + v.khad + v.anya;
    const coverage = total > 0 ? (v.kist / total) * 100 : 0;
    return {
      stats: [
        { label: 'किस्त से cover होगा खर्च', value: coverage.toFixed(1) + '%', tone: '#4d7c0f' },
        { label: 'कुल खर्च', value: inr(total) },
        { label: 'किस्त के बाद बाकी इंतज़ाम', value: inr(Math.max(total - v.kist, 0)) },
        { label: 'इतना खर्च निकालने को किस्तें चाहिए', value: v.kist > 0 ? (total / v.kist).toFixed(2) : '—' },
      ],
      note: '25वीं किस्त की तारीख अभी घोषित नहीं है, किस्त के भरोसे बुवाई न रोकें। किस्त स्थिति और eKYC के लिए आधिकारिक PM-KISAN पोर्टल पर ही भरोसा करें।',
    };
  },
  explainer: { heading: 'किस्त सहारा है, पूरा खर्च नहीं', paragraphs: [
    'PM Kisan में हर किस्त ₹2,000 की होती है, साल में तीन किस्तें मिलती हैं। 25वीं किस्त की तारीख अभी घोषित नहीं है।',
    'बीज ₹6,000 और खाद ₹4,500 (उदाहरण) के कुल ₹10,500 खर्च में एक किस्त करीब 19% हिस्सा cover करती है, बाकी करीब ₹8,500 का इंतज़ाम अलग से करना होगा।',
  ] },
  compare: [
    { label: 'Budget Calculator', href: '/calculators/budget-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: 'Loan Calculator', href: '/calculators/loan-calculator/' },
  ],
};
export const PmKisanKhadBeejKharchaCoverageCalculator = () => <GenericTool config={pmKisanKhadBeejCoverage} />;

const goldLoanVsBechna: ToolConfig = {
  accent: '#c2410c',
  fields: [
    { key: 'weight', label: 'सोने का वजन', min: 0.1, max: 1000, step: 0.1, default: 20, suffix: 'ग्राम' },
    { key: 'rate', label: '22K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 112917, suffix: '₹', help: 'डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का 22K बंद भाव है।' },
    { key: 'loanPct', label: 'कीमत का loan प्रतिशत', min: 10, max: 90, step: 1, default: 75, suffix: '%', help: '75% सिर्फ assumption है, हर संस्था पर अलग होता है।' },
    { key: 'interest', label: 'सालाना ब्याज दर', min: 1, max: 36, step: 0.5, default: 12, suffix: '%', help: '12% सिर्फ assumption है, असली दर वही डालें जो आपको दी जा रही है।' },
    { key: 'months', label: 'Loan की अवधि', min: 1, max: 60, step: 1, default: 12, suffix: 'महीने' },
    { key: 'deduction', label: 'बेचने पर कटौती', min: 0, max: 30, step: 0.5, default: 2, suffix: '%', help: '2% सिर्फ assumption है, हर दुकान पर अलग होती है।' },
  ],
  compute: (v) => {
    const value = (v.weight * v.rate) / 10;
    const loan = (value * v.loanPct) / 100;
    const interestAmt = (loan * v.interest * v.months) / 1200;
    const sellProceeds = value * (1 - v.deduction / 100);
    return {
      stats: [
        { label: 'गिरवी पर मिलेगा loan', value: inr(loan), tone: '#c2410c' },
        { label: 'कुल चुकाना पड़ेगा (ब्याज समेत)', value: inr(loan + interestAmt) },
        { label: 'कुल ब्याज', value: inr(interestAmt) },
        { label: 'बेचने पर हाथ में आएगा', value: inr(sellProceeds) },
        { label: 'सोने की धातु कीमत', value: inr(value) },
      ],
      note: 'गिरवी में पैसा कम मिलता है लेकिन सोना बचा रहता है, बेचने में पैसा ज़्यादा लेकिन सोना जाता है। समय पर न चुकाने पर संस्था नियमों के तहत सोना नीलाम कर सकती है — शर्तें लिखित में समझें।',
    };
  },
  explainer: { heading: 'सोना बचाना है या पैसा ज़्यादा चाहिए', paragraphs: [
    '31 दिसंबर 2026 शाम को IBJA 22K भाव ₹1,12,917 प्रति 10 ग्राम था। 20 ग्राम सोने की धातु कीमत करीब ₹2,25,834 बनती है।',
    '75% loan (assumption) पर करीब ₹1,69,376 मिलेंगे और 12% ब्याज (assumption) पर एक साल में कुल करीब ₹1,89,701 चुकाकर सोना वापस मिलेगा। बेचने पर 2% कटौती (assumption) के बाद करीब ₹2,21,317 हाथ आएंगे, लेकिन सोना हमेशा के लिए जाएगा।',
  ] },
  compare: [
    { label: 'Gold Loan EMI Calculator', href: '/calculators/gold-loan-emi-calculator/' },
    { label: 'Loan Calculator', href: '/calculators/loan-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
  ],
};
export const GoldLoanVsBechnaCalculator = () => <GenericTool config={goldLoanVsBechna} />;

const silverJewelleryWastageMaking: ToolConfig = {
  accent: '#475569',
  fields: [
    { key: 'weight', label: 'गहने का वजन', min: 1, max: 5000, step: 1, default: 200, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'चांदी का भाव प्रति किलो (IBJA)', min: 50000, max: 400000, step: 10, default: 146462, suffix: '₹', help: 'डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का बंद भाव है।' },
    { key: 'wastage', label: 'Wastage', min: 0, max: 50, step: 0.5, default: 10, suffix: '%', help: '10% सिर्फ assumption है, हर दुकान पर अलग होता है।' },
    { key: 'making', label: 'मेकिंग चार्ज', min: 0, max: 60, step: 0.5, default: 15, suffix: '%', help: '15% सिर्फ assumption है, डिज़ाइन से बदलता है।' },
  ],
  compute: (v) => {
    const metal = (v.weight * v.rateKg) / 1000;
    const wastageAmt = (metal * v.wastage) / 100;
    const afterWastage = metal + wastageAmt;
    const makingAmt = (afterWastage * v.making) / 100;
    const gst = (afterWastage + makingAmt) * 0.03;
    const total = afterWastage + makingAmt + gst;
    return {
      stats: [
        { label: 'गहने का कुल बिल (GST समेत)', value: inr(total), tone: '#475569' },
        { label: 'धातु की कीमत', value: inr(metal) },
        { label: 'Wastage की रकम', value: inr(wastageAmt) },
        { label: 'मेकिंग चार्ज', value: inr(makingAmt) },
        { label: 'GST (3%)', value: inr(gst) },
        { label: 'भाव से ऊपर कुल अतिरिक्त', value: inr(total - metal) },
      ],
      note: 'बेचते समय कीमत धातु के वजन पर बनती है, wastage, मेकिंग और GST वापस नहीं मिलता। खरीद से पहले wastage और मेकिंग लिखित में पूछकर दो दुकानों की तुलना करें।',
    };
  },
  explainer: { heading: 'बिल भाव से ऊपर क्यों जाता है', paragraphs: [
    '31 दिसंबर 2026 शाम को IBJA चांदी भाव ₹1,46,462 प्रति किलो था। 200 ग्राम गहने की धातु कीमत करीब ₹29,292 बनती है।',
    '10% wastage और 15% मेकिंग (दोनों assumption) और 3% GST के बाद बिल करीब ₹38,167 बनता है — भाव वाली कीमत से करीब ₹8,875 ऊपर।',
  ] },
  compare: [
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Budget Calculator', href: '/calculators/budget-calculator/' },
  ],
};
export const SilverJewelleryWastageMakingCalculator = () => <GenericTool config={silverJewelleryWastageMaking} />;

const familyPensionDrGain2027: ToolConfig = {
  accent: '#9333ea',
  fields: [
    { key: 'pension', label: 'मूल family pension (DR से पहले)', min: 1000, max: 200000, step: 100, default: 18000, suffix: '₹', help: 'PPO या pension slip पर दर्ज मूल pension डालें, कुल मिली रकम नहीं।' },
    { key: 'oldDr', label: 'पुराना DR', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'अभी DR 63% चल रहा है।' },
    { key: 'newDr', label: 'नया DR (जनवरी 2027 अनुमान)', min: 0, max: 100, step: 1, default: 68, suffix: '%', help: '68% सिर्फ अनुमान है (Nov AICPI-IW 157.5), घोषणा Mar/Apr 2027 में अपेक्षित है।' },
    { key: 'months', label: 'एरियर्स के महीने', min: 1, max: 12, step: 1, default: 3, suffix: 'महीने' },
  ],
  compute: (v) => {
    const monthlyGain = (v.pension * (v.newDr - v.oldDr)) / 100;
    return {
      stats: [
        { label: 'हर महीने का फायदा (अनुमान)', value: inr(monthlyGain), tone: '#9333ea' },
        { label: 'साल भर का फायदा', value: inr(monthlyGain * 12) },
        { label: 'एरियर्स (अनुमान)', value: inr(monthlyGain * v.months) },
        { label: 'पुराना DR (महीने का)', value: inr((v.pension * v.oldDr) / 100) },
        { label: 'नया DR (महीने का, अनुमान)', value: inr((v.pension * v.newDr) / 100) },
      ],
      note: 'नया DR 68% अनुमान है, घोषणा बाकी है। असली रकम bank की pension slip पर ही पक्की होगी। घोषणा के बाद असली प्रतिशत डालकर हिसाब ताज़ा करें।',
    };
  },
  explainer: { heading: 'मूल pension fixed, बढ़ोतरी DR से', paragraphs: [
    'अभी DR 63% है। नवंबर 2026 AICPI-IW 157.5 के आधार पर जनवरी 2027 से करीब 68% होने का अनुमान है, घोषणा मार्च-अप्रैल में अपेक्षित है।',
    '₹18,000 मूल family pension पर महीने का फायदा ₹900, साल का करीब ₹10,800 और तीन महीने का एरियर्स करीब ₹2,700 बनता है।',
  ] },
  compare: [
    { label: 'Pension Calculator', href: '/calculators/pension-calculator/' },
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'Retirement Calculator', href: '/calculators/retirement-calculator/' },
  ],
};
export const FamilyPensionDrGain2027Calculator = () => <GenericTool config={familyPensionDrGain2027} />;

const daMergerBasicScenario: ToolConfig = {
  accent: '#ca8a04',
  fields: [
    { key: 'basic', label: 'वर्तमान बेसिक पे', min: 10000, max: 300000, step: 100, default: 44900, suffix: '₹' },
    { key: 'da', label: 'DA प्रतिशत', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'अभी DA 63% चल रहा है, जनवरी 2027 से करीब 68% अनुमान है।' },
    { key: 'hra', label: 'HRA दर', min: 0, max: 50, step: 1, default: 27, suffix: '%', help: 'अपने शहर के हिसाब से HRA प्रतिशत डालें।' },
  ],
  compute: (v) => {
    const daAmt = (v.basic * v.da) / 100;
    const newBasic = v.basic + daAmt;
    const oldHra = (v.basic * v.hra) / 100;
    const newHra = (newBasic * v.hra) / 100;
    return {
      stats: [
        { label: 'Merge के बाद काल्पनिक नई बेसिक', value: inr(newBasic), tone: '#ca8a04' },
        { label: 'DA की रकम (बेसिक में जुड़ेगी)', value: inr(daAmt) },
        { label: 'पुराना HRA (महीने का)', value: inr(oldHra) },
        { label: 'नई बेसिक पर HRA (scenario)', value: inr(newHra) },
        { label: 'HRA में संभावित अंतर', value: inr(newHra - oldHra) },
      ],
      note: 'DA merger की कोई आधिकारिक घोषणा नहीं हुई है — यह पूरी तरह काल्पनिक scenario है, सिर्फ समझने के लिए। असली फैसला सरकार और वेतन आयोग पर निर्भर है, अफवाह पर आर्थिक फैसला न लें।',
    };
  },
  explainer: { heading: 'Merge हुआ तो बेसिक कैसे दिखेगी', paragraphs: [
    'पहले साफ कर दें: DA merger की कोई घोषणा नहीं हुई है। यह सिर्फ काल्पनिक scenario है। अभी DA 63% है, जनवरी 2027 से करीब 68% अनुमान है।',
    '₹44,900 बेसिक पर 63% DA करीब ₹28,287 बनता है, merge पर काल्पनिक नई बेसिक करीब ₹73,187 होगी। 27% HRA पुरानी बेसिक पर करीब ₹12,123 और नई बेसिक पर करीब ₹19,760 बनेगा, अगर नियम वैसे ही रहें।',
  ] },
  compare: [
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: '8th Pay Commission Calculator', href: '/calculators/8th-pay-commission-calculator/' },
    { label: 'HRA Exemption Calculator', href: '/calculators/hra-exemption-calculator/' },
  ],
};
export const DaMergerBasicPayScenarioCalculator = () => <GenericTool config={daMergerBasicScenario} />;

const goldRateTargetDrop: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'currentRate', label: 'वर्तमान 22K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 112917, suffix: '₹', help: 'डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का 22K बंद भाव है।' },
    { key: 'targetRate', label: 'आपका target भाव प्रति 10 ग्राम', min: 10000, max: 300000, step: 100, default: 100000, suffix: '₹' },
    { key: 'weight', label: 'खरीदना है सोना', min: 0.1, max: 1000, step: 0.1, default: 20, suffix: 'ग्राम' },
  ],
  compute: (v) => {
    const nowCost = (v.weight * v.currentRate) / 10;
    const targetCost = (v.weight * v.targetRate) / 10;
    const saving = nowCost - targetCost;
    const dropPct = ((v.currentRate - v.targetRate) / v.currentRate) * 100;
    return {
      stats: [
        { label: 'Target भाव पर बचत', value: inr(saving), tone: '#b45309' },
        { label: 'आज के भाव पर धातु कीमत', value: inr(nowCost) },
        { label: 'Target भाव पर धातु कीमत', value: inr(targetCost) },
        { label: 'भाव में ज़रूरी गिरावट', value: dropPct.toFixed(2) + '%' },
      ],
      note: 'यह सिर्फ बचत का हिसाब है, भाव की भविष्यवाणी नहीं — भाव कब गिरेगा या बढ़ेगा, कोई पक्का नहीं बता सकता। मेकिंग और GST दोनों स्थितियों में अलग से लगेगा।',
    };
  },
  explainer: { heading: 'Target तय करो, इंतज़ार का हिसाब रखो', paragraphs: [
    '31 दिसंबर 2026 शाम को IBJA 22K भाव ₹1,12,917 प्रति 10 ग्राम था। 20 ग्राम सोने की धातु कीमत करीब ₹2,25,834 बनती है।',
    'Target भाव ₹1,00,000 प्रति 10 ग्राम पर वही सोना करीब ₹2,00,000 का पड़ेगा, यानी करीब ₹25,834 बचत, जिसके लिए भाव को करीब 11.44% गिरना होगा।',
  ] },
  compare: [
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'Gold ETF vs Physical Calculator', href: '/calculators/gold-etf-vs-physical-calculator/' },
    { label: 'Budget Calculator', href: '/calculators/budget-calculator/' },
  ],
};
export const GoldRateTargetDropCalculator = () => <GenericTool config={goldRateTargetDrop} />;

// 2 Jan 2027 batch
const shaadiSonaWeightBudget: ToolConfig = {
  accent: '#b45309',
  fields: [
    { key: 'haar', label: 'हार का वजन', min: 0, max: 500, step: 0.5, default: 20, suffix: 'ग्राम' },
    { key: 'chudi', label: 'चूड़ियों का वजन', min: 0, max: 500, step: 0.5, default: 20, suffix: 'ग्राम' },
    { key: 'anya', label: 'अंगूठी और अन्य गहने', min: 0, max: 500, step: 0.5, default: 10, suffix: 'ग्राम' },
    { key: 'rate', label: '22K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 113438, suffix: '₹', help: 'डिफॉल्ट IBJA 1 जनवरी 2027 शाम का 22K भाव है। 2 जनवरी शनिवार, नया भाव नहीं आया।' },
    { key: 'making', label: 'मेकिंग चार्ज', min: 0, max: 40, step: 0.5, default: 12, suffix: '%', help: '12% सिर्फ assumption है, हर डिज़ाइन और दुकान पर अलग होता है।' },
  ],
  compute: (v) => {
    const weight = v.haar + v.chudi + v.anya;
    const metal = (weight * v.rate) / 10;
    const total = metal * (1 + v.making / 100) * 1.03;
    return {
      stats: [
        { label: 'शादी के सोने का कुल बिल (GST समेत)', value: inr(total), tone: '#b45309' },
        { label: 'कुल वजन', value: weight.toFixed(1) + ' ग्राम' },
        { label: 'धातु की कीमत', value: inr(metal) },
        { label: 'मेकिंग और GST मिलाकर extra', value: inr(total - metal) },
        { label: 'प्रति ग्राम असली लागत', value: weight > 0 ? inr(total / weight) : '—' },
      ],
      note: 'बेचते समय कीमत सिर्फ धातु के वजन पर बनती है, मेकिंग और GST वापस नहीं मिलता। बिल में वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाएं।',
    };
  },
  explainer: { heading: 'वजन हिस्सों में लिखो, बजट साफ रहेगा', paragraphs: [
    '1 जनवरी 2027 शाम को IBJA 22K भाव ₹1,13,438 प्रति 10 ग्राम था, दिल्ली सराफा सोना ₹1,28,200 पर बंद हुआ।',
    'हार 20, चूड़ी 20 और अन्य 10 ग्राम, कुल 50 ग्राम की धातु करीब ₹5,67,190 की है। 12% मेकिंग (assumption) और 3% GST के साथ बिल करीब ₹6,54,310 बनेगा।',
  ] },
  compare: [
    { label: 'Gold Jewellery Bill Calculator', href: '/calculators/gold-jewellery-bill-calculator/' },
    { label: 'Gold Making Charges Calculator', href: '/calculators/gold-making-charges-calculator/' },
    { label: 'Gold Budget Grams 2027 Calculator', href: '/calculators/gold-budget-grams-2027-calculator/' },
  ],
};
export const ShaadiSonaWeightBudgetCalculator = () => <GenericTool config={shaadiSonaWeightBudget} />;

const chandiPayalJodi50gMaking: ToolConfig = {
  accent: '#475569',
  fields: [
    { key: 'weight', label: 'पायल जोड़ी का वजन', min: 1, max: 1000, step: 1, default: 50, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'चांदी का भाव प्रति किलो', min: 50000, max: 400000, step: 10, default: 147825, suffix: '₹', help: 'डिफॉल्ट IBJA 1 जनवरी 2027 शाम का भाव है। दिल्ली सराफा ₹1,56,000 पर बंद हुई थी।' },
    { key: 'makingPerGram', label: 'प्रति ग्राम मेकिंग', min: 0, max: 500, step: 1, default: 40, suffix: '₹/ग्राम', help: '₹40 सिर्फ assumption है, हर दुकान और डिज़ाइन पर अलग होता है।' },
  ],
  compute: (v) => {
    const metal = (v.weight * v.rateKg) / 1000;
    const making = v.weight * v.makingPerGram;
    const total = (metal + making) * 1.03;
    return {
      stats: [
        { label: 'पायल जोड़ी का कुल बिल (GST समेत)', value: inr(total), tone: '#475569' },
        { label: 'धातु की कीमत', value: inr(metal) },
        { label: 'मेकिंग चार्ज', value: inr(making) },
        { label: 'GST (3%)', value: inr(total - metal - making) },
        { label: 'भाव से ऊपर कुल extra', value: inr(total - metal) },
      ],
      note: 'बेचने पर कीमत धातु के वजन और उस दिन के भाव पर बनती है, मेकिंग और GST वापस नहीं मिलता। प्रति ग्राम मेकिंग लिखित में पूछकर दो दुकानों की तुलना करें।',
    };
  },
  explainer: { heading: 'पायल में मेकिंग ही असली अंतर है', paragraphs: [
    '1 जनवरी 2027 शाम को IBJA चांदी भाव ₹1,47,825 प्रति किलो था। 50 ग्राम जोड़ी की धातु करीब ₹7,391 की बनती है।',
    '₹40 प्रति ग्राम मेकिंग (assumption) यानी ₹2,000 और 3% GST के बाद बिल करीब ₹9,673 बनेगा, भाव वाली कीमत से करीब ₹2,282 ऊपर।',
  ] },
  compare: [
    { label: 'Silver Payal Price Calculator', href: '/calculators/silver-payal-price-calculator/' },
    { label: 'Silver Weight Price Calculator', href: '/calculators/silver-weight-price-calculator/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
  ],
};
export const ChandiPayalJodi50gMakingCalculator = () => <GenericTool config={chandiPayalJodi50gMaking} />;

const da68LevelWiseMonthlyGain: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'basic', label: 'आपका बेसिक पे', min: 10000, max: 300000, step: 100, default: 56100, suffix: '₹' },
    { key: 'oldDa', label: 'पुराना DA', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'अभी DA 63% चल रहा है।' },
    { key: 'newDa', label: 'नया DA (जनवरी 2027 अनुमान)', min: 0, max: 100, step: 1, default: 68, suffix: '%', help: '68% सिर्फ अनुमान है (Nov AICPI-IW 157.5), घोषणा बाकी है।' },
  ],
  compute: (v) => {
    const diff = v.newDa - v.oldDa;
    const levels = [
      { label: 'Level 1 (₹18,000 बेसिक)', basic: 18000 },
      { label: 'Level 5 (₹29,200 बेसिक)', basic: 29200 },
      { label: 'Level 7 (₹44,900 बेसिक)', basic: 44900 },
      { label: 'Level 10 (₹56,100 बेसिक)', basic: 56100 },
      { label: 'Level 12 (₹78,800 बेसिक)', basic: 78800 },
    ];
    const ownGain = (v.basic * diff) / 100;
    return {
      stats: [
        { label: 'आपका महीने का फायदा (अनुमान)', value: inr(ownGain), tone: '#15803d' },
        { label: 'आपका साल भर का फायदा', value: inr(ownGain * 12) },
        ...levels.map((l) => ({ label: l.label + ' महीने का फायदा', value: inr((l.basic * diff) / 100) })),
      ],
      note: 'नया DA 68% अनुमान है, घोषणा बाकी है। Level अंक शुरुआती बेसिक के उदाहरण हैं, आपकी बेसिक increment के साथ ज़्यादा हो सकती है। घोषणा के बाद असली प्रतिशत डालकर हिसाब ताज़ा करें।',
    };
  },
  explainer: { heading: 'बेसिक जितना ज़्यादा, फायदा उतना ज़्यादा', paragraphs: [
    'अभी DA 63% है। नवंबर 2026 AICPI-IW 157.5 के आधार पर जनवरी 2027 से करीब 68% होने का अनुमान है, घोषणा अभी बाकी है।',
    '5% बढ़ोतरी पर Level 1 की ₹18,000 बेसिक पर करीब ₹900, Level 7 की ₹44,900 पर करीब ₹2,245 और Level 12 की ₹78,800 पर करीब ₹3,940 महीना बढ़ेगा।',
  ] },
  compare: [
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
    { label: 'Salary Calculator', href: '/calculators/salary-calculator/' },
    { label: '8th Pay Commission Calculator', href: '/calculators/8th-pay-commission-calculator/' },
  ],
};
export const Da68LevelWiseMonthlyGainCalculator = () => <GenericTool config={da68LevelWiseMonthlyGain} />;

const eighthPayPensionFitment: ToolConfig = {
  accent: '#9333ea',
  fields: [
    { key: 'pension', label: 'मूल pension (DR से पहले)', min: 1000, max: 300000, step: 100, default: 30000, suffix: '₹', help: 'PPO पर दर्ज मूल pension डालें, कुल मिली रकम नहीं।' },
    { key: 'dr', label: 'आज का DR', min: 0, max: 100, step: 1, default: 63, suffix: '%', help: 'अभी DR 63% चल रहा है।' },
    { key: 'customFitment', label: 'अपना फिटमेंट scenario', min: 1, max: 4, step: 0.01, default: 2.28, suffix: 'x', help: 'फिटमेंट अभी घोषित नहीं हुआ है, ये सिर्फ scenario है।' },
  ],
  compute: (v) => {
    const scenarios = [1.92, 2.28, 2.57];
    return {
      stats: [
        { label: 'अपने फिटमेंट पर नई मूल pension (scenario)', value: inr(v.pension * v.customFitment), tone: '#9333ea' },
        ...scenarios.map((f) => ({ label: 'फिटमेंट ' + f + ' पर नई मूल pension (scenario)', value: inr(v.pension * f) })),
        { label: 'आज DR समेत कुल pension', value: inr(v.pension * (1 + v.dr / 100)) },
      ],
      note: 'फिटमेंट फैक्टर अभी घोषित नहीं हुआ है, ये अंक सिर्फ scenario हैं। नई व्यवस्था में DR आमतौर पर नई मूल pension में समाहित होकर नए सिरे से शुरू होता है, इसलिए तुलना सावधानी से करें।',
    };
  },
  explainer: { heading: 'Pension का अंक फिटमेंट से तय होगा', paragraphs: [
    'फिटमेंट अभी घोषित नहीं है, इसलिए यहां तीन scenario दिखाए गए हैं, कोई वादा नहीं।',
    '₹30,000 मूल pension पर आज 63% DR के साथ करीब ₹48,900 मिलते हैं। फिटमेंट 2.28 के scenario में नई मूल pension करीब ₹68,400 बन सकती है।',
  ] },
  compare: [
    { label: 'Pension Calculator', href: '/calculators/pension-calculator/' },
    { label: '8th Pay Commission Calculator', href: '/calculators/8th-pay-commission-calculator/' },
    { label: 'Retirement Calculator', href: '/calculators/retirement-calculator/' },
  ],
};
export const EighthPayPensionFitmentCalculator = () => <GenericTool config={eighthPayPensionFitment} />;

const pmKisan5SaalBenefitVsKharcha: ToolConfig = {
  accent: '#4d7c0f',
  fields: [
    { key: 'years', label: 'कितने साल का हिसाब', min: 1, max: 30, step: 1, default: 5, suffix: 'साल' },
    { key: 'annualKharcha', label: 'साल का खेती खर्च', min: 0, max: 2000000, step: 500, default: 45000, suffix: '₹', help: 'डिफॉल्ट सिर्फ उदाहरण है, हर फसल और इलाके में खर्च अलग होता है।' },
    { key: 'annualBenefit', label: 'PM Kisan सालाना सहायता', min: 0, max: 50000, step: 500, default: 6000, suffix: '₹', help: 'तीन किस्तों में ₹2,000 करके कुल ₹6,000 साल। 25वीं किस्त की तारीख घोषित नहीं है।' },
  ],
  compute: (v) => {
    const benefit = v.years * v.annualBenefit;
    const kharcha = v.years * v.annualKharcha;
    return {
      stats: [
        { label: 'कुल PM Kisan सहायता', value: inr(benefit), tone: '#4d7c0f' },
        { label: 'कुल खेती खर्च', value: inr(kharcha) },
        { label: 'सहायता खर्च का हिस्सा', value: kharcha > 0 ? ((benefit / kharcha) * 100).toFixed(1) + '%' : '—' },
        { label: 'बाकी इंतज़ाम करना होगा', value: inr(Math.max(kharcha - benefit, 0)) },
      ],
      note: '25वीं किस्त की तारीख अभी घोषित नहीं है। eKYC और भूमि रिकॉर्ड सही रखने से किस्त रुकने का खतरा घटता है, स्थिति आधिकारिक PM-KISAN पोर्टल पर जांचें।',
    };
  },
  explainer: { heading: 'सहायता सहारा है, पूरा खर्च नहीं', paragraphs: [
    'PM Kisan में साल में तीन किस्तों में कुल ₹6,000 मिलते हैं, 5 साल में कुल ₹30,000 बनते हैं।',
    'साल का खर्च ₹45,000 (उदाहरण) मानें तो 5 साल का खर्च करीब ₹2,25,000 होगा और सहायता उसका करीब 13.3% हिस्सा बनेगी।',
  ] },
  compare: [
    { label: 'PM Kisan Benefit Year Tracker', href: '/calculators/pm-kisan-benefit-year-tracker-calculator/' },
    { label: 'PM Kisan 25vi Kist Amount Calculator', href: '/calculators/pm-kisan-25vi-kist-amount-calculator/' },
    { label: 'Budget Calculator', href: '/calculators/budget-calculator/' },
  ],
};
export const PmKisan5SaalBenefitVsKharchaCalculator = () => <GenericTool config={pmKisan5SaalBenefitVsKharcha} />;

const goldLoanByaajVsWapasKharidna: ToolConfig = {
  accent: '#c2410c',
  fields: [
    { key: 'weight', label: 'सोने का वजन', min: 0.1, max: 1000, step: 0.1, default: 20, suffix: 'ग्राम' },
    { key: 'rate', label: '22K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 113438, suffix: '₹', help: 'डिफॉल्ट IBJA 1 जनवरी 2027 शाम का 22K भाव है।' },
    { key: 'deduction', label: 'बेचने पर कटौती', min: 0, max: 30, step: 0.5, default: 2, suffix: '%', help: '2% सिर्फ assumption है, हर दुकान पर अलग होती है।' },
    { key: 'making', label: 'वापस खरीदने पर मेकिंग', min: 0, max: 40, step: 0.5, default: 12, suffix: '%', help: '12% सिर्फ assumption है।' },
    { key: 'loanPct', label: 'कीमत का loan प्रतिशत', min: 10, max: 90, step: 1, default: 75, suffix: '%', help: '75% सिर्फ assumption है, संस्था तय करती है।' },
    { key: 'interest', label: 'सालाना ब्याज दर', min: 1, max: 36, step: 0.5, default: 12, suffix: '%', help: '12% सिर्फ assumption है।' },
    { key: 'months', label: 'Loan की अवधि', min: 1, max: 60, step: 1, default: 6, suffix: 'महीने' },
  ],
  compute: (v) => {
    const value = (v.weight * v.rate) / 10;
    const sellProceeds = value * (1 - v.deduction / 100);
    const rebuy = value * (1 + v.making / 100) * 1.03;
    const loan = (value * v.loanPct) / 100;
    const interestAmt = (loan * v.interest * v.months) / 1200;
    return {
      stats: [
        { label: 'बेचकर वापस खरीदने का कुल नुकसान', value: inr(rebuy - sellProceeds), tone: '#c2410c' },
        { label: 'Gold loan का कुल ब्याज', value: inr(interestAmt) },
        { label: 'बेचने पर हाथ में आएगा', value: inr(sellProceeds) },
        { label: 'वही सोना वापस खरीदने में लगेगा', value: inr(rebuy) },
        { label: 'गिरवी पर मिलेगा loan', value: inr(loan) },
      ],
      note: 'Loan में पैसा कम मिलता है लेकिन सोना बचा रहता है। चुकाने की पक्की योजना न हो तो ब्याज बढ़ेगा और सोना नीलामी के खतरे में पड़ सकता है, शर्तें लिखित में समझें।',
    };
  },
  explainer: { heading: 'बेचना आसान, वापस खरीदना महंगा', paragraphs: [
    '1 जनवरी 2027 शाम को IBJA 22K भाव ₹1,13,438 प्रति 10 ग्राम था। 20 ग्राम सोने की धातु कीमत करीब ₹2,26,876 बनती है।',
    'बेचकर वापस खरीदने का नुकसान करीब ₹39,386 बनता है, जबकि 75% loan पर 6 महीने का ब्याज करीब ₹10,209 है। कटौती, मेकिंग, loan प्रतिशत और ब्याज सब assumption हैं।',
  ] },
  compare: [
    { label: 'Gold Loan EMI Calculator', href: '/calculators/gold-loan-emi-calculator/' },
    { label: 'Gold Loan vs Bechna Calculator', href: '/calculators/gold-loan-vs-bechna-calculator/' },
    { label: 'Loan Calculator', href: '/calculators/loan-calculator/' },
  ],
};
export const GoldLoanByaajVsWapasKharidnaCalculator = () => <GenericTool config={goldLoanByaajVsWapasKharidna} />;

const chandiBartanExchangeMeltingLoss: ToolConfig = {
  accent: '#475569',
  fields: [
    { key: 'oldWeight', label: 'पुराने बर्तनों का वजन', min: 1, max: 10000, step: 10, default: 500, suffix: 'ग्राम' },
    { key: 'rateKg', label: 'चांदी का भाव प्रति किलो', min: 50000, max: 400000, step: 10, default: 147825, suffix: '₹', help: 'डिफॉल्ट IBJA 1 जनवरी 2027 शाम का भाव है। दिल्ली सराफा ₹1,56,000 पर बंद हुई थी।' },
    { key: 'meltingLoss', label: 'Melting loss कटौती', min: 0, max: 40, step: 0.5, default: 8, suffix: '%', help: '8% सिर्फ assumption है, हर दुकान पर अलग होती है।' },
    { key: 'newWeight', label: 'नए बर्तनों का वजन', min: 1, max: 10000, step: 10, default: 500, suffix: 'ग्राम' },
    { key: 'making', label: 'नए बर्तन की मेकिंग', min: 0, max: 40, step: 0.5, default: 10, suffix: '%', help: '10% सिर्फ assumption है।' },
  ],
  compute: (v) => {
    const oldValue = (v.oldWeight * v.rateKg) / 1000;
    const lossAmt = (oldValue * v.meltingLoss) / 100;
    const credit = oldValue - lossAmt;
    const newBill = ((v.newWeight * v.rateKg) / 1000) * (1 + v.making / 100) * 1.03;
    return {
      stats: [
        { label: 'Exchange में ऊपर से देना पड़ेगा', value: inr(newBill - credit), tone: '#475569' },
        { label: 'पुराने बर्तनों का credit', value: inr(credit) },
        { label: 'Melting loss में कटा', value: inr(lossAmt) },
        { label: 'नए बर्तनों का बिल (GST समेत)', value: inr(newBill) },
        { label: 'पुरानी धातु की भाव कीमत', value: inr(oldValue) },
      ],
      note: 'Exchange से पहले दो दुकानों से कटौती पूछें और पुराने बर्तन की शुद्धता की जांच करवाकर ही सौदा करें। कटौती और मेकिंग assumption हैं।',
    };
  },
  explainer: { heading: 'कटौती ही exchange का असली खर्च है', paragraphs: [
    '1 जनवरी 2027 शाम को IBJA चांदी भाव ₹1,47,825 प्रति किलो था। 500 ग्राम पुराने बर्तनों की धातु कीमत करीब ₹73,913 बनती है।',
    '8% melting loss (assumption) से करीब ₹5,913 कटकर credit करीब ₹68,000 मिलेगा और उतने ही नए बर्तनों के साथ ऊपर से करीब ₹15,743 देने पड़ेंगे।',
  ] },
  compare: [
    { label: 'Silver Weight Price Calculator', href: '/calculators/silver-weight-price-calculator/' },
    { label: 'Silver Jewellery Wastage Making Calculator', href: '/calculators/silver-jewellery-wastage-making-calculator/' },
    { label: 'GST Calculator', href: '/calculators/gst-calculator/' },
  ],
};
export const ChandiBartanExchangeMeltingLossCalculator = () => <GenericTool config={chandiBartanExchangeMeltingLoss} />;

const daArrearsTaxSlabAsar: ToolConfig = {
  accent: '#b91c1c',
  fields: [
    { key: 'arrears', label: 'Arrears की कुल रकम', min: 0, max: 2000000, step: 100, default: 8415, suffix: '₹', help: 'डिफॉल्ट उदाहरण है: ₹56,100 बेसिक पर तीन महीने का अनुमानित arrears।' },
    { key: 'slab', label: 'आपका marginal tax slab', min: 0, max: 45, step: 1, default: 20, suffix: '%', help: 'अपनी आय के ऊपरी हिस्से की दर डालें, cess समेत हो तो वही दर भरें। 20% सिर्फ उदाहरण है।' },
  ],
  compute: (v) => {
    const tax = (v.arrears * v.slab) / 100;
    return {
      stats: [
        { label: 'Arrears के बाद हाथ में बचेगा', value: inr(v.arrears - tax), tone: '#b91c1c' },
        { label: 'Arrears पर tax', value: inr(tax) },
        { label: 'कुल arrears', value: inr(v.arrears) },
        { label: '10% slab पर tax (तुलना)', value: inr(v.arrears * 0.1) },
        { label: '30% slab पर tax (तुलना)', value: inr(v.arrears * 0.3) },
      ],
      note: 'Arrears salary की आय में जुड़ता है और जिस साल मिलता है उस साल slab से tax बनता है। पुराने सालों के arrears पर relief के लिए Form 10E जैसी प्रक्रिया हो सकती है, CA से पुष्टि करें।',
    };
  },
  explainer: { heading: 'एक ही arrears, slab से अलग tax', paragraphs: [
    'अभी DA 63% है और जनवरी 2027 से करीब 68% होने का अनुमान है, घोषणा बाकी है। ₹56,100 बेसिक पर तीन महीने का arrears करीब ₹8,415 बनता है।',
    '20% slab (उदाहरण) पर tax करीब ₹1,683 और हाथ में करीब ₹6,732 बचेंगे। Slab 10% हो तो tax करीब ₹842, 30% हो तो करीब ₹2,525 होगा।',
  ] },
  compare: [
    { label: 'Income Tax Calculator', href: '/calculators/income-tax-calculator/' },
    { label: 'Salary Arrears Tax Relief 89 Calculator', href: '/calculators/salary-arrears-tax-relief-89-calculator/' },
    { label: 'DA Arrears Calculator', href: '/calculators/da-arrears-calculator/' },
  ],
};
export const DaArrearsTaxSlabAsarCalculator = () => <GenericTool config={daArrearsTaxSlabAsar} />;

const goldSipTargetGramsMonths: ToolConfig = {
  accent: '#a16207',
  fields: [
    { key: 'monthly', label: 'हर महीने की बचत', min: 100, max: 500000, step: 100, default: 5000, suffix: '₹' },
    { key: 'rate', label: '22K भाव प्रति 10 ग्राम', min: 50000, max: 300000, step: 1, default: 113438, suffix: '₹', help: 'डिफॉल्ट IBJA 1 जनवरी 2027 शाम का 22K भाव है।' },
    { key: 'targetGrams', label: 'Target सोना', min: 0.5, max: 1000, step: 0.5, default: 10, suffix: 'ग्राम' },
  ],
  compute: (v) => {
    const gramsPerMonth = v.monthly / (v.rate / 10);
    const months = gramsPerMonth > 0 ? Math.ceil(v.targetGrams / gramsPerMonth) : 0;
    return {
      stats: [
        { label: 'Target पूरा होने में महीने', value: months + ' महीने', tone: '#a16207' },
        { label: 'हर महीने बनने वाला सोना', value: gramsPerMonth.toFixed(2) + ' ग्राम' },
        { label: 'कुल जमा रकम', value: inr(v.monthly * months) },
        { label: 'Target की धातु कीमत (आज के भाव पर)', value: inr((v.targetGrams * v.rate) / 10) },
      ],
      note: 'यह हिसाब भाव स्थिर मानकर है। भाव बढ़ा तो ग्राम कम बनेंगे और समय ज़्यादा लगेगा। गहना लेते समय मेकिंग और GST अलग से लगेगा। यह बचत योजना का हिसाब है, निवेश की सलाह नहीं।',
    };
  },
  explainer: { heading: 'छोटी बचत, तय target', paragraphs: [
    '1 जनवरी 2027 शाम को IBJA 22K भाव ₹1,13,438 प्रति 10 ग्राम था, यानी एक ग्राम करीब ₹11,344 का।',
    'हर महीने ₹5,000 बचाने से महीने में करीब 0.44 ग्राम बनता है और 10 ग्राम का target करीब 23 महीनों में पूरा होगा, भाव स्थिर मानकर।',
  ] },
  compare: [
    { label: 'Gold Monthly SIP Grams Calculator', href: '/calculators/gold-monthly-sip-grams-calculator/' },
    { label: 'Gold Investment Calculator', href: '/calculators/gold-investment-calculator/' },
    { label: 'SIP Calculator', href: '/calculators/sip-calculator/' },
  ],
};
export const GoldSipTargetGramsMonthsCalculator = () => <GenericTool config={goldSipTargetGramsMonths} />;

const pmKisanKistKccByaajBachat: ToolConfig = {
  accent: '#15803d',
  fields: [
    { key: 'loan', label: 'KCC बकाया loan', min: 0, max: 5000000, step: 1000, default: 100000, suffix: '₹', help: 'डिफॉल्ट सिर्फ उदाहरण है।' },
    { key: 'rate', label: 'ब्याज दर', min: 0, max: 30, step: 0.5, default: 7, suffix: '%', help: '7% उदाहरण है। समय पर चुकाने पर छूट से प्रभावी दर 4% तक बैठ सकती है, bank से पुष्टि करें।' },
    { key: 'kistAmount', label: 'Loan में जमा की जाने वाली रकम', min: 0, max: 500000, step: 500, default: 6000, suffix: '₹', help: 'डिफॉल्ट साल की तीन किस्तें, कुल ₹6,000 है। 25वीं किस्त की तारीख घोषित नहीं है।' },
    { key: 'monthsEarly', label: 'देय तारीख से कितने महीने पहले जमा', min: 0, max: 24, step: 1, default: 6, suffix: 'महीने' },
  ],
  compute: (v) => {
    const saving = (v.kistAmount * v.rate * v.monthsEarly) / 1200;
    const saving4 = (v.kistAmount * 4 * v.monthsEarly) / 1200;
    return {
      stats: [
        { label: 'ब्याज बचत (आपकी दर पर)', value: inr(saving), tone: '#15803d' },
        { label: '4% प्रभावी दर पर बचत (तुलना)', value: inr(saving4) },
        { label: 'जमा के बाद बकाया loan', value: inr(Math.max(v.loan - v.kistAmount, 0)) },
        { label: 'जमा की जाने वाली रकम', value: inr(v.kistAmount) },
      ],
      note: 'असली बचत bank की ब्याज गणना विधि और समय पर भुगतान की शर्तों से तय होगी, bank से पुष्टि करें। 25वीं किस्त की तारीख अभी घोषित नहीं है।',
    };
  },
  explainer: { heading: 'किस्त खर्च में नहीं, loan में लगाओ', paragraphs: [
    'PM Kisan में हर किस्त ₹2,000 की होती है, साल में कुल ₹6,000 मिलते हैं। 25वीं किस्त की तारीख अभी घोषित नहीं है।',
    'साल की ₹6,000 किस्तें देय तारीख से औसतन 6 महीने पहले जमा करने पर 7% दर से करीब ₹210 और 4% प्रभावी दर से करीब ₹120 ब्याज बचता है।',
  ] },
  compare: [
    { label: 'Kisan Credit Card Interest Subvention Calculator', href: '/calculators/kisan-credit-card-interest-subvention-calculator/' },
    { label: 'Loan Calculator', href: '/calculators/loan-calculator/' },
    { label: 'PM Kisan 25vi Kist Amount Calculator', href: '/calculators/pm-kisan-25vi-kist-amount-calculator/' },
  ],
};
export const PmKisanKistKccByaajBachatCalculator = () => <GenericTool config={pmKisanKistKccByaajBachat} />;
