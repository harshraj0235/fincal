// Function to get all calculators in a flat array
export const getAllCalculators = (): Array<{ id: string; name: string; category: string; keywords: string[] }> => {
  return calculatorCategories.flatMap(category =>
    category.calculators.map(calculator => ({
      id: calculator.id,
      name: calculator.name,
      category: category.name,
      keywords: calculator.keywords
    }))
  );
};

// Function to get a calculator by ID
export const getCalculatorById = (id: string): Calculator | undefined => {
  for (const category of calculatorCategories) {
    const calculator = category.calculators.find(calc => calc.id === id);
    if (calculator) return calculator;
  }
  return undefined;
};

export interface CalculatorFAQ {
  question: string;
  answer: string;
}

export interface CalculatorExample {
  scenario: string;
  inputs: { label: string; value: string }[];
  result: string;
  explanation: string;
}

export interface RelatedCalculator {
  name: string;
  url: string;
  description?: string;
}

export interface CalculatorInfo {
  title: string;
  description: string;
  benefits: string[];
  howToSteps: { step: string; details: string }[];
  examples: CalculatorExample[];
  tips: string[];
  mistakes: string[];
  faqs?: CalculatorFAQ[];
  relatedCalculators?: RelatedCalculator[];
}

export interface Calculator {
  id: string;
  url?: string;
  name: string;
  description: string;
  keywords: string[];
  category: string;
  info?: string[] | CalculatorInfo;
  faqs?: CalculatorFAQ[];
  relatedCalculators?: string[];
  isPopular?: boolean;
  // --- New SEO Checklist Fields ---
  primaryKeyword?: string;
  hinglishTitle?: string;
  /** Search-result title when it should differ from the on-page name. */
  seoTitle?: string;
  searchIntent?: 'informational' | 'transactional' | 'tool';
  introduction?: string;
  howToSteps?: { step: string; description: string }[];
  authorName?: string;
  reviewerName?: string;
  lastUpdated?: string;
  methodology?: string;
}

export interface CalculatorCategory {
  id: string;
  url?: string;
  name: string;
  description: string;
  calculators: Calculator[];
}

const rawCalculatorCategories: CalculatorCategory[] = [
  // Loan Calculators
  {
    id: 'loan-calculators',
    name: 'Loan Calculators',
    description: 'Calculate EMIs, compare loans, and plan your borrowing with our comprehensive loan calculators',
    calculators: [
      {"id": "gold-loan-ltv-2026-calculator", "name": "Gold Loan LTV 2026 Calculator", "seoTitle": "Gold Loan LTV Calculator 2026 - Sone Par Kitna Loan Milega RBI Niyam | MoneyCal", "hinglishTitle": "सोना गिरवी रखकर कितना लोन मिलेगा? RBI के नए LTV नियम 85%, 80%, 75% का हिसाब", "description": "RBI के नए tiered LTV नियमों से जानें आपके सोने पर अधिकतम कितना गोल्ड लोन मिलेगा — ₹2.5 लाख तक 85%, ₹5 लाख तक 80%, उससे ऊपर 75%।", "keywords": ["gold loan ltv calculator", "sone par kitna loan", "rbi gold loan naye niyam", "gold loan 85 percent ltv", "gold loan eligibility hindi", "sona girvi loan", "gold loan margin"], "category": "Loan Calculators", "primaryKeyword": "gold loan ltv calculator", "introduction": "गोल्ड लोन में सबसे पहला सवाल यही होता है — मेरे सोने पर कितना लोन मिलेगा? पहले जवाब सीधा था: सोने के मूल्य का अधिकतम 75%। RBI के 6 जून 2025 के निर्देशों (Lending Against Gold and Silver Collateral Directions) के बाद यह सीमा स्तरित (tiered) हो गई है और सभी बैंकों व NBFC को 1 अप्रैल 2026 तक इसे अपनाना था। 27 दिसंबर 2026 की स्थिति में व्यक्तिगत जरूरत (consumption) के गोल्ड लोन पर सीमा इस प्रकार है: कुल लोन ₹2.5 लाख तक हो तो सोने के मूल्य का 85%, ₹2.5 लाख से ₹5 लाख तक हो तो 80%, और ₹5 लाख से ऊपर हो तो 75%।\n\nयहां एक बारीक बात समझना जरूरी है — LTV की श्रेणी सोने के मूल्य से नहीं, लोन की रकम से तय होती है, और यह सीमा एक उधारकर्ता के कुल consumption गोल्ड लोन पर लागू होती है। यानी कई छोटे-छोटे लोन लेकर हर बार 85% की सीमा का फायदा नहीं उठाया जा सकता। उदाहरण: सोना ₹2 लाख का है तो 85% से ₹1,70,000 तक मिल सकता है। सोना ₹5 लाख का है तो लोन ₹5 लाख की श्रेणी में आएगा, इसलिए 80% से अधिकतम ₹4,00,000। सोना ₹10 लाख का हो तो 75% से ₹7,50,000 तक।\n\nबुलेट लोन (अंत में एक साथ भुगतान) में LTV सीमा सिर्फ मूलधन पर नहीं, ब्याज समेत कुल देय रकम पर लागू होती है — इसलिए हाथ में मिलने वाली रकम सीमा से कुछ कम रखी जाती है ताकि ब्याज जुड़ने के बाद भी अनुपात सीमा के भीतर रहे। सोने का मूल्यांकन शुद्धता (कैरेट) और उस दिन के भाव से होता है, पत्थर व अन्य धातु का वजन घटा दिया जाता है, इसलिए दुकानदार की बताई कीमत और बैंक के मूल्यांकन में फर्क आ सकता है। ₹2.5 लाख से ऊपर के लोन पर ऋणदाता को आपकी चुकाने की क्षमता का विस्तृत आकलन भी करना होता है।\n\nयह कैलकुलेटर सोने का वजन, शुद्धता और भाव लेकर मूल्य निकालता है और सही LTV श्रेणी से अधिकतम लोन व आपकी मार्जिन (अपनी जेब से रखनी पड़ने वाली हिस्सेदारी) दिखाता है। व्यवसाय या खेती जैसे आय-उत्पादक उद्देश्यों के गोल्ड लोन पर LTV ऋणदाता की अपनी नीति से तय होता है, वहां यह सीमा लागू नहीं होती। लोन लेने से पहले ब्याज दर, प्रोसेसिंग शुल्क और नीलामी व सोना वापसी की शर्तें लिखित में जरूर लें।", "howToSteps": [{"step": "सोने का वजन और शुद्धता डालें", "description": "गहनों का वजन ग्राम में और कैरेट (22K/18K आदि) भरें; पत्थर का वजन अलग से घटाएं।"}, {"step": "आज का सोने का भाव डालें", "description": "प्रति ग्राम भाव भरें — बैंक मूल्यांकन इसी आधार पर करता है।"}, {"step": "लोन का उद्देश्य चुनें", "description": "व्यक्तिगत जरूरत के लोन पर RBI की tiered LTV सीमा लागू होती है।"}, {"step": "अधिकतम लोन देखें", "description": "सही LTV श्रेणी से अधिकतम लोन और मार्जिन की रकम दिखेगी।"}], "faqs": [{"question": "गोल्ड लोन पर अब कितना प्रतिशत मिलता है?", "answer": "व्यक्तिगत जरूरत के लोन पर: कुल लोन ₹2.5 लाख तक हो तो सोने के मूल्य का 85%, ₹2.5–5 लाख पर 80% और ₹5 लाख से ऊपर 75%। यह RBI निर्देश 1 अप्रैल 2026 से सभी बैंकों व NBFC पर लागू हैं।"}, {"question": "LTV श्रेणी सोने के मूल्य से तय होती है या लोन से?", "answer": "लोन की रकम से, और वह भी एक उधारकर्ता के कुल consumption गोल्ड लोन पर। कई छोटे लोन लेकर 85% सीमा का बार-बार फायदा नहीं लिया जा सकता।"}, {"question": "बुलेट लोन में हाथ में रकम कम क्यों मिलती है?", "answer": "क्योंकि LTV सीमा ब्याज समेत कुल देय रकम पर लागू होती है, इसलिए मूलधन इतना रखा जाता है कि ब्याज जुड़ने के बाद भी अनुपात सीमा में रहे।"}, {"question": "सोने का मूल्यांकन कैसे होता है?", "answer": "शुद्धता (कैरेट) जांचकर शुद्ध सोने के वजन को उस दिन के भाव से गुणा किया जाता है; पत्थर और अन्य धातुओं का वजन मूल्य में नहीं गिना जाता।"}, {"question": "व्यवसाय के लिए गोल्ड लोन पर भी यही सीमा है?", "answer": "नहीं। आय-उत्पादक उद्देश्यों (व्यवसाय, खेती) के गोल्ड लोन पर अधिकतम LTV ऋणदाता की अपनी नीति से तय होता है।"}], "relatedCalculators": ["gold-loan-emi-calculator", "loan-calculator", "gold-investment-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "सोने का मूल्य = शुद्ध वजन (ग्राम) × प्रति ग्राम भाव × शुद्धता अनुपात। LTV श्रेणी लोन रकम से: ≤₹2.5 लाख → 85%, ₹2.5–5 लाख → 80%, >₹5 लाख → 75%। अधिकतम लोन वह सबसे बड़ी रकम है जो अपने LTV प्रतिशत × सोने के मूल्य से अधिक न हो; मार्जिन = सोने का मूल्य − लोन।"},
      {"id": "kisan-credit-card-interest-subvention-calculator", "name": "Kisan Credit Card Interest Subvention Calculator", "seoTitle": "KCC Interest Calculator 2026 - Kisan Credit Card 4% Byaaj Chhoot | MoneyCal", "hinglishTitle": "किसान क्रेडिट कार्ड पर 4% ब्याज कैसे बनता है? समय पर चुकाने से कितनी छूट मिलेगी, हिसाब लगाएं", "description": "किसान क्रेडिट कार्ड (KCC) पर 7% ब्याज और समय पर भुगतान पर 3% प्रॉम्प्ट रिपेमेंट छूट से प्रभावी 4% दर का हिसाब, ₹3 लाख सीमा समेत।", "keywords": ["kisan credit card calculator", "kcc 4 percent byaj", "kcc interest subvention", "prompt repayment incentive 3%", "kcc loan limit 3 lakh 5 lakh", "fasal loan byaj hindi", "modified interest subvention scheme"], "category": "Loan Calculators", "primaryKeyword": "kisan credit card calculator", "introduction": "किसान क्रेडिट कार्ड (KCC) से लिया गया अल्पकालिक फसल ऋण भारत का सबसे सस्ता औपचारिक ऋण है, लेकिन इसका 4% वाला आंकड़ा दो चरणों में बनता है। Modified Interest Subvention Scheme (MISS) के तहत बैंक किसान को 7% वार्षिक ब्याज पर ऋण देता है, जिसके लिए सरकार बैंक को 1.5% ब्याज सहायता देती है। अगर किसान ऋण समय पर चुका दे, तो उसे 3% की अतिरिक्त प्रॉम्प्ट रिपेमेंट छूट मिलती है — इस तरह प्रभावी ब्याज दर 4% रह जाती है। समय पर न चुकाया, तो यह 3% छूट खत्म और पूरा 7% (या देरी पर उससे ज्यादा) देना पड़ता है।\n\nसीमा को लेकर स्थिति थोड़ी उलझी हुई है, इसलिए सावधानी जरूरी है। केंद्रीय बजट 2025-26 में MISS के तहत ऋण सीमा ₹3 लाख से बढ़ाकर ₹5 लाख करने की घोषणा हुई थी, लेकिन RBI के FY 2025-26 के परिपत्र (जनवरी 2026) में रियायती दर अब भी ₹3 लाख प्रति किसान तक ही दर्ज है, और 27 दिसंबर 2026 तक यही स्थिति बताई जा रही है। यानी बैंक आपकी जमीन और फसल के आधार पर ज्यादा सीमा दे सकता है, पर 4% की गारंटी वाली दर योजना में शामिल हिस्से पर ही मिलेगी — ₹3 लाख से ऊपर के हिस्से पर बैंक से दर जरूर पूछ लें। ₹2 लाख तक के ऋण पर कोई गारंटी (collateral) नहीं देनी पड़ती।\n\nउदाहरण: किसान ने ₹3 लाख का फसल ऋण 6 महीने के लिए लिया। 7% दर से ब्याज = 3,00,000 × 7% × 6/12 = ₹10,500। समय पर चुकाने पर 3% छूट = ₹4,500 वापस/कम, यानी असली ब्याज सिर्फ ₹6,000 — प्रभावी दर 4%। वही ऋण देर से चुकाया तो छूट गई और ब्याज ₹10,500 या उससे अधिक। सिर्फ समय पर चुकाने की आदत इस एक ऋण पर ₹4,500 बचा देती है।\n\nयह कैलकुलेटर ऋण राशि, अवधि और समय पर भुगतान की स्थिति लेकर कुल ब्याज, मिलने वाली छूट और प्रभावी दर दिखाता है। पशुपालन, डेयरी और मत्स्य पालन जैसे सहायक कार्यों के लिए भी KCC मिलता है, वहां उप-सीमा अलग हो सकती है। ब्याज की गणना बैंक के नियमों (दैनिक/मासिक शेष) से थोड़ी बदल सकती है, इसलिए अंतिम आंकड़ा बैंक के स्टेटमेंट से मिलान कर लें।", "howToSteps": [{"step": "ऋण राशि डालें", "description": "KCC से ली गई रकम भरें; ₹3 लाख से ऊपर के हिस्से पर रियायती दर की पुष्टि बैंक से करें।"}, {"step": "अवधि चुनें", "description": "ऋण कितने महीने के लिए लिया है, वह अवधि भरें।"}, {"step": "समय पर भुगतान बताएं", "description": "देय तिथि तक चुकाया या नहीं — इसी से 3% छूट तय होगी।"}, {"step": "ब्याज और छूट देखें", "description": "कुल ब्याज, प्रॉम्प्ट रिपेमेंट छूट और प्रभावी दर एक साथ दिखेगी।"}], "faqs": [{"question": "KCC पर ब्याज 7% है या 4%?", "answer": "बैंक 7% चार्ज करता है। समय पर चुकाने पर सरकार 3% प्रॉम्प्ट रिपेमेंट छूट देती है, जिससे प्रभावी दर 4% हो जाती है। देर से चुकाने पर छूट नहीं मिलती।"}, {"question": "रियायती दर किस सीमा तक मिलती है?", "answer": "बजट 2025-26 में सीमा ₹3 लाख से ₹5 लाख करने की घोषणा हुई, लेकिन RBI के FY 2025-26 परिपत्र में रियायती दर अब भी ₹3 लाख तक दर्ज है। ₹3 लाख से ऊपर बैंक से दर की पुष्टि जरूर करें।"}, {"question": "क्या KCC के लिए जमीन गिरवी रखनी पड़ती है?", "answer": "₹2 लाख तक के ऋण बिना गारंटी (collateral-free) मिलते हैं। इससे ऊपर बैंक गारंटी मांग सकता है।"}, {"question": "छूट पाने की शर्त क्या है?", "answer": "ऋण देय तिथि तक, यानी आमतौर पर वितरण के एक वर्ष के भीतर, समय पर चुकाना होता है। देरी होने पर 3% छूट खत्म हो जाती है।"}, {"question": "क्या डेयरी या मछली पालन के लिए भी KCC मिलता है?", "answer": "हाँ, KCC पशुपालन, डेयरी और मत्स्य पालन के कार्यशील पूंजी जरूरतों के लिए भी उपलब्ध है, हालांकि उप-सीमा फसल ऋण से अलग हो सकती है।"}], "relatedCalculators": ["loan-calculator", "emi-calculator", "business-loan-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "ब्याज = ऋण राशि × 7% × अवधि (महीने)/12। समय पर भुगतान पर छूट = ऋण राशि × 3% × अवधि/12 (योजना सीमा के भीतर के हिस्से पर)। देय ब्याज = ब्याज − छूट; प्रभावी दर = देय ब्याज ÷ ऋण राशि ÷ अवधि(वर्ष) × 100।"},
      {"id": "home-loan-prepayment-vs-sip-calculator", "name": "Home Loan Prepayment vs SIP Calculator", "seoTitle": "Home Loan Prepayment vs SIP Calculator - Kaunsa Vikalp Behtar Hai | MoneyCal", "hinglishTitle": "अतिरिक्त पैसा होम लोन प्रीपेमेंट में लगाएं या SIP में — कौन-सा विकल्प ज्यादा फायदेमंद है?", "description": "Home loan prepayment vs SIP calculator se jaanein extra paisa loan chukane me lagayein ya SIP me. Byaaj bachat aur SIP return ki seedhi tulna karke faisla lein.", "keywords": ["home loan prepayment vs sip", "loan prepay ya sip karein", "home loan part payment fayda", "sip vs loan repayment calculator", "extra paisa kahan lagayein", "home loan jaldi chukaye ya invest karein"], "category": "Loan Calculators", "primaryKeyword": "home loan prepayment vs sip", "introduction": "बोनस या अतिरिक्त बचत हाथ में आते ही हर होम लोन धारक के मन में यही सवाल उठता है — लोन जल्दी चुकाऊं या SIP शुरू करूं? जवाब तीन चीजों पर टिका है: आपके लोन की ब्याज दर, SIP से अपेक्षित रिटर्न और आपकी जोखिम लेने की क्षमता। प्रीपेमेंट में बचत तय होती है, क्योंकि जितनी ब्याज दर पर लोन चल रहा है उतना रिटर्न बिना जोखिम के मिलता है; साथ ही मासिक किस्त का बोझ या लोन अवधि घटती है। SIP में रिटर्न बाजार पर निर्भर है — लंबे समय में लोन दर से अधिक मिल सकता है, लेकिन गारंटी नहीं और उतार-चढ़ाव झेलना पड़ता है। यह कैलकुलेटर बकाया लोन, ब्याज दर, बची अवधि, अतिरिक्त रकम और अपेक्षित SIP रिटर्न लेकर दोनों रास्तों की अंतिम संपत्ति और ब्याज बचत की तुलना करता है। आपातकालीन फंड और टैक्स लाभ जैसे पहलू भी साथ में समझाए गए हैं, ताकि फैसला केवल आंकड़ों पर नहीं, आपकी पूरी स्थिति पर आधारित हो।", "howToSteps": [{"step": "लोन विवरण डालें", "description": "बकाया लोन रकम, ब्याज दर और बची हुई अवधि भरें।"}, {"step": "अतिरिक्त रकम बताएं", "description": "एकमुश्त या हर महीने कितनी अतिरिक्त रकम उपलब्ध है, यह डालें।"}, {"step": "SIP रिटर्न चुनें", "description": "अपेक्षित वार्षिक SIP रिटर्न का अनुमान भरें, यथार्थवादी रखें।"}, {"step": "तुलना देखें", "description": "ब्याज बचत, बची अवधि और SIP की अनुमानित संपत्ति साथ-साथ देखें।"}], "faqs": [{"question": "प्रीपेमेंट हमेशा SIP से बेहतर है क्या?", "answer": "नहीं। यदि अपेक्षित SIP रिटर्न लोन ब्याज दर से स्पष्ट अधिक हो और अवधि लंबी हो तो SIP आगे निकल सकता है, पर रिटर्न निश्चित नहीं होता।"}, {"question": "प्रीपेमेंट से अवधि घटाएं या EMI?", "answer": "आमतौर पर EMI वही रखकर अवधि घटाने से कुल ब्याज बचत सबसे अधिक होती है। नकदी प्रवाह तंग हो तो EMI घटाना उपयोगी है।"}, {"question": "क्या प्रीपेमेंट पर चार्ज लगता है?", "answer": "फ्लोटिंग दर वाले व्यक्तिगत होम लोन पर आमतौर पर प्रीपेमेंट चार्ज नहीं लगता, फिर भी अपने लोन समझौते की शर्तें जांच लें।"}, {"question": "टैक्स लाभ का असर क्या होगा?", "answer": "होम लोन ब्याज पर मिलने वाला कर लाभ पुराने regime में प्रभावी दर घटा सकता है; अपनी कर स्थिति के अनुसार तुलना करें।"}, {"question": "आपातकालीन फंड पहले या प्रीपेमेंट?", "answer": "पहले कुछ महीनों के खर्च का आपातकालीन फंड अलग रखें, उसके बाद ही अतिरिक्त रकम प्रीपेमेंट या SIP में लगाएं।"}], "relatedCalculators": ["home-loan-calculator", "sip-calculator", "emi-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: प्रीपेमेंट लाभ = घटा हुआ कुल ब्याज (नई अवधि के अनुसार पुनर्गणना); SIP संपत्ति = मासिक निवेश × [((1+r)^n − 1) ÷ r] × (1+r), जहाँ r मासिक रिटर्न और n महीनों की संख्या है। दोनों की तुलना समान अवधि पर की जाती है।"},
      { id: 'loan-calculator', name: 'Loan Calculator', seoTitle: 'Loan Calculator India: EMI, Interest & Repayment Schedule', description: 'Free loan calculator: enter the amount, interest rate and tenure to see your monthly EMI, total interest and a month-by-month repayment schedule. No sign-up.', keywords: ['loan Calculator india', 'emi calculator', 'loan prepayment calculator', 'loan comparison tool', 'loan emi Calculator with prepayment', 'amortization schedule', 'home loan calculator', 'personal loan calculator'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'home-loan-calculator', 'personal-loan-calculator', 'loan-prepayment-calculator'] },
      {
        id: 'emi-calculator',
        name: 'EMI Calculator',
        description: 'Calculate your loan EMI, total interest and month-by-month payment schedule for home, car or personal loans, with the EMI formula and a worked example.',
        keywords: ['emi calculator india', 'loan emi calculator', 'emi per lakh', 'amortization schedule', 'monthly installment', 'loan interest calculator', 'emi calculation formula'],
        category: 'Loan Calculators',
        relatedCalculators: ['loan-calculator', 'loan-comparison-calculator', 'home-loan-calculator', 'personal-loan-calculator'],
        primaryKeyword: 'emi calculator',
        hinglishTitle: 'Loan EMI Calculator - EMI Kaise Calculate Kare',
        searchIntent: 'tool',
        introduction: 'Planning to take a loan? The EMI (Equated Monthly Installment) calculator helps you understand exactly how much you need to pay every month. Whether it is a home loan, car loan, or personal loan, our tool instantly calculates your monthly outflow, total interest, and provides a month-by-month amortization schedule. Enter your loan amount (principal), interest rate, and tenure below to get started.',
        authorName: 'Harsh Raj',
        lastUpdated: 'August 2026',
        methodology: 'Calculated using the standard reducing balance method: P x R x (1+R)^N / [(1+R)^N-1].',
        faqs: [
          { question: 'What is the exact EMI calculation formula?', answer: 'EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]. Here, P is the principal loan amount, R is the monthly interest rate (annual rate/12/100), and N is the number of monthly installments.' },
          { question: 'What is the reducing balance method?', answer: 'In this method, interest is calculated on the remaining principal every month. As you pay EMIs, the principal decreases, and so does the interest component, making it cheaper than the flat-rate method.' },
          { question: 'How much interest can I save by prepaying my loan?', answer: 'Prepaying even 1 extra EMI per year can reduce a 20-year loan tenure by 3-4 years, saving lakhs in interest. The earlier you prepay, the higher the savings.' },
          { question: 'Is it better to reduce EMI or tenure after a part-payment?', answer: 'Reducing tenure is mathematically superior as it dramatically cuts the total interest payout. Reducing EMI only helps with monthly cash flow but saves less interest.' },
          { question: 'What is the FOIR and how does it affect my loan?', answer: 'Fixed Obligation to Income Ratio (FOIR) is used by banks to assess your repayment capacity. Typically, lenders prefer total EMIs to be below 40-50% of your net monthly income.' },
          { question: 'Does a higher credit score lower my EMI?', answer: 'A high credit score (750+) often qualifies you for lower interest rates. Even a 0.5% difference in rate can save you thousands in monthly EMIs for large loans.' },
          { question: 'Should I choose a longer tenure for lower EMI?', answer: 'A longer tenure makes EMI affordable but significantly increases total interest. Use a tenure that balances monthly affordability with lower total cost.' },
          { question: 'What are hidden charges in EMI loans?', answer: 'Processing fees (0.5-2%), documentation charges, insurance, and prepayment penalties are common. Always calculate the "Effective Interest Rate" including these.' },
          { question: 'Can I change my EMI amount during the loan?', answer: "Most banks don't allow changing the EMI amount unless you do a part-payment or a balance transfer. Some 'Step-up' loans have pre-defined EMI increases." },
          { question: 'What happens if I miss an EMI payment?', answer: "Missing an EMI leads to bounce charges (₹250-₹500), penal interest (18-24% per annum on the overdue amount), and a significant drop in your credit score." }
        ],
        info: [
          "The Indian lending landscape has shifted dramatically in 2025. With fluctuating repo rates, choosing the right EMI strategy is more critical than ever. Our EMI Calculator uses the Standard Amortization Formula, providing a month-by-month breakdown of your principal and interest components. This transparency is vital for anyone planning a Home Loan, Personal Loan, or Car Loan from top banks like SBI, HDFC, or ICICI.",
          "Understanding the 'Interest Component Trap': In the early years of a long-term loan (like a 20-year home loan), nearly 70-80% of your EMI goes toward interest, and very little toward principal. This is why prepaying early in the tenure is a 'Wealth Hack.' By making just one extra payment in the first five years, you effectively 'kill' dozens of future interest-heavy payments.",
          "Reducing vs. Flat Interest Rates: Beware of 'Flat Rate' offers which might seem low (e.g., 5% flat) but are actually equivalent to a much higher reducing rate (around 9%). Always use a Reducing Balance EMI Calculator to compare offers fairly. Flat rates are common in used car loans and some small business loans in India, but the reducing rate is the gold standard for retail borrowing.",
          "The 50/30/20 Rule in Debt: Financial experts suggest that your total debt obligations (EMIs) should never exceed 40% of your take-home pay. If your EMI is crossing 50%, you are in the 'Debt Danger Zone.' Use this tool to find a 'Sweet Spot' tenure where the EMI remains within 30-35% of your income, allowing for a 20% savings buffer.",
          "Impact of Processing Fees on Effective Cost: A 0.25% lower interest rate might seems better, but if the processing fee is 2% higher, the 'cheaper' loan might actually cost more. Always look at the 'XIRR' or the total cash outflow over the loan period. Our tool helps you visualize the total payable amount, which is the only number that truly matters in long-term debt.",
          "Navigating Rate Cycles: If you have a floating rate loan, your EMI or tenure will change when the RBI adjusts repo rates. Most Indian banks prefer increasing the tenure by default. However, this can lead to 'Negative Amortization' where your loan never ends. Use this calculator regularly to check if your current EMI covers the rising interest cost and make principal top-ups if needed.",
          "The Psychology of Prepayment: Many borrowers wait to accumulate a large sum (like ₹5 Lakhs) for part-payment. A better strategy is 'Small and Frequent.' Even ₹10,000 extra per month toward principal can shave years off your mortgage. This 'Micro-Prepayment' strategy is the most effective way to become debt-free in record time.",
          "Choosing the Right Lender: Public sector banks (PSBs) like SBI often have lower processing fees and no hidden 'reset' charges, but slower processing. Private banks like HDFC and ICICI offer convenience and speed but may have stricter penalties. Use our EMI insights to benchmark the ROI of each offer against your financial stability."
        ]
      },
      {
        id: 'home-loan-calculator',
        url: '/tools/home-loan-calculator',
        name: 'Home Loan Calculator',
        seoTitle: 'Home Loan EMI Calculator India: EMI, Interest & Schedule',
        description: 'Free home loan EMI calculator for India. Calculate monthly EMI for ₹10L to ₹2Cr. Principal, interest, total payable. Amortization schedule. HDFC, SBI, ICICI rates.',
        keywords: ['home loan emi calculator', 'home loan calculator india', 'housing loan calculator', 'home loan interest calculator', 'emi per lakh home loan', 'amortization schedule home loan', 'hdfc home loan calculator', 'sbi home loan calculator', 'icici home loan calculator', 'mortgage calculator india'],
        category: 'Loan Calculators',
        relatedCalculators: ['emi-calculator', 'loan-affordability-calculator', 'loan-prepayment-calculator', 'stamp-duty-calculator', 'rent-vs-buy-calculator', 'income-tax-calculator'],
        faqs: [
          { question: 'How much home loan can I afford?', answer: 'Use EMI-to-income of 35–45% and include down payment, registration, and maintenance in your budget.' },
          { question: 'Fixed vs floating rate: which is better?', answer: 'Fixed gives stability early on, while floating can be cheaper long-term. Compare both for your expected tenure.' },
          { question: 'What is an amortization schedule?', answer: 'It is a month-by-month breakup of EMI into interest and principal, showing how your balance reduces over time.' },
          { question: 'Does part-payment help reduce interest?', answer: 'Yes. Prepaying early reduces outstanding principal, which cuts total interest significantly.' }
        ],
        info: [
          'A home loan is usually the largest financial commitment for Indian households. The calculator helps you see EMI, total interest, and the impact of tenure changes. Start with a realistic down payment and confirm affordability after adding stamp duty, registration, maintenance, and society charges.',
          'If you expect salary growth, model a higher EMI in later years using prepayments. Early prepayment saves the most interest because it reduces principal when interest portions are highest. Combine this tool with the prepayment calculator to decide between EMI reduction and tenure reduction.',
          'Use loan tenure as a lever. A longer tenure lowers EMI but raises total cost. For long tenures, even a small interest rate change can materially affect total interest paid. Run at least two rate scenarios to understand risk if rates increase.',
          'Link the tool to your tax planning. Home loan interest and principal can have tax benefits within limits, but only if you opt for the old tax regime. Compare net outflow after tax by pairing this calculator with the income tax calculator.'
        ]
      },
      {
        id: 'personal-loan-calculator',
        url: '/tools/personal-loan-calculator',
        name: 'Personal Loan Calculator',
        description: 'Free personal loan EMI calculator for India. Calculate EMI for ₹25K to ₹50L. HDFC, SBI, ICICI rates. Tenure 1-7 years. EMI per lakh, amortization. No signup.',
        keywords: ['personal loan emi calculator', 'personal loan calculator india', 'personal loan interest calculator', 'personal loan emi per lakh', 'instant personal loan calculator', 'hdfc personal loan calculator', 'sbi personal loan emi calculator', 'personal loan eligibility india', 'personal loan amortization schedule'],
        category: 'Loan Calculators',
        relatedCalculators: ['emi-calculator', 'loan-affordability-calculator', 'loan-comparison-calculator', 'loan-prepayment-calculator', 'home-loan-calculator', 'credit-card-emi-calculator', 'gold-loan-emi-calculator'],
        faqs: [
          { question: 'How is personal loan EMI calculated?', answer: 'It uses the standard EMI formula with your principal, monthly interest rate, and tenure in months.' },
          { question: 'What tenure is typical for personal loans?', answer: 'Most personal loans in India run from 12 to 60 months, though some lenders allow up to 84 months.' },
          { question: 'Does shorter tenure reduce total cost?', answer: 'Yes. Shorter tenure increases EMI but reduces total interest paid over the loan life.' },
          { question: 'Can I prepay a personal loan?', answer: 'Many lenders allow prepayment with a small fee. Use this calculator to estimate interest savings before prepaying.' }
        ],
        info: [
          'Personal loans are unsecured and therefore carry higher interest rates. Use this calculator to compare offers across banks and NBFCs by holding the tenure constant and varying the rate. EMI per lakh gives a fast benchmark for comparing offers.',
          'If you are considering a larger tenure to lower EMI, check the total interest paid before you decide. In higher-rate loans, the interest savings from shortening tenure can be significant. Run a 36-month vs 60-month comparison to see the difference clearly.',
          'Personal loans are often used for emergencies or short-term goals. Keep EMI below a comfortable threshold so it does not affect essential expenses or savings. If you expect early repayment, validate prepayment penalties and choose a lender with lower charges.',
          'For salaried borrowers, align EMI dates with salary credits. For self-employed borrowers, keep a higher liquidity buffer to avoid missed payments. Recalculate whenever you plan a top-up, balance transfer, or refinancing.'
        ]
      },
      { id: 'car-loan-calculator', name: 'Car Loan Calculator', seoTitle: 'Car Loan EMI Calculator India: Down Payment, EMI & Interest', description: 'Work out your car loan EMI from the on-road price, down payment, interest rate and tenure, and see the total interest you pay over the loan.', keywords: ['car loan', 'auto loan', 'vehicle financing'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'loan-comparison-calculator'] },
      { id: 'business-loan-calculator', name: 'Business Loan Calculator', description: 'Calculate EMI and total payments for business loans', keywords: ['business loan', 'commercial loan', 'enterprise financing'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'loan-comparison-calculator'] },
      { id: 'loan-comparison-calculator', name: 'Loan Comparison Calculator', description: 'Loan comparison calculator India to compare EMI, interest, processing fee, and total repayment cost across bank and NBFC offers before finalizing a loan.', keywords: ['loan comparison calculator india 2026', 'compare loan offers with processing fee', 'best home loan comparison calculator india', 'emi and total payment comparison tool', 'bank loan rate comparison calculator'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'home-loan-calculator', 'personal-loan-calculator', 'loan-prepayment-calculator', 'interest-rate-converter'] },
      {
        id: 'prepayment-calculator',
        url: '/loan-tools/prepayment-calculator',
        name: 'The Sovereign Wealth Optimizer (Loan Prepayment vs Investment)',
        description: 'Elite Debt vs. Equity Analysis tool for FY 2026-27. Compare loan prepayment interest savings against mutual fund SIP wealth generation. Make the smartest debt decision for 2026.',
        keywords: ['loan prepayment vs investment', 'pay off home loan or invest', 'debt vs equity optimizer', 'interest savings calculator india', 'prepayment ROI vs mutual funds', 'home loan strategy 2026'],
        category: 'Loan Calculators',
        relatedCalculators: ['emi-calculator', 'home-loan-calculator', 'tax-strategy-wizard', 'sip-calculator'],
        faqs: [
          { question: 'Should I prepay my home loan or invest in SIP in 2026?', answer: 'If your investment return (minus tax) is higher than the loan interest rate, investing is mathematically superior. However, prepayment offers a guaranteed 100% ROI equal to the interest rate saved.' }
        ],
        info: [
          'The Sovereign Wealth Optimizer quantifies the "Wealth Delta"—the exact difference in your net worth depending on which path you choose.',
          'Optimized for the New Tax Act 2025: In the New Regime, home loan interest deductions are limited, making the "Effective Cost of Debt" higher, which often favors prepayment.'
        ]
      },
      { id: 'loan-refinance-calculator', name: 'Loan Refinance Calculator', description: 'Calculate savings from refinancing your loan', keywords: ['loan refinance', 'balance transfer', 'loan switch', 'refinancing'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'loan-comparison-calculator'] },
      { id: 'loan-affordability-calculator',
        url: '/loan-tools/loan-affordability-calculator', name: 'Loan Affordability Calculator', description: 'Calculate how much loan you can afford based on your income', keywords: ['loan affordability', 'borrowing capacity', 'loan eligibility'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'home-loan-calculator'] },
      { id: 'loan-tenure-converter', name: 'Loan Tenure Converter', description: 'Advanced loan tenure converter India with years-months conversion, EMI-to-tenure solver, and prepayment impact analysis for smarter borrowing decisions.', keywords: ['loan tenure converter india 2026', 'convert loan tenure years to months', 'calculate loan tenure from emi', 'home loan tenure reduction calculator india', 'prepayment impact on loan tenure', 'best loan tenure calculator india', 'emi affordability and foir checker', 'loan duration planning tool india'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'loan-comparison-calculator', 'loan-prepayment-calculator', 'loan-affordability-calculator', 'interest-rate-converter'] },
      { id: 'credit-card-emi-calculator', name: 'Credit Card EMI Calculator', description: 'Free Credit Card EMI Calculator India. Calculate EMI for purchases ₹2,500–₹5L. HDFC, SBI, ICICI rates. Tenure 3–60 months. Processing fee, interest breakup.', keywords: ['credit card emi calculator', 'cc emi calculator india', 'credit card emi calculator hdfc', 'credit card interest calculator', 'credit card emi calculator sbi', 'credit card emi conversion', '0 percent emi calculator', 'credit card payment calculator'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'personal-loan-calculator', 'loan-comparison-calculator', 'budget-calculator'] },
      { id: 'gold-loan-emi-calculator', name: 'Gold Loan EMI Calculator', description: 'Calculate your gold loan EMI, interest, and repayment schedule. Tailored for India with gold value, purity, and local rates.', keywords: ['gold loan emi Calculator india', 'gold loan repayment calculator', 'gold loan interest calculator', 'gold loan india', 'gold loan emi'], category: 'Loan Calculators', relatedCalculators: ['home-loan-calculator', 'personal-loan-calculator', 'gold-investment-calculator'] },
      { id: 'bike-loan-calculator', name: 'Bike Loan Calculator', description: 'Calculate two-wheeler/bike loan EMI, total interest, and repayment schedule for motorcycles and scooters in India.', keywords: ['bike loan Calculator india', 'two wheeler loan calculator', 'motorcycle loan calculator', 'scooter loan calculator', 'bike emi calculator'], category: 'Loan Calculators', relatedCalculators: ['car-loan-calculator', 'emi-calculator', 'personal-loan-calculator'] },
      { id: 'loan-prepayment-calculator', name: 'Loan Prepayment Calculator', description: 'Calculate how much you can save by prepaying your loan. See interest saved, tenure reduction, and optimal prepayment strategy for home, personal, and car loans in India.', keywords: ['loan prepayment calculator india', 'home loan prepayment calculator', 'part payment calculator', 'loan foreclosure calculator', 'prepayment savings calculator', 'emi prepayment benefit'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'home-loan-calculator', 'loan-comparison-calculator', 'loan-refinance-calculator'] },
      { id: 'education-loan-calculator', name: 'Education Loan EMI Calculator', description: 'Calculate education loan EMI, total interest, and repayment schedule for studying in India or abroad. Compare bank rates, moratorium period impact, and tax benefits under Section 80E.', keywords: ['education loan calculator india', 'student loan emi calculator', 'education loan interest calculator', 'study abroad loan calculator', 'section 80e tax benefit calculator'], category: 'Loan Calculators', relatedCalculators: ['emi-calculator', 'personal-loan-calculator', 'income-tax-calculator'] },
      { id: 'salary-calculator', name: 'Salary Calculator India', description: 'Calculate your in-hand salary from CTC. Includes PF, HRA, professional tax, income tax deductions, and take-home pay calculation for FY 2026-27.', keywords: ['salary calculator india', 'ctc to in hand salary calculator', 'take home salary calculator', 'salary after tax calculator india', 'net salary calculator', 'gross to net salary'], category: 'Tax & Income', relatedCalculators: ['income-tax-calculator', 'hra-exemption-calculator', 'ctc-calculator'] }
    ]
  },
  // Investment Calculators
  {
    id: 'investment-calculators',
    name: 'Investment Calculators',
    description: 'Plan your investments and calculate returns with our comprehensive investment calculators',
    calculators: [
      {
        id: 'stock-average-calculator',
        name: 'Stock Average Calculator',
        description: 'Stock Average Calculator India: find your average buy price across purchases, profit or loss at the current price, and shares needed to reach a target average.',
        keywords: ['stock average calculator', 'share average calculator', 'average down calculator', 'stock average price calculator india', 'average buy price calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['brokerage-calculator', 'capital-gains-tax-calculator', 'sip-calculator', 'xirr-tracker'],
        primaryKeyword: 'stock average calculator',
        searchIntent: 'tool',
        authorName: 'Harsh Raj',
        lastUpdated: 'December 2026',
        methodology: 'Average price = total amount invested ÷ total shares. Shares needed for a target = existing shares × (current average − target) ÷ (target − buy price), rounded up.',
      },
      {
        id: 'cagr-calculator',
        name: 'CAGR Calculator',
        description: 'CAGR Calculator India: find the compound annual growth rate between a starting and ending value, total return, doubling time and year-by-year value.',
        keywords: ['cagr calculator', 'cagr calculator india', 'compound annual growth rate calculator', 'cagr formula', 'mutual fund cagr calculator', 'stock cagr calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['xirr-tracker', 'mutual-fund-returns-calculator', 'sip-calculator', 'stock-average-calculator'],
        primaryKeyword: 'cagr calculator',
        searchIntent: 'tool',
        authorName: 'Harsh Raj',
        lastUpdated: 'December 2026',
        methodology: 'CAGR = (ending value ÷ starting value)^(1 ÷ years) − 1. Tested: doubling in 10 years gives 7.177%; ₹1,00,000 to ₹1,61,051 in 5 years gives 10%.',
        faqs: [
          { question: 'What is a good CAGR?', answer: 'It depends on the asset. Compare against inflation (around 4% to 6% in recent years) and against a benchmark for the same asset: a fund against its index, a property against other property in the area.' },
          { question: 'What is the difference between CAGR and XIRR?', answer: 'CAGR assumes one amount invested at the start. XIRR handles several investments and withdrawals on different dates, such as a SIP.' },
        ],
      },
      {
        id: 'kvp-calculator',
        name: 'KVP Calculator',
        description: 'KVP Calculator: Kisan Vikas Patra maturity value and date. The deposit doubles in 115 months at the current 7.5% rate.',
        keywords: ['kvp calculator', 'kisan vikas patra calculator', 'kvp maturity calculator', 'kvp interest rate', 'kvp doubling period'],
        category: 'Investment Calculators',
        relatedCalculators: ['nsc-calculator', 'post-office-mis-calculator', 'ppf-calculator', 'scss-calculator'],
        primaryKeyword: 'kvp calculator',
        searchIntent: 'tool',
        authorName: 'Harsh Raj',
        lastUpdated: 'December 2026',
        methodology: 'Maturity value = 2 × deposit; maturity date = purchase date + the notified period (115 months at 7.5%). Rate and period are read from the small savings rate file (owner-approved, October–December 2026).',
      },
      {
        id: 'swp-calculator',
        name: 'SWP Calculator',
        description: 'SWP Calculator India: see how long your mutual fund corpus lasts with a Systematic Withdrawal Plan. Monthly withdrawals, yearly step-up for inflation, year-by-year balance.',
        keywords: ['swp calculator', 'swp calculator india', 'systematic withdrawal plan calculator', 'mutual fund swp calculator', 'swp calculator with inflation', 'monthly income from mutual fund', 'retirement withdrawal calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['sip-calculator', 'retirement-calculator', 'capital-gains-tax-calculator', 'post-office-mis-calculator'],
        primaryKeyword: 'swp calculator',
        searchIntent: 'tool',
        authorName: 'Harsh Raj',
        lastUpdated: 'December 2026',
        methodology: 'Month-by-month projection: the balance grows at the annual return divided by 12, then the withdrawal is taken out; the withdrawal rises by the step-up rate once a year. Tested against the closed-form annuity formula.',
      },
      {
        id: 'sip-calculator',
        name: 'SIP Calculator',
        description: 'Free SIP Calculator India – Systematic Investment Plan Calculator for mutual funds. Calculate SIP returns, maturity amount, and wealth creation with rupee cost averaging. Compare SIP vs lumpsum.',
        keywords: ['sip calculator', 'sip calculator india', 'systematic investment plan calculator', 'mutual fund sip calculator', 'sip return calculator', 'sip maturity calculator', 'sip investment calculator', 'rupee cost averaging', 'sip vs lumpsum'],
        category: 'Investment Calculators',
        relatedCalculators: ['step-up-sip-calculator', 'mutual-fund-returns-calculator', 'retirement-calculator', 'ppf-calculator'],
        primaryKeyword: 'sip calculator',
        hinglishTitle: 'SIP Calculator - Mutual Fund Returns Kaise Check Kare',
        searchIntent: 'tool',
        introduction: 'Start your wealth creation journey with our SIP Calculator. Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly in Mutual Funds. Use this free calculator to estimate your future wealth based on your monthly investment, expected return rate, and time period. See the magic of compounding turn small monthly savings of ₹5,000 into Crores over time.',
        authorName: 'Harsh Raj',
        lastUpdated: 'August 2026',
        methodology: 'Calculated using the future value of an annuity formula for monthly compounding: M = P x ({[1 + i]^n - 1} / i) x (1 + i).',
        faqs: [
          { question: 'What is a realistic SIP return to expect?', answer: 'For Indian equity mutual funds (Large Cap/Flexi Cap), a long-term CAGR of 10-12% is a reasonable benchmark. However, returns are market-linked and not guaranteed.' },
          { question: 'What is the "Cost of Delay" in SIP?', answer: 'Delaying a ₹5,000 SIP by just 5 years can reduce your maturity corpus by up to 50% due to the loss of power of compounding. Starting early is more important than starting big.' },
          { question: 'How does a Step-Up SIP significantly boost wealth?', answer: 'By increasing your SIP by just 10% annually (aligned with your salary hike), you can double your end corpus compared to a constant SIP. This is the "Magic of Incremental Savings."' },
          { question: 'Can I lose money in an SIP?', answer: 'In the short term (1-3 years), market volatility can lead to negative returns. However, over 7-10 years, the probability of negative returns in equity SIPs historically approaches zero.' },
          { question: 'Should I stop my SIP when the market crashes?', answer: 'No! Market crashes are "Discounts." SIP uses Rupee Cost Averaging to buy more units when prices are low, which is exactly how massive wealth is created over time.' },
          { question: 'Is it better to do SIP on a specific date?', answer: 'Statistically, there is no significant difference between the 1st, 5th, or 15th of the month. Choose a date near your salary credit to ensure consistency.' },
          { question: 'What is the tax on SIP returns?', answer: 'Equity SIP returns over 1 year (LTCG) are taxed at 12.5% (after ₹1.25L exemption). Returns under 1 year (STCG) are taxed at 20%.' },
          { question: 'SIP vs. RD: Which is better?', answer: 'RD offers guaranteed but lower returns (6-7%) and is taxed at slab rates. SIP (Mutual Funds) offers higher potential returns (12%) and better tax efficiency for long horizons.' },
          { question: 'When should I withdraw my SIP corpus?', answer: 'Exit gradually 2-3 years before your goal. Use a Systematic Withdrawal Plan (SWP) to shift funds from equity to debt to protect your profits from market swings.' },
          { question: 'How many SIPs should I have?', answer: 'Instead of many SIPs, focus on 3-4 well-performing funds across different categories (Large, Mid, Small Cap) to avoid portfolio clutter and overlap.' }
        ],
        info: [
          'A Systematic Investment Plan (SIP) is not just an investment tool; it is a financial discipline that leverages the twin engines of Compounding and Rupee Cost Averaging. Our SIP Calculator is designed to provide you with a detailed projection of your wealth creation journey, considering the unique dynamics of the Indian mutual fund market in 2025.',
          'The Rule of 72, 114, and 144: Use our calculator to see how fast your money doubles, triples, or quadruples. At a 12% return, your SIP corpus doubles approximately every 6 years. Understanding these thumb rules helps you stay patient during market volatility, knowing that the "End-Loaded" nature of compounding happens in the final years of your tenure.',
          'Rupee Cost Averaging Explained: Most investors fear market volatility. SIP investors should embrace it. When the Sensex or Nifty drops, your fixed SIP amount buys more mutual fund units. When markets rise, your existing units gain value. This "Automated Buy Low" mechanism is why SIPs consistently outperform lumpsum investments for retail investors over long periods.',
          'Wealth Creation vs. Inflation: A corpus of ₹1 Crore might seem huge today, but in 20 years at 6% inflation, its purchasing power will be equivalent to ~₹30 Lakhs today. Therefore, always plan your SIP based on "Real Returns" (Nominal Return minus Inflation). Our tool helps you visualize the future value so you can adjust your monthly contributions accordingly.',
          'The Power of the 10% Step-Up: Most people get annual salary hikes but keep their SIPs constant. A "Step-Up SIP" of just 10% can lead to a 130% larger corpus over 20 years compared to a plain SIP. Our calculator proves that small, incremental changes in savings have a disproportionately large impact on your ultimate financial freedom.',
          'Asset Allocation Mastery: Don’t put all your SIP eggs in one basket. A healthy portfolio often has a mix of Index Funds for stability, Mid-Cap funds for growth, and Small-Cap funds for aggressive wealth creation. Use our projections to see how different return assumptions (8% for debt, 15% for aggressive equity) change your goal achievement timeline.',
          'Exit Strategy (The SWP Hack): Making money is one thing; keeping it is another. As you approach your goal (e.g., retirement or child education), use our data to plan a shift to lower-risk assets. A common mistake is staying 100% in equity until the last day, only to see a market crash wipe out 20% of the goal corpus.',
          'Expert Verdict: Consistency beats intensity. An SIP of ₹1,000 started at age 25 is often worth more than an SIP of ₹10,000 started at age 45. Use this tool today to lock in your future wealth and let time do the heavy lifting for you.'
        ]
      },
      {
        id: 'step-down-sip-calculator',
        name: 'Step-Down SIP Calculator',
        description: 'Model SIP with annual decrease. Plan tapered contributions near goals or pre-retirement while keeping compounding discipline.',
        keywords: ['step down sip calculator india', 'decreasing sip calculator', 'sip taper planner', 'sip retirement taper', 'cashflow optimization sip'],
        category: 'Investment Calculators',
        relatedCalculators: ['sip-calculator', 'step-up-sip-calculator', 'inflation-adjusted-sip-calculator', 'mutual-fund-returns-calculator'],
        faqs: [
          { question: 'Why step-down SIP?', answer: 'To taper contributions near goals, manage cashflow, or rebalance risk while staying invested.' },
          { question: 'How to choose decrease %?', answer: 'Link decrease to life stage and goal proximity. Common ranges: 3–10% annually.' },
          { question: 'Does it reduce returns?', answer: 'Yes, total investment reduces, so expected maturity is lower than constant SIP. Use comparisons.' },
          { question: 'Is this advice?', answer: 'No. It is an educational planner. For personalized advice, consult a SEBI-registered advisor.' }
        ],
        info: [
          'A Step-Down SIP is a strategic tool for investors approaching retirement or those anticipating a future drop in disposable income.',
          'It allows you to maintain the discipline of systematic investing while gradually reducing your monthly cash outflow.',
          'This is particularly useful when shifting investments to lower-risk, lower-return debt instruments as you near your financial goal.'
        ]
      },
      {
        id: 'rd-calculator',
        name: 'Recurring Deposit Calculator',
        description: 'Calculate RD maturity amount and interest earned with our easy-to-use Recurring Deposit calculator.',
        keywords: ['rd calculator', 'recurring deposit calculator', 'rd interest calculator', 'rd maturity calculator', 'rd returns'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'sip-calculator', 'compound-interest-calculator'],
        primaryKeyword: 'rd calculator',
        hinglishTitle: 'RD Calculator - Recurring Deposit Returns Check Kare',
        searchIntent: 'tool'
      },
      {
        id: 'mutual-fund-returns-calculator',
        name: 'Mutual Fund Returns Calculator',
        description: 'Mutual fund returns calculator for India to estimate SIP and lumpsum growth using CAGR and practical annual return assumptions.',
        keywords: ['mutual fund returns calculator india', 'sip and lumpsum return calculator', 'cagr calculator mutual fund', 'xirr style mutual fund planning', 'long term wealth projection calculator', 'mutual fund cagr calculator', 'mutual fund xirr calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['sip-calculator', 'xirr-tracker', 'mutual-fund-cost-calculator', 'future-value-calculator'],
        info: {
          title: "Mutual Fund Returns Calculator",
          description: "Estimate the growth of your SIP and lumpsum investments using CAGR and XIRR benchmarks. Plan your long-term wealth creation with precision by accounting for different return scenarios.",
          benefits: ["Dual SIP & Lumpsum Mode", "CAGR/XIRR Precision", "Wealth Projection", "Inflation Adjusted View"],
          howToSteps: [
            { step: "Investment Mode", details: "Choose between SIP (Monthly) or Lumpsum (One-time)." },
            { step: "Amount & Period", details: "Enter your contribution and duration in years." },
            { step: "Expected Return", details: "Input an annual return rate (e.g., 12% for Equity)." },
            { step: "Evaluate Growth", details: "The tool projects your estimated maturity value." }
          ],
          examples: [
            {
              scenario: "Long-term Equity SIP",
              inputs: [{ label: "SIP", value: "₹10,000" }, { label: "15 Years", value: "12% return" }],
              result: "₹50.4 Lakhs",
              explanation: "Regular investing harnesses compounding deeply over 15 years, turning ₹18L principal into ₹50L+."
            }
          ],
          tips: ["Equity funds are ideal for 7+ year horizons.", "Use conservative return rates (10-12%) for realistic planning."],
          mistakes: ["Expecting linear returns in the short term.", "Ignoring the impact of inflation on your goal target."],
          faqs: [
            { question: "What is the difference between CAGR and XIRR?", answer: "CAGR is for a single investment, while XIRR works for multiple cash flows like SIPs." },
            { question: "Are mutual fund returns guaranteed?", answer: "No, they are subject to market risks and depends on the performance of underlying assets." }
          ]
        }
      },
      { 
        id: 'mutual-fund-cost-calculator', 
        name: 'Mutual Fund Cost Calculator', 
        description: 'Check expense ratio impact and direct vs regular plan cost drag on long-term mutual fund returns.', 
        keywords: ['mutual fund expense ratio calculator india', 'direct vs regular mutual fund calculator', 'expense ratio impact on returns', 'mutual fund cost drag calculator', 'fund fee comparison calculator'], 
        category: 'Investment Calculators', 
        relatedCalculators: ['mutual-fund-returns-calculator', 'sip-calculator', 'compound-interest-calculator'],
        info: {
          title: "Mutual Fund Cost Calculator",
          description: "Every small percentage in expense ratio can cost you lakhs over 20 years. This calculator helps you see the impact of expense ratios, direct vs regular plans, and exit loads on your final wealth.",
          benefits: ["Quantify Expense Ratio Drag", "Direct vs Regular Comparison", "Total Fee Analysis", "Compounding Impact"],
          howToSteps: [
            { step: "Investment Amount", details: "Enter your monthly SIP or lumpsum amount." },
            { step: "Expense Ratio %", details: "Input the TER of the fund (e.g., 1.5% for Regular, 0.5% for Direct)." },
            { step: "Holding Period", details: "Specify the number of years you plan to stay invested." },
            { step: "Analyze Results", details: "The tool shows the total fees paid vs potential gain lost." }
          ],
          examples: [
            {
              scenario: "Direct vs Regular Plan",
              inputs: [{ label: "Lumpsum", value: "₹10L" }, { label: "Horizon", value: "20 yrs" }, { label: "1% TER Diff", value: "Yes" }],
              result: "₹18.4 Lakhs Saved",
              explanation: "By choosing a direct plan with a 1% lower expense ratio, you save ₹18.4 Lakhs in lost compounding over 20 years."
            }
          ],
          tips: ["Direct plans are usually 0.5% to 1.5% cheaper than regular plans.", "Index funds typically have the lowest expense ratios."],
          mistakes: ["Focusing only on the expense ratio and ignoring the tracking error.", "Switching funds too often and incurring exit loads."],
          faqs: [
            { question: "What is TER in mutual funds?", answer: "Total Expense Ratio is the annual fee charged by the AMC to manage the fund." },
            { question: "Is a 1% expense ratio high?", answer: "For index funds, yes. For actively managed small-cap funds, it is standard." }
          ]
        }
      },
      {
        id: 'nsc-calculator',
        name: 'NSC Calculator',
        description: 'Calculate maturity amount and total interest for National Savings Certificate (NSC) at the current 7.7% rate. See year-wise compounding schedule.',
        keywords: ['nsc calculator', 'national savings certificate calculator', 'nsc interest rate 2026', 'post office nsc calculator', 'nsc tax benefit 80c'],
        category: 'Investment Calculators',
        relatedCalculators: ['post-office-mis-calculator', 'scss-calculator', 'ppf-calculator', 'fd-calculator']
      },
      {
        id: 'scss-calculator',
        name: 'SCSS Calculator',
        description: 'Calculate quarterly interest payouts for the Senior Citizen Savings Scheme (SCSS) at 8.2%. Plan your retirement income accurately with our free calculator.',
        keywords: ['scss calculator', 'senior citizen savings scheme calculator', 'scss interest rate 2026', 'post office scss calculator', 'retirement income calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['post-office-mis-calculator', 'retirement-calculator', 'fd-calculator', 'nsc-calculator']
      },
      {
        id: 'post-office-mis-calculator',
        name: 'Post Office MIS Calculator',
        description: 'Calculate guaranteed monthly income from Post Office Monthly Income Scheme (POMIS) at 7.4%. Check payouts for Single (9L) and Joint (15L) accounts.',
        keywords: ['post office mis calculator', 'pomis calculator', 'post office monthly income scheme', 'pomis interest rate 2026', 'post office monthly income calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['scss-calculator', 'nsc-calculator', 'fd-calculator']
      },
      {
        id: 'apy-calculator',
        name: 'APY Calculator',
        description: 'Calculate your exact monthly premium for Atal Pension Yojana (APY). Enter your age to find the contribution needed for ₹5,000 guaranteed monthly pension.',
        keywords: ['apy calculator', 'atal pension yojana calculator', 'apy premium calculator', 'apy chart 2026', 'atal pension yojana premium chart', 'apy return calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['nps-calculator', 'retirement-calculator', 'epf-calculator', 'post-office-mis-calculator']
      },
      {
        id: 'ppf-calculator',
        name: 'PPF Calculator',
        seoTitle: 'PPF Calculator India: Maturity Value & Interest, Year by Year',
        description: 'Free PPF calculator for India. Calculate PPF maturity, interest earned. ₹500-₹1.5L yearly. 15-50 years. 7.1% rate. EEE tax benefits. SBI, Post Office, banks.',
        keywords: ['ppf calculator', 'ppf calculator india', 'public provident fund calculator', 'ppf maturity calculator', 'ppf interest rate october december 2026', 'ppf calculator online free', 'ppf calculator sbi', 'ppf 1.5 lakh return calculator', 'ppf tax benefit calculator', 'section 80c ppf calculator', 'ppf extension calculator', 'ppf withdrawal rules'],
        category: 'Investment Calculators',
        relatedCalculators: ['sukanya-samriddhi-calculator', 'nps-calculator', 'sip-calculator', 'fd-calculator', 'tax-saving-investment-calculator', 'compound-interest-calculator', 'income-tax-calculator'],
        faqs: [
          { question: 'What is the current PPF interest rate?', answer: 'PPF pays 7.1% a year for October–December 2026. The government resets small-savings rates every quarter, so check the latest notified rate before investing.' },
          { question: 'What is the PPF lock-in period?', answer: 'PPF has a 15-year lock-in, extendable in 5-year blocks with or without contributions.' },
          { question: 'Is PPF tax-free?', answer: 'PPF qualifies for EEE status: contributions under 80C, interest, and maturity are tax-free under current rules.' },
          { question: 'When can I withdraw from PPF?', answer: 'Partial withdrawals are allowed from the 7th financial year, subject to limits.' }
        ],
        info: [
          'PPF is a long-term, government-backed savings option popular for tax savings and capital protection. This calculator estimates maturity based on annual contribution, interest rate, and tenure. It assumes regular yearly deposits and standard compounding.',
          'Use this tool to plan for 15 years and beyond. If you extend your PPF account, model the extension scenarios to see how corpus changes. Compare PPF with SIPs or NPS if you want higher return potential and can take market risk.',
          'PPF contributions are flexible within minimum and maximum yearly limits. If you cannot invest the maximum every year, model a lower contribution so your plan is realistic and consistent.',
          'Check withdrawal and loan rules before relying on PPF for short-term goals. It is best used for retirement or long-term education goals due to its long lock-in.'
        ]
      },
      { id: 'sukanya-samriddhi-calculator', name: 'Sukanya Samriddhi Calculator', description: 'Sukanya Samriddhi Yojana calculator to estimate maturity value, annual contribution impact, and long-term corpus for girl child goals.', keywords: ['sukanya samriddhi calculator india', 'ssy maturity calculator', 'girl child savings scheme calculator', 'sukanya yojana return calculator', 'ssy yearly contribution planner'], category: 'Investment Calculators', relatedCalculators: ['ppf-calculator', 'post-office-schemes-calculator', 'tax-saving-investment-calculator', 'future-value-calculator'] },
      { id: 'nps-calculator', name: 'NPS Calculator', description: 'NPS calculator India: project retirement corpus and pension, with up to 80% lump-sum withdrawal at normal exit (60% of corpus tax-free) and minimum 20% annuity, subject to corpus rules.', keywords: ['nps calculator india', 'national pension system corpus calculator', 'nps retirement planning calculator', 'nps contribution calculator', 'nps pension estimate tool'], category: 'Investment Calculators', relatedCalculators: ['nps-tier2-calculator', 'retirement-calculator', 'pension-calculator', 'epf-calculator'] },
      { id: 'nps-tier2-calculator', name: 'NPS Tier 2 Calculator', description: 'Estimate NPS Tier 2 returns with flexible contribution planning, allocation assumptions, and maturity projection.', keywords: ['nps tier 2 calculator india', 'tier 2 nps return calculator', 'nps tier 2 withdrawal planning', 'nps tier 2 corpus projection', 'nps tier 2 vs mutual fund'], category: 'Investment Calculators', relatedCalculators: ['nps-calculator', 'mutual-fund-returns-calculator', 'sip-calculator'] },
      { id: 'post-office-schemes-calculator', name: 'Post Office Schemes Calculator', description: 'Post office schemes calculator to compare KVP, MIS, SCSS, RD, and TD returns for safe savings planning.', keywords: ['post office scheme calculator india', 'kvp mis scss calculator', 'post office return calculator', 'safe savings scheme comparison india', 'post office investment planner'], category: 'Investment Calculators', relatedCalculators: ['ppf-calculator', 'sukanya-samriddhi-calculator', 'rd-calculator'] },
      { id: 'gold-investment-calculator', name: 'Gold Investment Calculator', description: 'Compare returns across physical gold, digital gold, sovereign gold bonds, and gold ETFs with projected growth.', keywords: ['gold investment calculator india', 'sgb vs gold etf calculator', 'digital gold return calculator', 'physical gold calculator', 'gold portfolio planning tool'], category: 'Investment Calculators', relatedCalculators: ['gold-etf-vs-physical-calculator', 'sip-calculator', 'future-value-calculator'] },
      { id: 'compound-interest-calculator',
        url: '/tools/compound-interest-calculator', name: 'Compound Interest Calculator', description: 'Compound interest calculator for investment growth projections with monthly, quarterly, and annual compounding options.', keywords: ['compound interest calculator india', 'investment growth calculator', 'compounding calculator online', 'future corpus with compounding', 'compound return planner'], category: 'Investment Calculators', relatedCalculators: ['simple-interest-calculator', 'sip-calculator', 'future-value-calculator'] },
      { id: 'simple-interest-calculator', name: 'Simple Interest Calculator', description: 'Simple interest calculator using principal, rate, and tenure to estimate interest amount and total payable or receivable.', keywords: ['simple interest calculator india', 'flat interest calculator', 'si formula calculator', 'loan interest simple method', 'principal rate time calculator'], category: 'Investment Calculators', relatedCalculators: ['compound-interest-calculator', 'fd-calculator', 'interest-rate-converter'] },
      {
        id: 'fd-calculator',
        name: 'FD Calculator',
        description: 'Free Fixed Deposit (FD) Calculator India. Calculate FD maturity, interest earned, and effective annual rate with monthly, quarterly, or annual compounding. Compare SBI, HDFC, ICICI rates.',
        keywords: ['fd calculator india', 'fixed deposit calculator', 'fd maturity calculator', 'fd interest calculator', 'bank fd calculator', 'sbi fd calculator', 'hdfc fd calculator', 'icici fd calculator', 'post office fd calculator'],
        category: 'Investment Calculators',
        relatedCalculators: ['rd-calculator', 'ppf-calculator', 'compound-interest-calculator', 'tax-saving-investment-calculator']
      },
      {
        id: 'sbi-fd-calculator',
        name: 'SBI FD Calculator',
        description: 'SBI Fixed Deposit calculator with quick presets and current India FD rates for 1–5 years. Compute maturity, interest earned, and effective rate.',
        keywords: ['sbi fd calculator', 'state bank of india fd calculator', 'sbi fd interest calculator', 'sbi fd maturity calculator', 'sbi fixed deposit rates'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'rd-calculator', 'ppf-calculator']
      },
      {
        id: 'hdfc-fd-calculator',
        name: 'HDFC FD Calculator',
        description: 'HDFC Bank FD calculator with preset rates for popular tenures. Calculate maturity amount, total interest, and effective annual rate.',
        keywords: ['hdfc fd calculator', 'hdfc bank fd calculator', 'hdfc fd interest calculator', 'hdfc fd maturity calculator', 'hdfc fixed deposit rates'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'rd-calculator', 'ppf-calculator']
      },
      {
        id: 'icici-fd-calculator',
        name: 'ICICI FD Calculator',
        description: 'ICICI Bank FD calculator with quick presets for common tenures. Compute maturity, interest, and effective annual rate with quarterly compounding.',
        keywords: ['icici fd calculator', 'icici bank fd calculator', 'icici fd interest calculator', 'icici fd maturity calculator', 'icici fixed deposit rates'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'rd-calculator', 'ppf-calculator']
      },
      {
        id: 'axis-fd-calculator',
        name: 'Axis Bank FD Calculator',
        description: 'Axis Bank FD calculator with presets for 1–5 year tenures. Calculate maturity, interest, and effective annual rate.',
        keywords: ['axis fd calculator', 'axis bank fd calculator', 'axis fd interest calculator', 'axis fd maturity calculator', 'axis fixed deposit rates'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'rd-calculator', 'ppf-calculator']
      },
      {
        id: 'post-office-fd-calculator',
        name: 'Post Office FD Calculator',
        description: 'Post Office Time Deposit (TD) calculator for 1–5 year tenures. Calculate maturity, interest, and effective annual rate.',
        keywords: ['post office fd calculator', 'post office time deposit calculator', 'post office td interest calculator', 'post office 5 year td rate'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'rd-calculator', 'post-office-schemes-calculator', 'ppf-calculator']
      },
      {
        id: 'yes-bank-fd-calculator',
        name: 'YES Bank FD Calculator',
        description: 'YES Bank Fixed Deposit calculator for 1–5 year tenures. Calculate maturity, interest earned, and effective annual rate.',
        keywords: ['yes bank fd calculator', 'yes bank fd interest calculator', 'yes bank fd maturity calculator', 'yes bank fixed deposit rates'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'rd-calculator', 'ppf-calculator']
      },
      {
        id: 'kotak-fd-calculator',
        name: 'Kotak FD Calculator',
        description: 'Kotak Mahindra Bank FD calculator with presets for common tenures. Calculate maturity, interest, and effective annual rate.',
        keywords: ['kotak fd calculator', 'kotak bank fd calculator', 'kotak fd interest calculator', 'kotak fd maturity calculator', 'kotak fixed deposit rates'],
        category: 'Investment Calculators',
        relatedCalculators: ['fd-calculator', 'rd-calculator', 'ppf-calculator']
      },
      { id: 'future-value-calculator', name: 'Future Value Calculator', description: 'Future value calculator to estimate how a current investment can grow over time with assumed annual returns.', keywords: ['future value calculator india', 'investment future value calculator', 'goal corpus projection calculator', 'time value of money calculator', 'lumpsum growth calculator'], category: 'Investment Calculators', relatedCalculators: ['compound-interest-calculator', 'sip-calculator', 'financial-goal-calculator'] },
      { id: 'rd-calculator', name: 'RD Calculator', description: 'RD calculator India to estimate recurring deposit maturity amount, contribution split, and post-tax planning readiness for monthly savings goals.', keywords: ['rd calculator india 2026', 'recurring deposit maturity calculator india', 'monthly rd interest calculator', 'post office rd calculator 5 year', 'bank recurring deposit return calculator'], category: 'Investment Calculators', relatedCalculators: ['fd-calculator', 'ppf-calculator', 'sip-calculator', 'post-office-calculator', 'financial-goal-calculator'] },
      { id: 'liquid-fund-calculator',
        url: '/tools/liquid-fund-calculator', name: 'Liquid Fund Calculator', description: 'Compare Liquid Mutual Fund returns against a standard savings account. See how much extra wealth you can build with idle cash.', keywords: ['liquid fund vs savings account calculator', 'best liquid fund return calculator 2026', 'liquid fund post tax return calculator india', 'liquid fund calculator online', 'emergency fund calculator'], category: 'Investment Calculators', relatedCalculators: ['sip-calculator', 'fd-calculator', 'mutual-fund-returns-calculator'] }
    ]
  },
  // Tax Calculators
  {
    id: 'tax-calculators',
    name: 'Tax Calculators',
    description: 'Calculate your tax liability and plan your taxes with our comprehensive tax calculators',
    calculators: [
      {"id": "senior-citizen-tax-saving-80ttb-calculator", "name": "Senior Citizen Tax Saving 80TTB Calculator", "seoTitle": "Senior Citizen 80TTB Calculator 2026 - FD Byaaj Par 50000 Chhoot | MoneyCal", "hinglishTitle": "60 साल से ऊपर हैं तो FD के ब्याज पर ₹50,000 की छूट कैसे मिलेगी? वरिष्ठ नागरिक टैक्स बचत का हिसाब", "description": "वरिष्ठ नागरिकों के लिए धारा 80TTB में जमा ब्याज पर ₹50,000 तक की कटौती और एडवांस टैक्स से छूट का हिसाब, पुरानी बनाम नई व्यवस्था समेत।", "keywords": ["80ttb calculator", "senior citizen tax saving", "fd byaj par tax chhoot", "varishth nagrik tax", "80ttb 50000 deduction", "senior citizen advance tax exemption", "pension tax calculator hindi"], "category": "Tax Calculators", "primaryKeyword": "80ttb calculator", "introduction": "60 वर्ष या उससे अधिक आयु के निवासी वरिष्ठ नागरिकों को आयकर में एक खास राहत मिलती है — धारा 80TTB के तहत बैंक, सहकारी बैंक और डाकघर की जमाओं (बचत खाता, FD, RD) के ब्याज पर साल में ₹50,000 तक की कटौती। यानी अगर आपकी FD और बचत खाते से कुल ₹67,500 ब्याज आया, तो ₹50,000 घटकर सिर्फ ₹17,500 ही टैक्स योग्य आय में जुड़ेगा। 27 दिसंबर 2026 की स्थिति में सीमा ₹50,000 ही है; Income-tax Act, 2025 में यह प्रावधान अब धारा 153 में है। ध्यान दें, यह कटौती सिर्फ पुरानी टैक्स व्यवस्था में मिलती है — नई व्यवस्था (डिफॉल्ट) में 80TTB उपलब्ध नहीं है, इसलिए व्यवस्था चुनने से पहले दोनों का हिसाब जरूर लगाएं।\n\nदूसरी बड़ी राहत एडवांस टैक्स की है। अगर वरिष्ठ नागरिक की कोई व्यवसाय या पेशे से आय नहीं है, तो उन्हें एडवांस टैक्स की किस्तें भरनी ही नहीं पड़तीं (पुरानी धारा 207, अब धारा 403(3)) — पेंशन, ब्याज, किराया और कैपिटल गेन कितना भी हो, टैक्स रिटर्न भरते समय सेल्फ-असेसमेंट टैक्स के रूप में दिया जा सकता है और 234B/234C का ब्याज भी नहीं लगता। लेकिन शर्त सख्त है: सलाहकार फीस जैसी छोटी सी पेशेवर आय भी हो तो यह राहत खत्म हो जाती है।\n\nएक और बात जो अक्सर गलत समझी जाती है — 80TTB के साथ 80TTA (बचत ब्याज पर ₹10,000) अलग से नहीं मिलती; वरिष्ठ नागरिक के लिए 80TTB ही एकमात्र जमा-ब्याज कटौती है। कंपनी FD या NBFC जमा का ब्याज इस कटौती में नहीं आता। अगर कुल टैक्स देयता शून्य बनती है तो बैंक में Form 15H देकर TDS भी रुकवाया जा सकता है, और वरिष्ठ नागरिकों के लिए बैंक ब्याज पर TDS की सीमा भी सामान्य से ऊंची रखी गई है।\n\nयह कैलकुलेटर आपका कुल जमा ब्याज, पेंशन व अन्य आय और आयु लेकर 80TTB कटौती, टैक्स योग्य ब्याज और अनुमानित टैक्स बचत दिखाता है। पुरानी व्यवस्था में 60+ के लिए मूल छूट सीमा ₹3 लाख और 80+ के लिए ₹5 लाख है, जबकि नई व्यवस्था में सबके लिए ₹4 लाख और ₹12 लाख तक रिबेट का लाभ है — इसलिए कई पेंशनभोगियों के लिए नई व्यवस्था फिर भी सस्ती पड़ती है। कैलकुलेटर का नतीजा दोनों व्यवस्थाओं की तुलना के साथ देखें।", "howToSteps": [{"step": "आयु और निवासी स्थिति डालें", "description": "60 वर्ष या अधिक के निवासी ही 80TTB के पात्र हैं; 80+ पर मूल छूट सीमा और ऊंची है।"}, {"step": "जमा ब्याज भरें", "description": "बैंक, सहकारी बैंक और डाकघर की FD, RD व बचत खाते का कुल वार्षिक ब्याज डालें।"}, {"step": "अन्य आय डालें", "description": "पेंशन, किराया आदि आय भरें और बताएं कि व्यवसाय/पेशे से आय है या नहीं।"}, {"step": "कटौती और बचत देखें", "description": "80TTB कटौती, टैक्स योग्य ब्याज और एडवांस टैक्स छूट की स्थिति दिखेगी।"}], "faqs": [{"question": "80TTB में कितनी कटौती मिलती है?", "answer": "बैंक, सहकारी बैंक और डाकघर की जमाओं के ब्याज पर साल में अधिकतम ₹50,000 तक, सिर्फ पुरानी टैक्स व्यवस्था में। कंपनी या NBFC जमा का ब्याज इसमें नहीं आता।"}, {"question": "क्या 80TTA और 80TTB दोनों मिलेंगे?", "answer": "नहीं। वरिष्ठ नागरिक 80TTB लेते हैं, उसके ऊपर 80TTA की ₹10,000 कटौती अलग से नहीं मिलती।"}, {"question": "क्या वरिष्ठ नागरिकों को एडवांस टैक्स भरना पड़ता है?", "answer": "अगर व्यवसाय या पेशे से कोई आय नहीं है तो नहीं — टैक्स रिटर्न के समय दिया जा सकता है और 234B/234C ब्याज भी नहीं लगता। पेशेवर आय होते ही यह छूट खत्म हो जाती है।"}, {"question": "नई टैक्स व्यवस्था में 80TTB मिलेगा क्या?", "answer": "नहीं, नई व्यवस्था में यह कटौती उपलब्ध नहीं है। फिर भी ₹4 लाख मूल छूट और ₹12 लाख तक रिबेट के कारण कई वरिष्ठ नागरिकों के लिए नई व्यवस्था सस्ती पड़ सकती है — दोनों का हिसाब लगाकर चुनें।"}, {"question": "TDS रुकवाने के लिए क्या करें?", "answer": "अगर वर्ष की कुल अनुमानित टैक्स देयता शून्य है तो 60+ निवासी बैंक में Form 15H देकर ब्याज पर TDS रुकवा सकते हैं।"}], "relatedCalculators": ["fd-calculator", "income-tax-calculator", "section-80d-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "80TTB कटौती = न्यूनतम(कुल जमा ब्याज, ₹50,000), केवल पुरानी व्यवस्था में। टैक्स योग्य ब्याज = कुल जमा ब्याज − कटौती। टैक्स बचत = कटौती × सीमांत स्लैब दर (सेस समेत)। एडवांस टैक्स छूट: निवासी वरिष्ठ नागरिक और व्यवसाय/पेशे से आय शून्य हो तो लागू।"},
      {"id": "gst-2-0-slab-savings-calculator", "name": "GST 2.0 Slab Savings Calculator", "seoTitle": "GST 2.0 Savings Calculator 2026 - Nayi Slab 5% 18% 40% Par Bachat | MoneyCal", "hinglishTitle": "GST 2.0 के बाद आपकी खरीद कितनी सस्ती हुई? पुरानी और नई स्लैब से कीमत का फर्क निकालें", "description": "GST 2.0 की नई स्लैब 5%, 18% और 40% के बाद किसी सामान की कीमत में कितनी बचत या बढ़ोतरी हुई, पुरानी दर से तुलना करके निकालें।", "keywords": ["gst 2.0 calculator", "gst nayi slab 5 18 40", "gst bachat calculator", "gst rate change price", "56th gst council", "gst calculator hindi", "saman kitna sasta hua gst"], "category": "Tax Calculators", "primaryKeyword": "gst 2.0 calculator", "introduction": "22 सितंबर 2025 से भारत में GST 2.0 लागू है — 56वीं GST काउंसिल के फैसले के बाद पुरानी चार स्लैब (5%, 12%, 18%, 28%) खत्म होकर मुख्य रूप से दो दरें रह गई हैं: जरूरी सामान पर 5% और अधिकांश वस्तुओं-सेवाओं पर 18%, जबकि लग्जरी और हानिकारक (sin) सामान पर 40% की विशेष दर है। सोने-चांदी पर 3% जैसी कुछ विशेष दरें अलग से बनी हुई हैं और व्यक्तिगत स्वास्थ्य व जीवन बीमा प्रीमियम पर GST पूरी तरह खत्म (शून्य) कर दिया गया है। 27 दिसंबर 2026 की स्थिति में यही ढांचा चल रहा है।\n\nआम खरीदारी पर असर साफ दिखता है। टूथपेस्ट, साबुन, शैम्पू जैसे सामान 18% से घटकर 5% पर आ गए, मक्खन-घी-चीज 12% से 5% पर, और AC, टीवी, सीमेंट, छोटी कारें व 350cc तक की बाइक 28% से घटकर 18% पर आ गईं। उल्टी तरफ, तंबाकू, पान मसाला, मीठे कार्बोनेटेड पेय और लग्जरी गाड़ियां 40% स्लैब में चली गई हैं, यानी वहां कीमत बढ़ी है। इसलिए 'GST घटा तो सब सस्ता' वाली धारणा हर सामान पर सही नहीं बैठती — असली फर्क सामान की पुरानी और नई दर से तय होता है।\n\nहिसाब का सही तरीका यह है कि पहले MRP या बिल कीमत से टैक्स-रहित मूल कीमत निकालें, फिर उस पर नई दर लगाएं। उदाहरण: ₹118 का टूथपेस्ट पुरानी 18% दर पर मूल कीमत ₹100 थी; नई 5% दर पर वही सामान ₹105 का होना चाहिए — यानी ₹13 की बचत, बशर्ते कंपनी ने दर कटौती का लाभ ग्राहक तक पहुंचाया हो। अगर दुकानदार अब भी पुरानी कीमत ले रहा है, तो यह कैलकुलेटर आपको सही कीमत का अंदाजा देकर सवाल पूछने का आधार देता है।\n\nयह कैलकुलेटर पुरानी कीमत, पुरानी GST दर और नई GST दर लेकर नई सही कीमत, बचत या बढ़ोतरी की रकम और प्रतिशत तीनों दिखाता है। ध्यान रखें कि किसी सामान की सटीक दर उसके HSN कोड और विवरण पर निर्भर करती है, इसलिए बड़ी खरीद से पहले GST दर सूची में सामान की श्रेणी जरूर जांच लें। कंपनियों के लिए इनपुट टैक्स क्रेडिट और अनुबंधों में कीमत समायोजन के नियम अलग से लागू होते हैं।", "howToSteps": [{"step": "पुरानी कीमत डालें", "description": "GST समेत वह कीमत भरें जो आप पहले चुकाते थे या MRP पर छपी है।"}, {"step": "पुरानी GST दर चुनें", "description": "सामान पर पहले लगने वाली दर चुनें — 5%, 12%, 18% या 28%।"}, {"step": "नई GST दर चुनें", "description": "GST 2.0 के बाद की दर चुनें — 0%, 5%, 18% या 40%।"}, {"step": "बचत या बढ़ोतरी देखें", "description": "नई सही कीमत के साथ रुपये और प्रतिशत में फर्क दिखेगा।"}], "faqs": [{"question": "GST 2.0 में अब कौन सी स्लैब हैं?", "answer": "मुख्य रूप से 5% (जरूरी सामान), 18% (अधिकांश वस्तु-सेवाएं) और 40% (लग्जरी व हानिकारक सामान)। इसके अलावा कुछ चीजें शून्य दर पर हैं और सोने-चांदी पर 3% जैसी विशेष दरें हैं।"}, {"question": "GST 2.0 कब से लागू हुआ?", "answer": "56वीं GST काउंसिल (3 सितंबर 2025) के फैसले के बाद नई दरें 22 सितंबर 2025 से लागू हुईं।"}, {"question": "कौन सा सामान सस्ता हुआ और कौन सा महंगा?", "answer": "रोजमर्रा का सामान, दवाएं, AC-टीवी, सीमेंट और छोटी गाड़ियां सस्ती श्रेणी में आईं। तंबाकू, पान मसाला, मीठे कार्बोनेटेड पेय और लग्जरी गाड़ियां 40% स्लैब में जाकर महंगी हुईं।"}, {"question": "बीमा प्रीमियम पर GST कितना है?", "answer": "व्यक्तिगत स्वास्थ्य और जीवन बीमा पॉलिसियों पर 22 सितंबर 2025 से GST शून्य है; पहले 18% लगता था। ग्रुप पॉलिसियों पर यह छूट नहीं है।"}, {"question": "दुकानदार पुरानी कीमत ले रहा हो तो क्या करें?", "answer": "पहले इस कैलकुलेटर से नई सही कीमत निकालें, फिर बिल पर GST दर जांचकर दुकानदार से दर कटौती का लाभ मांगें। दर HSN श्रेणी से तय होती है, इसलिए सामान की श्रेणी की पुष्टि कर लें।"}], "relatedCalculators": ["gst-calculator", "gst-seller-calculator", "income-tax-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "मूल कीमत = पुरानी कीमत ÷ (1 + पुरानी दर/100)। नई कीमत = मूल कीमत × (1 + नई दर/100)। बचत = पुरानी कीमत − नई कीमत (ऋणात्मक हो तो बढ़ोतरी)। प्रतिशत फर्क = बचत ÷ पुरानी कीमत × 100।"},
      {"id": "stcg-ltcg-equity-tax-calculator", "name": "STCG LTCG Equity Tax Calculator", "seoTitle": "STCG LTCG Tax Calculator 2026 - Share Mutual Fund Tax 20% 12.5% | MoneyCal", "hinglishTitle": "शेयर और इक्विटी म्यूचुअल फंड बेचने पर टैक्स कितना कटेगा? STCG 20% और LTCG 12.5% का पूरा हिसाब", "description": "लिस्टेड शेयर और इक्विटी म्यूचुअल फंड पर STCG 20% और ₹1.25 लाख से ऊपर LTCG 12.5% टैक्स का हिसाब, सेस समेत तुरंत निकालें।", "keywords": ["stcg ltcg calculator", "share bechne par tax", "equity mutual fund tax hindi", "ltcg 1.25 lakh exemption", "stcg 20 percent", "section 111a 112a", "share tax calculator india"], "category": "Tax Calculators", "primaryKeyword": "stcg ltcg calculator", "introduction": "शेयर बाजार से कमाई पर टैक्स की दर इस बात पर निर्भर करती है कि आपने शेयर कितने समय रखे। लिस्टेड शेयर और इक्विटी म्यूचुअल फंड 12 महीने या उससे कम रखकर बेचे तो लाभ शॉर्ट टर्म (STCG) है और 23 जुलाई 2024 से इस पर 20% टैक्स लगता है। 12 महीने से ज्यादा रखकर बेचे तो लाभ लॉन्ग टर्म (LTCG) है, जिस पर हर वित्त वर्ष में पहले ₹1.25 लाख तक कोई टैक्स नहीं और उससे ऊपर के लाभ पर 12.5% टैक्स लगता है। 27 दिसंबर 2026 की स्थिति में यही दरें चल रही हैं; Income-tax Act, 2025 में ये प्रावधान अब धारा 196 और 198 में हैं, पहले ये धारा 111A और 112A कहलाते थे।\n\nदो बातें निवेशक अक्सर भूल जाते हैं। पहली, ₹1.25 लाख की छूट हर शेयर या हर फंड पर अलग नहीं मिलती — यह प्रति व्यक्ति, प्रति वित्त वर्ष, सभी लिस्टेड शेयरों और इक्विटी फंडों के कुल LTCG पर एक बार मिलती है, और इस्तेमाल न हो तो अगले साल आगे नहीं बढ़ती। दूसरी, नई टैक्स व्यवस्था में ₹12 लाख तक की आय पर मिलने वाली धारा 87A की छूट (रिबेट) इन विशेष दर वाले कैपिटल गेन के टैक्स पर लागू नहीं होती। ऊपर से टैक्स पर 4% सेस और ऊंची आय पर सरचार्ज (इन गेन पर अधिकतम 15%) भी जुड़ता है।\n\nउदाहरण से समझें: आपने एक साल में इक्विटी फंड से ₹3 लाख का LTCG कमाया, तो टैक्स सिर्फ ₹3,00,000 − ₹1,25,000 = ₹1,75,000 पर 12.5% = ₹21,875, सेस समेत लगभग ₹22,750। वहीं अगर यही ₹3 लाख का लाभ 8 महीने में कमाया होता, तो STCG पर 20% से टैक्स ₹60,000, सेस समेत ₹62,400 होता। यही वजह है कि बेचने से पहले होल्डिंग अवधि देखना हजारों रुपये बचा सकता है — कभी-कभी कुछ हफ्ते रुककर 12 महीने पूरे करना ही सबसे बड़ी टैक्स बचत होती है।\n\nयह कैलकुलेटर आपके STCG और LTCG दोनों डालकर कुल टैक्स, सेस समेत, एक साथ दिखाता है। शर्त यह है कि लेनदेन मान्यता प्राप्त स्टॉक एक्सचेंज पर हुआ हो और STT कटा हो। डेट म्यूचुअल फंड (1 अप्रैल 2023 के बाद खरीदे) पर यह दर नहीं लगती, वहां लाभ स्लैब के अनुसार टैक्सेबल होता है। घाटे की स्थिति में सेट-ऑफ और कैरी-फॉरवर्ड के नियम अलग हैं, उनके लिए रिटर्न भरते समय सलाह लेना बेहतर है।", "howToSteps": [{"step": "STCG की रकम डालें", "description": "12 महीने या कम रखकर बेचे शेयर/इक्विटी फंड से हुआ कुल लाभ भरें।"}, {"step": "LTCG की रकम डालें", "description": "12 महीने से ज्यादा रखकर बेचे निवेश से हुआ कुल लाभ भरें; ₹1.25 लाख छूट अपने आप घटेगी।"}, {"step": "सेस और सरचार्ज चुनें", "description": "4% सेस जुड़ेगा; कुल आय ज्यादा हो तो सरचार्ज का विकल्प भी चुन सकते हैं।"}, {"step": "कुल टैक्स देखें", "description": "दोनों गेन का टैक्स अलग-अलग और कुल देय रकम एक साथ दिखेगी।"}], "faqs": [{"question": "शेयर पर STCG और LTCG की दर क्या है?", "answer": "12 महीने या कम होल्डिंग पर STCG 20%, 12 महीने से ज्यादा पर LTCG ₹1.25 लाख से ऊपर के लाभ पर 12.5%। दोनों पर 4% सेस अलग से लगता है और STT कटा होना जरूरी है।"}, {"question": "₹1.25 लाख की छूट हर फंड पर अलग मिलती है क्या?", "answer": "नहीं, यह छूट प्रति व्यक्ति प्रति वित्त वर्ष एक बार मिलती है, सभी लिस्टेड शेयरों और इक्विटी फंडों के कुल LTCG पर। बची हुई छूट अगले साल नहीं जाती।"}, {"question": "क्या ₹12 लाख तक टैक्स-फ्री वाली रिबेट शेयर के लाभ पर भी मिलेगी?", "answer": "नहीं। धारा 87A की रिबेट विशेष दर वाले कैपिटल गेन (STCG 20% और LTCG 12.5%) के टैक्स पर लागू नहीं होती।"}, {"question": "डेट म्यूचुअल फंड पर यही दर लगेगी क्या?", "answer": "नहीं। 1 अप्रैल 2023 के बाद खरीदे डेट फंड का लाभ होल्डिंग अवधि चाहे जितनी हो, आपके स्लैब के अनुसार टैक्सेबल होता है।"}, {"question": "बेचने से पहले 12 महीने पूरे करने का फायदा कितना है?", "answer": "₹3 लाख लाभ पर STCG टैक्स सेस समेत करीब ₹62,400 बनता है, जबकि LTCG में वही टैक्स करीब ₹22,750 रह जाता है — यानी लगभग ₹40,000 की बचत सिर्फ होल्डिंग अवधि पूरी करने से।"}], "relatedCalculators": ["capital-gains-tax-calculator", "mutual-fund-returns-calculator", "brokerage-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "STCG टैक्स = STCG × 20%। LTCG टैक्स = अधिकतम(0, LTCG − ₹1,25,000) × 12.5%। कुल टैक्स = (STCG टैक्स + LTCG टैक्स) × (1 + सरचार्ज दर) × 1.04 (4% सेस)। सरचार्ज इन विशेष-दर गेन पर अधिकतम 15% तक सीमित है।"},
      {"id": "education-loan-tax-80e-calculator", "name": "Education Loan Tax 80E Calculator", "seoTitle": "Education Loan 80E Tax Calculator - Byaaj Par Kitni Tax Bachat Hogi | MoneyCal", "hinglishTitle": "शिक्षा ऋण के ब्याज पर धारा 80E में कितनी टैक्स बचत होगी?", "description": "Section 80E calculator se education loan ke byaaj par milne wali tax chhoot aur asal bachat jaanein. Bina kisi limit ke 8 saal tak ke fayde ka hisaab lagayein.", "keywords": ["80e education loan calculator", "education loan tax benefit", "section 80e deduction limit", "shiksha rin byaaj tax chhoot", "education loan interest deduction hindi", "80e deduction old regime"], "category": "Tax Calculators", "primaryKeyword": "80e education loan calculator", "introduction": "उच्च शिक्षा के लिए लिया गया ऋण केवल पढ़ाई का खर्च नहीं उठाता, उसके ब्याज पर कर लाभ भी देता है। धारा 80E के तहत शिक्षा ऋण पर चुकाया गया पूरा ब्याज आपकी कर-योग्य आय से घटाया जा सकता है — इस पर कोई अधिकतम सीमा नहीं है। यह लाभ ऋण चुकौती शुरू होने वाले वर्ष से लेकर अधिकतम आठ कर निर्धारण वर्षों तक मिलता है, बशर्ते ब्याज का भुगतान उसी अवधि में किया गया हो। ध्यान रहे, मूलधन की किस्त पर यह छूट नहीं मिलती, केवल ब्याज वाला हिस्सा ही कटौती योग्य है, और यह लाभ पुराने कर regime में उपलब्ध है। ऋण स्वयं, जीवनसाथी, बच्चों या जिनके आप अभिभावक हैं उनकी उच्च शिक्षा के लिए, भारत या विदेश में, लिया गया हो सकता है। यह कैलकुलेटर वार्षिक ब्याज भुगतान और आपका कर स्लैब लेकर कटौती की रकम और वास्तविक टैक्स बचत निकालता है, ताकि बैंक से ब्याज प्रमाणपत्र लेकर रिटर्न में सही दावा किया जा सके।", "howToSteps": [{"step": "वार्षिक ब्याज डालें", "description": "बैंक के ब्याज प्रमाणपत्र के अनुसार साल भर में चुकाया ब्याज भरें।"}, {"step": "कर स्लैब चुनें", "description": "पुराने regime में अपना सीमांत कर स्लैब चुनें।"}, {"step": "चुकौती वर्ष बताएं", "description": "ऋण चुकौती शुरू हुए कितने वर्ष हुए, यह डालें; लाभ आठ वर्ष तक है।"}, {"step": "बचत देखें", "description": "कटौती योग्य रकम और अनुमानित टैक्स बचत का परिणाम देखें।"}], "faqs": [{"question": "80E में कटौती की अधिकतम सीमा क्या है?", "answer": "कोई मौद्रिक सीमा नहीं है; चुकाया गया पूरा ब्याज कटौती योग्य है, बशर्ते शर्तें पूरी हों।"}, {"question": "यह लाभ कितने वर्षों तक मिलता है?", "answer": "चुकौती शुरू होने वाले वर्ष से अधिकतम आठ कर निर्धारण वर्षों तक, या ब्याज पूरी तरह चुक जाने तक, जो भी पहले हो।"}, {"question": "क्या मूलधन पर भी छूट मिलती है?", "answer": "नहीं, धारा 80E में केवल ब्याज पर कटौती मिलती है। मूलधन की किस्त पर इस धारा में लाभ नहीं है।"}, {"question": "किसकी शिक्षा के लिए ऋण पर लाभ मिलेगा?", "answer": "स्वयं, जीवनसाथी, बच्चों या जिनके आप कानूनी अभिभावक हैं, उनकी उच्च शिक्षा के लिए लिए गए ऋण पर, भारत या विदेश दोनों में।"}, {"question": "क्या नए कर regime में 80E मिलेगा?", "answer": "80E कटौती पुराने कर regime में उपलब्ध है। नया regime चुनने से पहले दोनों में कुल कर की तुलना कर लें।"}], "relatedCalculators": ["education-loan-calculator", "income-tax-calculator", "section-80c-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: कटौती = वर्ष में चुकाया गया शिक्षा ऋण ब्याज (बिना सीमा, अधिकतम आठ वर्षों तक); टैक्स बचत = कटौती × सीमांत कर स्लैब (उपकर सहित अनुमान)। मूलधन कटौती में शामिल नहीं है।"},
      {"id": "itr-late-fee-234f-calculator", "name": "ITR Late Fee 234F Calculator", "seoTitle": "ITR Late Fee 234F Calculator - Der Se Return Bharne Ki Fees Janein | MoneyCal", "hinglishTitle": "ITR देर से भरने पर धारा 234F में कितनी लेट फीस और ब्याज लगेगा?", "description": "ITR late fee 234F calculator se jaanein der se return bharne par 1000 ya 5000 ki fees aur 234A byaaj kitna lagega. Apni kul aay daalkar turant hisaab lagayein.", "keywords": ["itr late fee calculator", "234f late fee 5000", "belated return fees", "itr der se bharne par jurmana", "234a interest late filing", "income tax late filing fees"], "category": "Tax Calculators", "primaryKeyword": "itr late fee calculator", "introduction": "आयकर रिटर्न तय तारीख के बाद भरने पर दो तरह का खर्च आता है — धारा 234F के तहत तय लेट फीस और बकाया कर पर धारा 234A का ब्याज। लेट फीस आपकी कुल आय पर निर्भर करती है: कुल आय ₹5 लाख तक हो तो फीस ₹1,000 और उससे अधिक हो तो ₹5,000 लगती है। यह फीस देरी के महीनों के साथ नहीं बढ़ती, एक बार की तय रकम है। असली बोझ अक्सर ब्याज का होता है, जो बकाया कर पर 1% प्रति माह या उसके भाग के हिसाब से देय तारीख के अगले दिन से रिटर्न भरने की तारीख तक लगता है। यह कैलकुलेटर कुल आय, बकाया कर और देरी के महीने लेकर फीस और ब्याज दोनों अलग-अलग दिखाता है। यदि रिटर्न भरना ही अनिवार्य नहीं था और कुल आय मूल छूट सीमा से नीचे है, तो लेट फीस नहीं लगती — यह बात भी परिणाम में स्पष्ट की जाती है ताकि आप बेवजह घबराएं नहीं।", "howToSteps": [{"step": "कुल आय डालें", "description": "अपनी कुल कर-योग्य आय रुपये में भरें, इसी से फीस तय होगी।"}, {"step": "बकाया कर बताएं", "description": "TDS और एडवांस टैक्स घटाने के बाद बचा कर डालें।"}, {"step": "देरी के महीने चुनें", "description": "देय तारीख से रिटर्न भरने तक कितने महीने की देरी हुई, यह भरें।"}, {"step": "कुल खर्च देखें", "description": "234F फीस, 234A ब्याज और कुल देय रकम का ब्योरा देखें।"}], "faqs": [{"question": "234F लेट फीस कितनी लगती है?", "answer": "कुल आय ₹5 लाख तक हो तो ₹1,000 और उससे अधिक हो तो ₹5,000। यह तय फीस है, देरी बढ़ने से नहीं बढ़ती।"}, {"question": "क्या लेट फीस के साथ ब्याज भी लगेगा?", "answer": "यदि बकाया कर है तो धारा 234A के तहत 1% प्रति माह ब्याज भी लगेगा। कर पूरा भरा हो तो ब्याज नहीं लगेगा, केवल फीस लगेगी।"}, {"question": "आय छूट सीमा से नीचे हो तो फीस लगेगी क्या?", "answer": "यदि रिटर्न भरना अनिवार्य नहीं था और कुल आय मूल छूट सीमा से नीचे है, तो 234F फीस नहीं लगती।"}, {"question": "बेलेटेड रिटर्न कब तक भर सकते हैं?", "answer": "आमतौर पर संबंधित कर वर्ष के 31 दिसंबर तक या assessment से पहले, जो भी पहले हो। हर साल की अधिसूचित तारीख जरूर जांचें।"}, {"question": "नए अधिनियम में 234F की धारा क्या है?", "answer": "कर वर्ष 2026-27 से आयकर अधिनियम 2025 की धारा 428 में यही फीस है और रकम वही ₹1,000 या ₹5,000 है।"}], "relatedCalculators": ["income-tax-calculator", "advance-tax-calculator", "tds-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: 234F फीस = ₹1,000 (कुल आय ₹5 लाख तक) या ₹5,000 (उससे अधिक); 234A ब्याज = बकाया कर × 1% × देरी के महीने (महीने का भाग भी पूरा महीना)। कुल खर्च = फीस + ब्याज।"},
      {"id": "advance-tax-interest-234c-calculator", "name": "Advance Tax Interest 234C Calculator", "seoTitle": "Advance Tax Interest 234C Calculator - Kist Der Se Bharne Par Byaaj Janein | MoneyCal", "hinglishTitle": "एडवांस टैक्स की किस्त देर से भरने पर धारा 234C में कितना ब्याज लगेगा?", "description": "Section 234C calculator se advance tax kist der ya kam bharne par lagne wala 1% monthly byaaj jaanein. June, September, December, March dates ke saath.", "keywords": ["234c interest calculator", "advance tax interest calculator", "section 234c byaaj", "advance tax kist dates", "234b 234c difference hindi", "advance tax due dates 2026"], "category": "Tax Calculators", "primaryKeyword": "234c interest calculator", "introduction": "जिनकी कर देनदारी TDS घटाने के बाद ₹10,000 या अधिक है, उन्हें एडवांस टैक्स चार किस्तों में भरना होता है — 15 जून तक 15%, 15 सितंबर तक 45%, 15 दिसंबर तक 75% और 15 मार्च तक पूरा 100%। किसी किस्त में कमी रह जाए तो धारा 234C के तहत कमी वाली रकम पर 1% प्रति माह की दर से साधारण ब्याज लगता है; पहली तीन किस्तों पर तीन-तीन महीने और मार्च वाली किस्त पर एक महीने का ब्याज गिना जाता है। राहत भी है — जून तक कम से कम 12% और सितंबर तक कम से कम 36% भर दिया हो तो उस किस्त पर ब्याज नहीं लगता। यह कैलकुलेटर आपकी कुल कर देनदारी और हर तारीख तक भरी गई रकम लेकर किस्त-दर-किस्त कमी और ब्याज का पूरा ब्योरा देता है। फ्रीलांसर, व्यापारी और किराये या पूंजीगत लाभ वाली आय वालों के लिए यह हिसाब समय पर लगाना बेवजह के ब्याज से बचाता है।", "howToSteps": [{"step": "कुल कर देनदारी डालें", "description": "TDS घटाने के बाद पूरे साल की अनुमानित कर देनदारी भरें।"}, {"step": "भरी गई किस्तें बताएं", "description": "15 जून, 15 सितंबर, 15 दिसंबर और 15 मार्च तक भरी कुल रकम डालें।"}, {"step": "कमी देखें", "description": "हर किस्त में कितनी कमी रही और राहत की सीमा पार हुई या नहीं, यह देखें।"}, {"step": "ब्याज का ब्योरा लें", "description": "किस्त अनुसार 234C ब्याज और कुल देय ब्याज का परिणाम देखें।"}], "faqs": [{"question": "234C ब्याज की दर क्या है?", "answer": "कमी वाली रकम पर 1% प्रति माह साधारण ब्याज लगता है — पहली तीन किस्तों पर 3 महीने और अंतिम किस्त पर 1 महीने के लिए।"}, {"question": "एडवांस टैक्स किसे भरना होता है?", "answer": "जिसकी कर देनदारी TDS के बाद ₹10,000 या अधिक हो। बिना व्यापारिक आय वाले निवासी वरिष्ठ नागरिकों को छूट है।"}, {"question": "12% और 36% वाली राहत क्या है?", "answer": "जून तक कम से कम 12% और सितंबर तक कम से कम 36% कर भर दिया हो तो उन किस्तों की कमी पर 234C ब्याज नहीं लगता।"}, {"question": "234B और 234C में क्या फर्क है?", "answer": "234C किस्तों की देरी या कमी पर लगता है, जबकि 234B तब लगता है जब साल के अंत तक कुल एडवांस टैक्स assessed tax के 90% से कम रह जाए।"}, {"question": "नए आयकर अधिनियम में धारा बदली है क्या?", "answer": "कर वर्ष 2026-27 से आयकर अधिनियम 2025 लागू है, जिसमें 234C का प्रावधान धारा 425 में है; दर और तरीका वही है।"}], "relatedCalculators": ["advance-tax-calculator", "income-tax-calculator", "tds-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: हर किस्त की कमी = देय प्रतिशत (15%/45%/75%/100%) × कुल कर − उस तारीख तक भरी रकम; ब्याज = कमी × 1% × महीने (पहली तीन किस्तों पर 3, मार्च पर 1)। जून में 12% और सितंबर में 36% की राहत सीमा लागू होती है।"},
      {
        id: 'income-tax-calculator',
        url: '/tools/income-tax-calculator',
        name: 'Income Tax Calculator',
        description: 'Free Income Tax Calculator India – Calculate tax for FY 2025-26, FY 2026-27. Compare Old vs New Tax Regime, 80C, 80D, HRA, surcharge, rebate 87A. Income Tax Act 1961 compliant.',
        keywords: ['income tax calculator', 'income tax calculator india', 'old vs new tax regime calculator', 'income tax fy 2025-26', 'tax liability calculator', 'section 80c 80d calculator', 'income tax rebate 87a', 'tax calculator india free', 'income tax calculator 2026-27', 'salary income tax calculator'],
        category: 'Tax Calculators',
        relatedCalculators: ['hra-calculator', 'advance-tax-calculator', 'capital-gains-tax-calculator', 'tds-calculator', 'tax-saving-investment-calculator', 'nps-calculator', 'ppf-calculator'],
        faqs: [
          { question: 'Which is better for me: Old or New Tax Regime?', answer: 'The New Regime is better for most people without large investments (LIC, PPF) or Home Loans, as it offers lower slabs. The Old Regime is better if your total deductions (80C, HRA, 80D) exceed ₹3.75 - ₹4.25 Lakhs.' },
          { question: 'What are the New Income Tax Slabs for FY 2025-26?', answer: '₹0-4L: NIL, ₹4-8L: 5%, ₹8-12L: 10%, ₹12-16L: 15%, ₹16-20L: 20%, ₹20-24L: 25%, Above ₹24L: 30%. Surcharge applies above ₹50L.' },
          { question: 'How much is the Standard Deduction in 2025?', answer: 'The Standard Deduction for salaried individuals and pensioners has been increased to ₹75,000 in the New Regime, providing a direct tax saving.' },
          { question: 'Is income up to ₹12 Lakhs tax-free under the New Regime?', answer: 'Yes, due to the Section 87A rebate, if your total taxable income is up to ₹12,00,000 in the New Regime, your net tax liability becomes NIL.' },
          { question: 'Can I switch between Old and New regimes every year?', answer: 'Salaried individuals can switch every year at the time of filing ITR. However, for those with Business/Professional income, the switch is allowed only once in a lifetime.' },
          { question: 'What comes under Section 80C deductions?', answer: 'EPF, PPF, ELSS, LIC premium, NSC, SSY, and Home Loan Principal repayment qualify for a combined deduction of up to ₹1.5 Lakhs (Old Regime only).' },
          { question: 'How much tax can I save with Health Insurance (80D)?', answer: 'You can claim up to ₹25,000 for self/family and an additional ₹25,000-₹50,000 for parents, depending on their age. This is over and above 80C.' },
          { question: 'Is HRA taxable if I live with parents?', answer: 'You can claim HRA by paying rent to parents (if they own the house) and keeping valid rent receipts and bank transfer records. Parents must report this as rental income.' },
          { question: 'What is the tax on Long Term Capital Gains (LTCG) in 2025?', answer: 'LTCG on equity/mutual funds is now taxed at 12.5% for gains exceeding ₹1.25 Lakhs in a financial year.' },
          { question: 'Can I deduct Home Loan Interest under the New Regime?', answer: 'No. Deductions for home loan interest (Section 24b) and principal (80C) are NOT available in the New Regime. They are only for the Old Regime.' }
        ],
        info: [
          'Navigating the Union Budget 2025 changes requires a precise tool that compares both the Old and New Tax Regimes side-by-side. Our Income Tax Calculator is updated with the latest ₹75,000 standard deduction and the revised ₹12 Lakh NIL-tax limit for the new regime, ensuring you don\'t pay a single rupee more than necessary.',
          'The "Tipping Point" Analysis: For most taxpayers, the decision to stick with the Old Regime depends on "Total Deductions." If your deductions (80C + 80D + HRA + Interest) are less than ₹3.75 Lakhs, the New Regime is almost always more beneficial. Use our comparison engine to find your specific tipping point.',
          'The Power of Section 87A Rebate: Under the New Regime, the 87A rebate is a massive benefit for the middle class. By effectively making income up to ₹12 Lakhs tax-free, it has simplified tax filing for millions. Just above ₹12 lakh taxable income, marginal relief caps tax (before cess) at the amount by which income exceeds ₹12 lakh, so there is no sudden cliff.',
          'Maximizing Section 80C and 80D: In the Old Regime, you can reduce taxable income by ₹1.5L (80C) and up to ₹75k-1L (80D). Adding NPS (80CCD) gives an extra ₹50k benefit. This "Full Stack" deduction strategy can bring a ₹15L income down to a much lower tax bracket. Use the calculator to see the ROI of these investments after tax savings.',
          'HRA Exemption Math: HRA is calculated as the minimum of three values: Actual HRA received, Rent paid minus 10% of salary, or 40/50% of salary. Our calculator automates this complex logic, ensuring you claim the maximum possible exemption without manual errors.',
          'Beyond Salary: Income from Other Sources: Don\'t forget to include interest from Savings Accounts, FDs, and Dividends. While ₹10,000 in savings interest is exempt under 80TTA (Old Regime), FD interest is fully taxable. The New Regime does not offer 80TTA benefits. Our tool consolidates all income heads for a holistic tax view.',
          'Surcharge and Marginal Relief: For high-net-worth individuals (HNIs) earning over ₹50L, ₹1Cr, or ₹2Cr, surcharges can significantly increase the effective tax rate. We compute marginal relief automatically, preventing "tax spikes" where a small income increase leads to a disproportionately large tax bill.',
          'Final Checklist for ITR filing: Before you file, use our data to verify your Form 26AS, AIS, and TIS statements. Match your salary components (Special Allowance, LTA, Perquisites) with the calculator inputs to ensure your TDS matches your final liability.'
        ]
      },
      { id: 'income-tax-regime-comparison-calculator', name: 'Income Tax Regime Comparison Calculator', description: 'Compare old vs new tax regime in India with deductions, slab impact, surcharge, cess, and final tax outgo.', keywords: ['old vs new tax regime calculator india', 'income tax regime comparison fy 2026-27', 'which tax regime is better calculator', 'new regime vs old regime with deductions', 'tax liability comparison india'], category: 'Tax Calculators', relatedCalculators: ['income-tax-calculator', 'tax-saving-investment-calculator', 'section-80c-calculator', 'hra-exemption-calculator', 'section-80d-calculator'] },
      { 
        id: 'advance-tax-calculator', 
        name: 'Advance Tax Calculator', 
        description: 'Advance tax calculator for India with quarterly installment schedule for June, September, December, and March due dates.', 
        keywords: ['advance tax calculator india', 'advance tax installment calculator', 'quarterly advance tax due dates calculator', 'section 234b 234c interest calculator', 'advance tax payment planning'], 
        category: 'Tax Calculators', 
        relatedCalculators: ['income-tax-calculator', 'tds-calculator', 'income-tax-regime-comparison-calculator'],
        info: {
          title: "Advance Tax Calculator",
          description: "Plan your quarterly tax installments for FY 2026-27. Avoid 1% monthly interest under Section 234B/C by tracking your June, Sep, Dec, and March deadlines.",
          benefits: ["Instalment Split Analysis", "Penalty Prevention", "FY 2026-27 Compliant", "TDS/TCS Integration"],
          howToSteps: [
            { step: "Estimate Income", details: "Input your salary, business profits, and capital gains." },
            { step: "Add Deductions", details: "Include 80C, 80D, or Standard Deduction for a net estimate." },
            { step: "TDS/TCS Credits", details: "Subtract the tax already paid via salary or bank TDS." },
            { step: "View Breakup", details: "See the exact amounts due by the 15th of each quarter." }
          ],
          examples: [
            {
              scenario: "Freelance Income",
              inputs: [{ label: "Est. Income", value: "₹8L" }, { label: "TDS", value: "₹20k" }],
              result: "₹45,000 Advance Tax",
              explanation: "Since the net tax liability exceeds ₹10,000, advance tax installments are mandatory."
            }
          ],
          tips: ["Seniors without business income are exempt from advance tax.", "March 15th is the final deadline to avoid heavy penalties."],
          mistakes: ["Underestimating annual capital gains.", "Forgetting interest income from savings accounts."],
          faqs: [
            { question: "What counts as Advance Tax?", answer: "Any tax paid before the end of the financial year (March 31st) in prescribed installments." },
            { question: "Who must pay Advance Tax?", answer: "Anyone whose estimated tax liability after TDS exceeds ₹10,000 in a year." }
          ]
        }
      },
      {
        id: 'gst-calculator',
        url: '/gst-tools/gst-calculator',
        name: 'GST Calculator',
        description: 'GST calculator India (GST 2.0): add or remove 5%, 18% or 40% GST instantly with CGST, SGST and IGST split. Updated for slabs in force since 22 September 2025.',
        keywords: ['gst calculator india', 'gst inclusive exclusive calculator', 'cgst sgst igst calculator', 'gst calculator 5 18 40 percent india','gst 2.0 calculator september 2025', 'online gst breakup calculator', 'gst amount calculator', 'reverse gst calculator'],
        category: 'Tax Calculators',
        relatedCalculators: ['gst-seller-calculator', 'income-tax-calculator', 'profit-margin-calculator'],
        faqs: [
          { question: 'How do I calculate GST inclusive vs exclusive?', answer: 'Select whether you want to add GST to a base price or remove GST from an inclusive price.' },
          { question: 'What is the difference between CGST, SGST, and IGST?', answer: 'CGST and SGST apply to intra-state sales; IGST applies to inter-state sales.' },
          { question: 'Which GST rate should I use?', answer: 'Since 22 September 2025 the main GST slabs are 5% and 18%, with 40% for specified luxury/sin goods, 0% for exempt essentials, 3% for gold/silver and 0.25% for rough precious stones. The old 12% and 28% slabs were removed; always confirm your HSN/SAC rate on the GST portal.' },
          { question: 'Can I calculate GST for invoices quickly?', answer: 'Yes, the calculator provides an instant breakup you can use for invoice planning.' }
        ],
        info: [
          'GST calculation is simple once you know whether the price is inclusive or exclusive of tax. This calculator helps you convert between the two and shows the CGST/SGST or IGST split for quick invoice planning.',
          'Use the correct GST rate for your category of goods or services. If you are unsure, verify from the official GST portal or your tax consultant. A small rate mismatch can lead to incorrect invoice totals.',
          'For businesses, it is useful to test multiple prices to see how GST affects final customer price or margin. Combine this with the profit margin calculator to set the right base price.',
          'If you issue invoices across states, use IGST rates and verify place of supply rules. The calculator helps estimate values, but compliance needs official verification.'
        ]
      },
      { id: 'gst-seller-calculator', name: 'GST Calculator for Sellers', description: 'Business GST calculator with invoice-ready output for B2B and B2C transactions including state-wise tax split.', keywords: ['gst calculator for sellers india', 'gst invoice calculator b2b b2c', 'seller gst calculation tool', 'gst invoice breakup cgst sgst igst', 'business gst compliance calculator'], category: 'Tax Calculators', relatedCalculators: ['gst-calculator', 'profit-margin-calculator', 'break-even-calculator'] },
      { id: 'tds-calculator', name: 'TDS Calculator', description: 'TDS calculator India for salary, professional fees, rent, interest, commission, and other payment categories.', keywords: ['tds calculator india', 'tax deducted at source calculator', 'section 192 194a 194j tds calculator', 'salary rent interest tds calculator', 'withholding tax calculator india'], category: 'Tax Calculators', relatedCalculators: ['income-tax-calculator', 'advance-tax-calculator', 'income-tax-regime-comparison-calculator'] },
      { id: 'capital-gains-tax-calculator', name: 'Capital Gains Tax Calculator', description: 'Calculate capital gains tax for equity, mutual funds, property, and other assets with LTCG and STCG rules.', keywords: ['capital gains tax calculator india', 'ltcg stcg calculator india', 'equity mutual fund capital gains tax', 'property capital gain tax calculator', 'investment gains tax calculator'], category: 'Tax Calculators', relatedCalculators: ['capital-gains-tax-advanced-calculator', 'income-tax-calculator', 'tds-calculator'] },
      { id: 'capital-gains-tax-advanced-calculator', name: 'Capital Gains Tax Advanced Calculator', description: 'Advanced capital gains calculator with holding period checks, indexation scenarios, and asset-specific tax treatment.', keywords: ['advanced capital gains tax calculator india', 'indexation capital gains calculator', 'asset wise ltcg stcg calculator', 'property gold debt equity gains tax calculator', 'capital gains with indexation calculator india'], category: 'Tax Calculators', relatedCalculators: ['capital-gains-tax-calculator', 'income-tax-calculator', 'gold-etf-vs-physical-calculator'] },
      { id: 'tax-saving-investment-calculator', name: 'Tax Saving Investment Calculator', description: 'Plan combined tax savings across Section 80C, 80D, 80G, and NPS deductions with bracket-wise impact.', keywords: ['tax saving investment calculator india', '80c 80d 80g tax deduction calculator', 'nps additional deduction calculator', 'old regime tax saving planner', 'income tax deduction planning calculator'], category: 'Tax Calculators', relatedCalculators: ['section-80c-calculator', 'section-80d-calculator', 'income-tax-calculator', 'income-tax-regime-comparison-calculator'] },
      { id: 'section-80c-calculator', name: 'Section 80C Calculator', description: 'Section 80C calculator to estimate eligible deduction from PPF, ELSS, EPF, life insurance, and home loan principal.', keywords: ['section 80c calculator india', '80c deduction calculator ppf elss epf', 'tax saving under 80c calculator', '80c limit 1.5 lakh calculator', 'income tax 80c planning tool'], category: 'Tax Calculators', relatedCalculators: ['tax-saving-investment-calculator', 'income-tax-calculator', 'section-80d-calculator'] },
      { id: 'section-80d-calculator', name: 'Section 80D Calculator', description: 'Section 80D deduction calculator for health insurance premiums of self, family, and parents including senior citizen limits.', keywords: ['section 80d calculator india', 'health insurance tax deduction calculator', '80d parent senior citizen deduction calculator', 'medical insurance tax benefit calculator', 'preventive checkup deduction calculator'], category: 'Tax Calculators', relatedCalculators: ['tax-saving-investment-calculator', 'income-tax-calculator', 'section-80c-calculator'] },
      { id: 'hra-exemption-calculator', name: 'HRA Exemption Calculator', description: 'Calculate HRA exemption under Section 10(13A) using basic salary, rent paid, metro/non-metro rules, and taxable HRA output.', keywords: ['hra exemption calculator india', 'house rent allowance tax calculator', 'section 10 13a calculator', 'metro non metro hra calculator', 'salary hra taxable exempt calculator'], category: 'Tax Calculators', relatedCalculators: ['income-tax-calculator', 'tax-saving-investment-calculator', 'income-tax-regime-comparison-calculator'] },
      {
        id: 'tax-strategy-wizard',
        name: 'The Sovereign Shield: Tax Strategy Wizard',
        description: 'Professional Tax Audit & Optimization tool for FY 2026-27 (AY 2027-28). Comparative analysis of New vs. Old Regime with 80C/80D/80CCD allocation intelligence.',
        keywords: ['tax strategy wizard', 'new tax regime vs old regime 2026', 'tax saver wizard india', 'section 80c 80d optimizer', 'fy 2026-27 tax planning', 'best tax calculator india'],
        category: 'Tax Calculators',
        relatedCalculators: ['income-tax-calculator', 'tax-saving-investment-calculator', 'retirement-calculator', 'prepayment-calculator'],
        faqs: [
          { question: 'Does the Sovereign Shield support FY 2026-27 rules?', answer: 'Yes, it is fully updated for the New Income Tax Act 2025, including the ₹75,000 standard deduction and the revised tax slabs.' }
        ],
        info: [
          'The Sovereign Shield provides a "Visual Audit" of your tax liability, illustrating exactly where your money goes and how to legally minimize the outgo.',
          'Elite Indigo Aesthetic: Designed for clarity and high-stakes financial decision-making.'
        ]
      }
    ]
  },
  // Salary & Government Calculators
  {
    id: 'salary-government-calculators',
    name: 'Salary & Government Calculators',
    description: 'Calculate salary, allowances, and government employee benefits.',
    calculators: [
      {"id": "new-labour-code-gratuity-calculator", "name": "New Labour Code Gratuity Calculator", "seoTitle": "New Labour Code Gratuity Calculator 2026 - 1 Saal Par Gratuity Kitni Milegi | MoneyCal", "hinglishTitle": "नए लेबर कोड में 1 साल की नौकरी पर ग्रेच्युटी कितनी मिलेगी? फिक्स्ड-टर्म कर्मचारियों के लिए हिसाब", "description": "नए लेबर कोड (Code on Social Security) के तहत फिक्स्ड-टर्म कर्मचारी को 1 साल बाद और स्थायी कर्मचारी को 5 साल बाद कितनी ग्रेच्युटी मिलेगी, 50% वेतन नियम समेत हिसाब लगाएं।", "keywords": ["new labour code gratuity", "1 saal par gratuity", "fixed term employee gratuity", "gratuity calculator hindi", "code on social security gratuity", "gratuity 15/26 formula", "gratuity tax free 20 lakh"], "category": "Salary & Government Calculators", "primaryKeyword": "new labour code gratuity", "introduction": "21 नवंबर 2025 से चारों नए लेबर कोड लागू हो गए और ग्रेच्युटी अब Payment of Gratuity Act, 1972 की जगह Code on Social Security, 2020 के अध्याय V (धारा 53 से 58) से संचालित होती है, जैसा कि 27 दिसंबर 2026 की स्थिति है। सबसे बड़ा बदलाव फिक्स्ड-टर्म कर्मचारियों के लिए है — लिखित अनुबंध पर निश्चित अवधि के लिए रखे गए कर्मचारी को अब 5 साल नहीं, सिर्फ 1 साल की सेवा पूरी करने पर अनुपातिक (pro-rata) ग्रेच्युटी मिलेगी। स्थायी कर्मचारियों के लिए 5 साल की शर्त पहले जैसी ही है, और मृत्यु या दिव्यांगता की स्थिति में कोई न्यूनतम अवधि नहीं है।\n\nदूसरा बदलाव वेतन की परिभाषा का है। ग्रेच्युटी अब मूल वेतन, महंगाई भत्ते और रिटेनिंग अलाउंस पर बनती है, लेकिन अगर HRA, कन्वेयंस, ओवरटाइम और बोनस जैसे बाहर रखे गए भत्ते कुल पारिश्रमिक के 50% से ज्यादा हों, तो अतिरिक्त हिस्सा वेतन में जुड़ जाता है। इसका मतलब है कि जिन कंपनियों में बेसिक सैलरी CTC का छोटा हिस्सा थी, वहां ग्रेच्युटी की रकम पहले से ज्यादा बनेगी। फॉर्मूला वही पुराना है — अंतिम मासिक वेतन × 15/26 × सेवा के वर्ष — और अधिकतम सीमा ₹20 लाख बनी हुई है, जो आयकर में भी टैक्स-फ्री सीमा है।\n\nएक उदाहरण लें: फिक्स्ड-टर्म कर्मचारी का मासिक वेतन (नई परिभाषा से) ₹40,000 है और अनुबंध 18 महीने चला, तो ग्रेच्युटी = 40,000 × 15/26 × 1.5 = लगभग ₹34,615। ध्यान रखें, 11 महीने का अनुबंध खत्म होने पर ग्रेच्युटी नहीं मिलेगी, क्योंकि श्रम मंत्रालय के स्पष्टीकरण के अनुसार कम से कम 1 साल की सेवा जरूरी है। ठेकेदार के माध्यम से काम करने वाले कर्मचारियों पर यह 1 साल वाला नियम लागू नहीं होता, उनकी ग्रेच्युटी की जिम्मेदारी ठेकेदार की रहती है और 5 साल की शर्त बनी रहती है।\n\nयह कैलकुलेटर आपकी कर्मचारी श्रेणी, अंतिम वेतन और सेवा अवधि लेकर अनुमानित ग्रेच्युटी दिखाता है और साथ में बताता है कि आप पात्र हैं या नहीं। नियोक्ता को ग्रेच्युटी देय होने के 30 दिन के भीतर भुगतान करना होता है, देरी पर ब्याज देना पड़ता है। राज्य सरकारों के नियमों में प्रक्रिया संबंधी अंतर हो सकता है, इसलिए अंतिम दावे से पहले अपने राज्य के नियम और कंपनी की पॉलिसी जरूर जांच लें।", "howToSteps": [{"step": "कर्मचारी श्रेणी चुनें", "description": "स्थायी कर्मचारी हैं या लिखित अनुबंध वाले फिक्स्ड-टर्म कर्मचारी, यह चुनें क्योंकि न्यूनतम सेवा शर्त अलग है।"}, {"step": "अंतिम मासिक वेतन डालें", "description": "मूल वेतन + DA डालें; अगर भत्ते कुल पारिश्रमिक के 50% से ज्यादा हैं तो अतिरिक्त हिस्सा जोड़कर डालें।"}, {"step": "सेवा अवधि भरें", "description": "कुल सेवा के वर्ष और महीने डालें — 6 महीने से ज्यादा का हिस्सा पूरा वर्ष गिना जाता है।"}, {"step": "पात्रता और रकम देखें", "description": "कैलकुलेटर पात्रता के साथ अनुमानित ग्रेच्युटी और ₹20 लाख की सीमा के बाद की टैक्सेबल रकम दिखाएगा।"}], "faqs": [{"question": "क्या अब 1 साल की नौकरी पर सबको ग्रेच्युटी मिलेगी?", "answer": "नहीं। 1 साल का नियम सिर्फ लिखित अनुबंध वाले फिक्स्ड-टर्म कर्मचारियों के लिए है। स्थायी कर्मचारियों को अब भी 5 साल की निरंतर सेवा चाहिए, सिवाय मृत्यु या दिव्यांगता के।"}, {"question": "नया लेबर कोड कब से लागू है?", "answer": "Code on Social Security समेत चारों लेबर कोड 21 नवंबर 2025 से लागू हैं। उस तारीख के बाद खत्म होने वाले अनुबंधों पर नया नियम लागू होता है, भले ही सेवा उससे पहले शुरू हुई हो।"}, {"question": "ग्रेच्युटी का फॉर्मूला क्या है?", "answer": "ग्रेच्युटी = अंतिम मासिक वेतन × 15/26 × सेवा के पूर्ण वर्ष। 15/26 का मतलब है हर वर्ष के लिए 15 दिन का वेतन, महीने में 26 कार्यदिवस मानकर।"}, {"question": "50% वेतन नियम से ग्रेच्युटी कैसे बढ़ेगी?", "answer": "अगर HRA आदि बाहर रखे गए भत्ते कुल पारिश्रमिक के 50% से ज्यादा हैं, तो अतिरिक्त हिस्सा वेतन में जुड़ जाता है। इससे ग्रेच्युटी का आधार बढ़ता है और रकम पहले से ज्यादा बनती है।"}, {"question": "ग्रेच्युटी पर टैक्स कितना लगेगा?", "answer": "निजी क्षेत्र के कर्मचारियों के लिए फॉर्मूले से बनी ग्रेच्युटी पूरे करियर में ₹20 लाख तक टैक्स-फ्री है; उससे ऊपर की रकम स्लैब के अनुसार टैक्सेबल होती है। सरकारी कर्मचारियों की ग्रेच्युटी पूरी टैक्स-फ्री रहती है।"}], "relatedCalculators": ["gratuity-calculator", "salary-calculator", "epf-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "फॉर्मूला: ग्रेच्युटी = अंतिम मासिक वेतन (मूल वेतन + DA + रिटेनिंग अलाउंस, और भत्ते 50% से ज्यादा हों तो अतिरिक्त हिस्सा) × 15/26 × सेवा वर्ष। पात्रता: फिक्स्ड-टर्म कर्मचारी 1 वर्ष, स्थायी कर्मचारी 5 वर्ष, मृत्यु/दिव्यांगता पर कोई न्यूनतम नहीं। अंतिम वर्ष में 6 महीने से ज्यादा सेवा पूरा वर्ष गिनी जाती है और कुल रकम ₹20 लाख की सीमा पर रोकी जाती है।"},
      {
        id: 'salary-hike-calculator',
        name: 'Salary Hike Calculator',
        description: 'Salary Hike Calculator: new salary after an appraisal hike, extra pay per month, the hike % of a new offer, and your raise after inflation.',
        keywords: ['salary hike calculator', 'hike calculator', 'salary increment calculator', 'appraisal hike calculator', 'salary hike percentage calculator'],
        category: 'Salary & Government Calculators',
        relatedCalculators: ['ctc-calculator', 'salary-calculator', 'income-tax-calculator', 'gratuity-calculator'],
        primaryKeyword: 'salary hike calculator',
        searchIntent: 'tool',
        authorName: 'Harsh Raj',
        lastUpdated: 'December 2026',
        methodology: 'New salary = current × (1 + hike %); hike % = (new − old) ÷ old; raise after inflation = (1 + hike) ÷ (1 + inflation) − 1. Figures are before tax.',
      },
      {
        id: 'ctc-calculator',
        name: 'CTC to In-Hand Salary Calculator',
        description: 'Convert your CTC (Cost to Company) offer into exact monthly in-hand take-home salary. Deduct PF, PT, Gratuity, and TDS accurately for Indian employees.',
        keywords: ['ctc to in hand salary calculator', 'ctc calculator india', 'take home salary calculator from ctc', 'salary breakup calculator', 'in hand salary calculator 2026'],
        category: 'Salary & Government Calculators',
        relatedCalculators: ['8th-pay-commission-calculator', 'income-tax-calculator', 'salary-calculator']
      },
      {
        id: 'salary-slip-generator',
        name: 'Salary Slip Generator (PDF)',
        description: 'Generate professional salary slips and payslips online for free. Print or save as PDF instantly. Includes standard Indian salary components like Basic, HRA, PF, PT, and TDS.',
        keywords: ['salary slip generator', 'payslip maker india', 'free salary slip format', 'generate payslip pdf', 'online salary slip creator'],
        category: 'Salary & Government Calculators',
        relatedCalculators: ['ctc-calculator', 'salary-calculator', 'income-tax-calculator']
      },
      {
        id: 'da-arrears-calculator',
        name: 'DA Arrears Calculator',
        description: 'Calculate your Dearness Allowance (DA) arrears instantly. Enter your basic pay, old DA, and new DA percentage to find your total arrear amount.',
        keywords: ['da arrears calculator', 'dearness allowance arrear calculator', 'central government da arrear 2026', 'da hike calculation', '7th cpc da arrear calculator'],
        category: 'Salary & Government Calculators',
        relatedCalculators: ['8th-pay-commission-calculator', 'salary-slip-generator', 'pension-calculator']
      },
      {
        id: 'gratuity-calculator',
        name: 'Gratuity Calculator (Code on Social Security)',
        description: 'Calculate gratuity amount based on salary and service period under the New Labour Code 2025 rules. Find your eligibility and tax exemptions.',
        keywords: ['gratuity calculator india', 'new labour code 2025 gratuity', 'gratuity eligibility calculator', 'tax free gratuity limit', 'how to calculate gratuity'],
        category: 'Salary & Government Calculators',
        relatedCalculators: ['retirement-calculator', 'pension-calculator', 'salary-calculator']
      },
      {
        id: '8th-pay-commission-calculator',
        name: '8th Pay Commission Salary Calculator',
        description: 'Calculate your expected salary under the 8th Central Pay Commission (CPC). Find out your revised basic pay based on expected fitment factors.',
        keywords: ['8th pay commission calculator', '8th cpc salary calculator', 'expected fitment factor 8th cpc', 'central government salary calculator 2026', 'da merge salary calculation'],
        category: 'Salary & Government Calculators',
        relatedCalculators: ['epf-calculator', 'pension-calculator', 'income-tax-calculator']
      }
    ]
  },
  // Real Estate & Tax Calculators
  {
    id: 'real-estate-tax-calculators',
    name: 'Real Estate & Tax Calculators',
    description: 'Calculate stamp duty, registration charges, capital gains tax, and property-related costs.',
    calculators: [
      {"id": "ltcg-property-indexation-calculator", "name": "LTCG Property Indexation Calculator", "seoTitle": "Property LTCG Calculator 2026 - 12.5% vs 20% Indexation Tax Compare Karein | MoneyCal", "hinglishTitle": "मकान-जमीन बेचने पर 12.5% बिना इंडेक्सेशन या 20% इंडेक्सेशन के साथ — कौन सा टैक्स कम पड़ेगा?", "description": "प्रॉपर्टी बेचने पर LTCG टैक्स का दोनों तरीकों से हिसाब: 12.5% बिना इंडेक्सेशन बनाम 20% इंडेक्सेशन के साथ, 23 जुलाई 2024 से पहले खरीदी प्रॉपर्टी पर ग्रैंडफादरिंग लाभ समेत।", "keywords": ["property ltcg calculator", "12.5% vs 20% indexation", "makaan bechne par tax", "capital gains property hindi", "indexation benefit property", "cii 384 fy 2026-27", "grandfathering property tax"], "category": "Real Estate & Tax Calculators", "primaryKeyword": "property ltcg calculator", "introduction": "23 जुलाई 2024 से प्रॉपर्टी पर लॉन्ग टर्म कैपिटल गेन का नियम बदल गया — अब सामान्य दर 12.5% है, लेकिन इंडेक्सेशन का लाभ खत्म कर दिया गया है। विरोध के बाद सरकार ने ग्रैंडफादरिंग सुरक्षा जोड़ी: अगर आप निवासी व्यक्ति या HUF हैं और जमीन या भवन 23 जुलाई 2024 से पहले खरीदा था, तो आप दोनों तरीकों से टैक्स निकालकर जो कम हो, वही दे सकते हैं — 12.5% बिना इंडेक्सेशन, या पुराना 20% इंडेक्सेशन के साथ। यह सुरक्षा अब Income-tax Act, 2025 की धारा 197(3) में है, जो 1 अप्रैल 2026 से लागू है; 27 दिसंबर 2026 की स्थिति यही है।\n\nकौन सा तरीका सस्ता पड़ेगा, यह इस पर निर्भर करता है कि प्रॉपर्टी कितनी पुरानी है और कीमत कितनी बढ़ी है। बहुत पुरानी प्रॉपर्टी, जिसकी कीमत महंगाई के हिसाब से ही बढ़ी है, वहां इंडेक्सेशन वाला 20% अक्सर सस्ता पड़ता है। हाल के वर्षों में खरीदी और कीमत तेज बढ़ी हो, तो 12.5% वाला तरीका जीतता है। इंडेक्सेशन में खरीद लागत को Cost Inflation Index (CII) से बढ़ाया जाता है — FY 2026-27 के लिए CII 384 अधिसूचित है, FY 2025-26 में यह 376 था।\n\nउदाहरण: FY 2015-16 (CII 254) में ₹20 लाख का फ्लैट FY 2025-26 (CII 376) में ₹50 लाख में बिका। नए नियम से लाभ ₹30 लाख, टैक्स 12.5% = ₹3,75,000। पुराने नियम से इंडेक्स्ड लागत = 20,00,000 × 376/254 = ₹29,60,630, लाभ ₹20,39,370, टैक्स 20% = ₹4,07,874। यहां 12.5% वाला तरीका सस्ता है। उल्टा, अगर बिक्री कीमत सिर्फ ₹35 लाख होती, तो इंडेक्सेशन वाला तरीका काफी सस्ता पड़ता।\n\nध्यान रखें: यह विकल्प सिर्फ निवासी व्यक्ति/HUF और 23 जुलाई 2024 से पहले अर्जित जमीन-भवन के लिए है। NRI, कंपनी या उस तारीख के बाद खरीदी प्रॉपर्टी पर सिर्फ 12.5% बिना इंडेक्सेशन लगेगा। प्रॉपर्टी 24 महीने से ज्यादा रखी हो तभी गेन लॉन्ग टर्म है; उससे कम पर स्लैब दर लगती है। टैक्स के ऊपर सरचार्ज (अधिकतम 15%) और 4% सेस अलग से जुड़ता है, और धारा 54/54EC जैसी छूटें अलग से उपलब्ध हो सकती हैं।", "howToSteps": [{"step": "खरीद और बिक्री कीमत डालें", "description": "प्रॉपर्टी की खरीद लागत और अपेक्षित बिक्री कीमत रुपये में भरें।"}, {"step": "खरीद व बिक्री का वित्त वर्ष चुनें", "description": "दोनों वर्षों के CII से इंडेक्स्ड लागत अपने आप निकलेगी।"}, {"step": "निवासी स्थिति बताएं", "description": "निवासी व्यक्ति/HUF और खरीद 23 जुलाई 2024 से पहले हो तभी दोनों विकल्प तुलना में आएंगे।"}, {"step": "कम टैक्स वाला तरीका देखें", "description": "कैलकुलेटर दोनों टैक्स दिखाकर बचत की रकम बताएगा; सेस अलग से जोड़ें।"}], "faqs": [{"question": "प्रॉपर्टी पर LTCG की दर अब कितनी है?", "answer": "24 महीने से ज्यादा रखी प्रॉपर्टी पर 12.5% बिना इंडेक्सेशन, प्लस सरचार्ज और 4% सेस। 23 जुलाई 2024 से पहले खरीदी प्रॉपर्टी पर निवासी व्यक्ति/HUF 20% इंडेक्सेशन वाला पुराना हिसाब भी चुन सकता है, जो कम हो।"}, {"question": "इंडेक्सेशन क्या होता है?", "answer": "खरीद लागत को महंगाई सूचकांक (CII) के अनुपात से बढ़ाकर दिखाना, ताकि सिर्फ महंगाई से बढ़ी कीमत पर टैक्स न लगे। इंडेक्स्ड लागत = खरीद लागत × (बिक्री वर्ष का CII ÷ खरीद वर्ष का CII)।"}, {"question": "क्या NRI को भी 20% वाला विकल्प मिलेगा?", "answer": "नहीं। ग्रैंडफादरिंग विकल्प सिर्फ निवासी व्यक्तियों और HUF के लिए है। NRI और कंपनियों पर 12.5% बिना इंडेक्सेशन ही लगेगा।"}, {"question": "FY 2026-27 का CII कितना है?", "answer": "CBDT अधिसूचना के अनुसार FY 2026-27 के लिए CII 384 है, जबकि FY 2025-26 में 376 था।"}, {"question": "24 महीने से पहले प्रॉपर्टी बेची तो टैक्स कैसे लगेगा?", "answer": "वह शॉर्ट टर्म कैपिटल गेन होगा और आपकी आय के स्लैब के अनुसार टैक्स लगेगा; 12.5% या इंडेक्सेशन का विकल्प नहीं मिलेगा।"}], "relatedCalculators": ["capital-gains-tax-calculator", "stamp-duty-calculator", "property-registration-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "तरीका 1: टैक्स = (बिक्री कीमत − खरीद लागत − ट्रांसफर खर्च) × 12.5%। तरीका 2 (सिर्फ पात्र मामलों में): इंडेक्स्ड लागत = खरीद लागत × CII(बिक्री वर्ष)/CII(खरीद वर्ष); टैक्स = (बिक्री कीमत − इंडेक्स्ड लागत) × 20%। देय टैक्स दोनों में से कम वाला, फिर सरचार्ज (अधिकतम 15%) और 4% स्वास्थ्य व शिक्षा सेस जुड़ता है।"},
      {
        id: 'stamp-duty-calculator',
        name: 'Stamp Duty Calculator All States',
        description: 'Calculate exact stamp duty and registration charges for property purchase in all Indian states. Compare rates for men, women, and joint registration.',
        keywords: ['stamp duty calculator', 'registration charges calculator', 'stamp duty india 2026', 'property registration cost', 'stamp duty for women'],
        category: 'Real Estate & Tax Calculators',
        relatedCalculators: ['property-calculator', 'capital-gains-tax-calculator', 'home-loan-calculator']
      },
      {
        id: 'capital-gains-tax-calculator',
        name: 'Capital Gains Tax Calculator 2026',
        description: 'Calculate Long Term and Short Term Capital Gains Tax on property, equity, gold, and mutual funds. Updated with Budget 2024-25 new rules.',
        keywords: ['capital gains tax calculator india', 'ltcg calculator property', 'stcg calculator equity', 'property capital gains tax 2026', 'indexation benefit calculator'],
        category: 'Real Estate & Tax Calculators',
        relatedCalculators: ['stamp-duty-calculator', 'property-calculator', 'income-tax-calculator']
      }
    ]
  },
  // Retirement Calculators
  {
    id: 'retirement-calculators',
    name: 'Retirement Calculators',
    description: 'Plan your retirement with our comprehensive retirement calculators',
    calculators: [
      {"id": "epfo-pf-10-percent-withdrawal-calculator", "name": "EPFO PF 10 Percent Withdrawal Calculator", "seoTitle": "EPFO PF 10% Balance Withdrawal Calculator - Kitna PF Nikal Sakta Hai | MoneyCal", "hinglishTitle": "PF खाते में सिर्फ 10% बैलेंस छोड़कर कितना पैसा निकाल सकते हैं?", "description": "EPFO ke naye 10% minimum balance niyam se jaanein kitna PF nikaal sakte hain. Purane 25% niyam se tulna ke saath eligible withdrawal turant calculate karein.", "keywords": ["epfo pf withdrawal calculator", "pf 10 percent balance rule", "epf partial withdrawal limit", "pf kitna nikaal sakte hain", "epfo new rules 2026", "pf minimum balance 25 percent"], "category": "Retirement Calculators", "primaryKeyword": "epfo pf withdrawal calculator", "introduction": "नवंबर 2026 में EPFO के केंद्रीय न्यासी बोर्ड ने PF निकासी में बड़ा बदलाव मंजूर किया — खाते में छोड़ना पड़ने वाला न्यूनतम बैलेंस योगदान के 25% से घटाकर 10% कर दिया गया। इसका मतलब है कि योग्य आंशिक निकासी में अब करीब 90% तक राशि निकाली जा सकेगी, जबकि पहले करीब 75% तक ही मिलती थी। उदाहरण के लिए ₹10 लाख योगदान पर पहले ₹2.5 लाख छोड़ना पड़ता था, नए नियम में केवल ₹1 लाख छोड़ना होगा और ₹9 लाख तक निकाला जा सकेगा। लेकिन सावधानी जरूरी है — यह बोर्ड की मंजूरी है और नियम तभी लागू होगा जब श्रम मंत्रालय EPF योजना में संशोधन अधिसूचित करेगा; दिसंबर 2026 तक पुराना 25% नियम ही लागू माना जा रहा था। यह कैलकुलेटर दोनों नियमों के तहत आपकी निकासी योग्य राशि साथ-साथ दिखाता है, ताकि अधिसूचना आते ही आप तैयार रहें और आज के दावे के लिए भी सही अंदाज़ा लगा सकें।", "howToSteps": [{"step": "PF बैलेंस डालें", "description": "अपना कुल EPF बैलेंस और उसमें योगदान का हिस्सा भरें।"}, {"step": "निकासी का कारण चुनें", "description": "बीमारी, शिक्षा, शादी या घर जैसे योग्य कारणों में से एक चुनें।"}, {"step": "सेवा अवधि बताएं", "description": "आंशिक निकासी के लिए आमतौर पर कम से कम 12 महीने की सेवा चाहिए।"}, {"step": "दोनों नियम देखें", "description": "10% और 25% दोनों न्यूनतम बैलेंस पर मिलने वाली राशि की तुलना करें।"}], "faqs": [{"question": "क्या PF में 10% बैलेंस वाला नियम लागू हो गया है?", "answer": "EPFO बोर्ड ने 19 नवंबर 2026 को इसे मंजूर किया है, लेकिन यह श्रम मंत्रालय की अधिसूचना के बाद ही लागू होगा। अधिसूचना से पहले 25% वाला नियम चलता है।"}, {"question": "10% नियम से कितना ज्यादा पैसा मिलेगा?", "answer": "करीब 15% अतिरिक्त। ₹10 लाख योगदान पर पहले ₹7.5 लाख तक और नए नियम में ₹9 लाख तक निकाला जा सकेगा।"}, {"question": "न्यूनतम बैलेंस किस पर गिना जाता है?", "answer": "यह आपके योगदान के प्रतिशत के रूप में रखा जाता है, इसलिए ब्याज समेत कुल बैलेंस से हिसाब थोड़ा अलग हो सकता है।"}, {"question": "आंशिक निकासी के लिए कितनी सेवा चाहिए?", "answer": "अक्टूबर 2025 के सरलीकृत नियमों के तहत आंशिक निकासी के लिए न्यूनतम 12 महीने की सेवा आवश्यक है।"}, {"question": "नौकरी छोड़ने के बाद पूरा PF कब मिलेगा?", "answer": "बोर्ड ने अंतिम निकासी की प्रतीक्षा 12 महीने से घटाकर 2 महीने करने को भी मंजूरी दी है, पर यह भी अधिसूचना के बाद ही लागू होगा।"}], "relatedCalculators": ["epf-calculator", "ppf-calculator", "gratuity-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: छोड़ना पड़ने वाला बैलेंस = योगदान × 10% (नया मंजूर नियम) या योगदान × 25% (वर्तमान नियम); निकासी योग्य राशि = योग्य बैलेंस − न्यूनतम बैलेंस। दोनों परिणाम तुलना के लिए दिखाए जाते हैं।"},
      {"id": "pension-commutation-calculator", "name": "Pension Commutation Calculator", "seoTitle": "Pension Commutation Calculator - Commuted Value aur Tax-Free Hissa Janein | MoneyCal", "hinglishTitle": "पेंशन कम्यूट कराने पर एकमुश्त कितना पैसा मिलेगा और मासिक पेंशन कितनी घटेगी?", "description": "Pension commutation calculator se jaanein ek-musht rakam, ghati hui monthly pension aur tax-free hissa. Govt aur private dono ke niyam ke saath hisaab lagayein.", "keywords": ["pension commutation calculator", "commuted pension tax free", "pension commutation factor", "40 percent pension commute", "section 10(10a) commuted pension", "gratuity pension calculator hindi"], "category": "Retirement Calculators", "primaryKeyword": "pension commutation calculator", "introduction": "रिटायरमेंट के समय कई पेंशनभोगी अपनी मासिक पेंशन का एक हिस्सा छोड़कर बदले में एकमुश्त रकम लेते हैं, इसी को पेंशन कम्यूटेशन कहते हैं। सरकारी कर्मचारियों के मामले में आमतौर पर पेंशन का अधिकतम 40% तक कम्यूट किया जा सकता है और यह राशि पूरी तरह टैक्स-फ्री होती है। निजी क्षेत्र में टैक्स छूट अलग है — यदि ग्रेच्युटी भी मिली है तो कुल कम्यूटेड मूल्य का एक-तिहाई हिस्सा टैक्स-फ्री है, और ग्रेच्युटी न मिली हो तो आधा हिस्सा टैक्स-फ्री रहता है। यह कैलकुलेटर आपकी मासिक पेंशन, कम्यूट करने का प्रतिशत और कम्यूटेशन फैक्टर लेकर एकमुश्त राशि, बची हुई मासिक पेंशन और टैक्सेबल हिस्सा निकालता है। घर बनवाना हो, बच्चों की शादी हो या कर्ज चुकाना हो, एकमुश्त रकम का सही अंदाज़ा पहले से होने से योजना आसान हो जाती है। ध्यान रखें कि कम्यूट की गई पेंशन तय अवधि के बाद आमतौर पर बहाल हो जाती है, इसलिए लंबे समय का असर भी सोचकर फैसला लें।", "howToSteps": [{"step": "मासिक पेंशन भरें", "description": "रिटायरमेंट पर मिलने वाली मूल मासिक पेंशन रुपये में डालें।"}, {"step": "कम्यूट प्रतिशत चुनें", "description": "पेंशन का कितना प्रतिशत कम्यूट करना है, जैसे 40%, वह चुनें।"}, {"step": "फैक्टर डालें", "description": "अपनी उम्र के अनुसार लागू कम्यूटेशन फैक्टर भरें, जो पेंशन आदेश में मिलता है।"}, {"step": "परिणाम समझें", "description": "एकमुश्त राशि, घटी मासिक पेंशन और टैक्स-फ्री हिस्सा देखकर फैसला लें।"}], "faqs": [{"question": "पेंशन का कितना हिस्सा कम्यूट किया जा सकता है?", "answer": "सरकारी कर्मचारियों के लिए आमतौर पर अधिकतम 40% पेंशन कम्यूट की जा सकती है। निजी योजनाओं में सीमा योजना के नियमों पर निर्भर करती है।"}, {"question": "कम्यूटेशन की रकम पर टैक्स लगेगा क्या?", "answer": "सरकारी कर्मचारियों के लिए यह पूरी टैक्स-फ्री है। निजी क्षेत्र में ग्रेच्युटी मिलने पर एक-तिहाई और न मिलने पर आधा हिस्सा टैक्स-फ्री होता है।"}, {"question": "कम्यूटेशन फैक्टर क्या होता है?", "answer": "यह उम्र के आधार पर तय गुणक है जिससे छोड़ी गई वार्षिक पेंशन को एकमुश्त मूल्य में बदला जाता है। उम्र जितनी अधिक, फैक्टर आमतौर पर उतना कम।"}, {"question": "कम्यूट की गई पेंशन वापस मिलती है क्या?", "answer": "सरकारी पेंशन में कम्यूट किया हिस्सा तय अवधि, आमतौर पर 15 वर्ष, के बाद बहाल हो जाता है। अपनी योजना के नियम जरूर जांचें।"}, {"question": "क्या कम्यूटेशन हर किसी के लिए फायदेमंद है?", "answer": "यदि एकमुश्त रकम की जरूरत है या उसे अच्छे रिटर्न पर लगाया जा सकता है तो फायदा हो सकता है, वरना मासिक आय घटना नुकसानदेह हो सकता है।"}], "relatedCalculators": ["pension-calculator", "gratuity-calculator", "nps-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: कम्यूट की गई मासिक पेंशन = मासिक पेंशन × कम्यूट प्रतिशत; एकमुश्त राशि = कम्यूट मासिक पेंशन × 12 × कम्यूटेशन फैक्टर; बची मासिक पेंशन = कुल पेंशन − कम्यूट हिस्सा। टैक्स छूट सरकारी के लिए पूरी, निजी के लिए एक-तिहाई या आधा हिस्सा।"},
      {"id": "nps-80-percent-withdrawal-calculator", "name": "NPS 80 Percent Withdrawal Calculator", "seoTitle": "NPS 80% Withdrawal Calculator 2026 - Lump Sum, Annuity aur Tax Janein | MoneyCal", "hinglishTitle": "एनपीएस से 80% पैसा एक साथ निकालने पर कितना मिलेगा और कितना टैक्स लगेगा?", "description": "NPS 80% withdrawal calculator se jaanein lump sum, 20% annuity aur 60% se upar wale hisse par tax. Naye PFRDA niyam ke hisaab se turant hisaab lagayein.", "keywords": ["nps 80 percent withdrawal", "nps lump sum calculator", "nps exit rules 2026", "pfrda nps withdrawal", "nps annuity 20 percent", "nps tax free 60 percent", "nps corpus calculator hindi"], "category": "Retirement Calculators", "primaryKeyword": "nps 80 percent withdrawal", "introduction": "दिसंबर 2025 में PFRDA ने गैर-सरकारी NPS ग्राहकों के लिए निकासी का नियम बदल दिया। पहले सामान्य निकास पर अधिकतम 60% राशि एकमुश्त मिलती थी और कम से कम 40% से एन्युटी खरीदनी पड़ती थी, अब ₹12 लाख से अधिक कॉर्पस पर 80% तक एकमुश्त लिया जा सकता है और केवल 20% एन्युटी अनिवार्य है। लेकिन एक पेंच है जिसे कई लोग भूल जाते हैं — आयकर छूट अब भी कॉर्पस के 60% तक ही है, इसलिए 60% से 80% के बीच वाला हिस्सा आपके टैक्स स्लैब से टैक्सेबल होगा। यह कैलकुलेटर आपका कुल कॉर्पस लेकर तीनों हिस्से अलग-अलग दिखाता है: एकमुश्त राशि, अनिवार्य एन्युटी और टैक्स-फ्री बनाम टैक्सेबल भाग। ₹8 लाख तक के कॉर्पस पर पूरा पैसा निकालने और ₹8 से ₹12 लाख के बीच विशेष विकल्पों की जानकारी भी साथ मिलती है, ताकि रिटायरमेंट से पहले आप सही फैसला ले सकें। सरकारी कर्मचारियों पर पुराना 60:40 नियम ही लागू रहता है, यह बात भी ध्यान रखें।", "howToSteps": [{"step": "कुल NPS कॉर्पस डालें", "description": "रिटायरमेंट या निकास के समय अनुमानित कुल कॉर्पस रुपये में भरें।"}, {"step": "ग्राहक प्रकार चुनें", "description": "All Citizen, Corporate या Government में से अपना प्रकार चुनें, क्योंकि नियम अलग हैं।"}, {"step": "निकास का प्रकार बताएं", "description": "सामान्य निकास है या समय से पहले निकास, यह चुनें।"}, {"step": "परिणाम देखें", "description": "एकमुश्त राशि, एन्युटी हिस्सा और टैक्सेबल भाग अलग-अलग देखकर योजना बनाएं।"}], "faqs": [{"question": "क्या NPS से सच में 80% पैसा एक साथ मिल सकता है?", "answer": "हाँ, गैर-सरकारी ग्राहकों को सामान्य निकास पर, जब कॉर्पस ₹12 लाख से अधिक हो, 80% तक एकमुश्त मिल सकता है और कम से कम 20% से एन्युटी खरीदनी होगी।"}, {"question": "80% निकालने पर पूरा पैसा टैक्स-फ्री होगा क्या?", "answer": "नहीं। टैक्स छूट कॉर्पस के 60% तक ही है। 60% से ऊपर का एकमुश्त हिस्सा आपके आयकर स्लैब के अनुसार टैक्सेबल होगा।"}, {"question": "सरकारी कर्मचारियों के लिए नियम क्या है?", "answer": "सरकारी और PSU ग्राहकों के लिए सामान्य निकास पर 60% एकमुश्त और 40% एन्युटी का पुराना नियम ही लागू है।"}, {"question": "कॉर्पस ₹8 लाख से कम हो तो क्या होगा?", "answer": "₹8 लाख या उससे कम कॉर्पस पर पूरा पैसा एकमुश्त निकाला जा सकता है, एन्युटी खरीदना अनिवार्य नहीं है।"}, {"question": "समय से पहले NPS बंद करने पर कितना मिलेगा?", "answer": "समय से पहले निकास पर केवल 20% एकमुश्त मिलता है और 80% से एन्युटी खरीदनी पड़ती है; ₹5 लाख तक के कॉर्पस पर पूरा पैसा मिल सकता है।"}], "relatedCalculators": ["nps-calculator", "pension-calculator", "epf-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: एकमुश्त राशि = कॉर्पस × 80% (गैर-सरकारी, कॉर्पस ₹12 लाख से अधिक); अनिवार्य एन्युटी = कॉर्पस × 20%; टैक्स-फ्री हिस्सा = कॉर्पस × 60%; टैक्सेबल हिस्सा = एकमुश्त राशि − टैक्स-फ्री हिस्सा। सरकारी ग्राहकों के लिए 60:40 का अनुपात लगाया जाता है।"},
      {
        id: 'retirement-calculator',
        url: '/tools/retirement-calculator',
        name: 'The Golden Horizon: Professional Retirement & FIRE Planner',
        description: 'Elite Retirement Calculator India 2026. Calculate your FIRE (Financial Independence, Retire Early) corpus with inflation-adjusted precision. Plan for FY 2026-27 with Obscura Gold aesthetics.',
        keywords: ['retirement calculator india', 'fire planner india', 'retirement corpus calculator', 'inflation adjusted retirement planning', 'early retirement calculator', 'golden horizon planner', 'best retirement calculator 2026'],
        category: 'Retirement Calculators',
        relatedCalculators: ['pension-calculator', 'nps-calculator', 'inflation-adjusted-sip-calculator', 'sip-calculator', 'tax-strategy-wizard'],
        faqs: [
          { question: 'What is the Golden Horizon strategy?', answer: 'The Golden Horizon strategy focuses on building an inflation-adjusted corpus that can sustain your desired lifestyle for 30+ years post-retirement, factoring in the unique economic conditions of India in 2026.' },
          { question: 'How much do I need to retire in India in 2026?', answer: 'For a comfortable middle-class lifestyle, most planners suggest a corpus of 30x-40x your annual expenses. For example, if you spend ₹1 Lakh/month today, you might need ₹5-7 Crores by retirement assuming 6% inflation.' }
        ],
        info: [
          'The Golden Horizon is a premium retirement simulation engine. It doesn\'t just calculate a number; it paths your journey to financial sovereignty.',
          'Factoring in "Real" returns: In 2026, with inflation hovering around 5-6%, a 10% market return effectively gives you only 4-5% wealth growth. This tool forces you to think in terms of purchasing power, not just nominal figures.'
        ]
      },
      { id: 'pension-calculator', name: 'Pension Calculator', description: 'Free Pension Calculator India 2026. Estimate retirement corpus, monthly pension from annuity, and inflation-adjusted income requirements.', keywords: ['pension calculator india', 'monthly pension calculator', 'retirement pension corpus calculator', 'annuity pension calculator india', 'how much pension will i get after retirement', 'retirement income calculator india 2026'], category: 'Retirement Calculators', relatedCalculators: ['retirement-calculator', 'nps-calculator', 'epf-calculator'] },
      { id: 'inflation-adjusted-sip-calculator', name: 'Inflation-Adjusted SIP & Retirement Planner', description: 'Inflation-adjusted SIP calculator for retirement planning in India. Estimate real returns, required corpus, and monthly SIP for long-term goals.', keywords: ['inflation adjusted sip calculator india', 'retirement sip planner with inflation', 'real return sip calculator', 'monthly sip required for retirement corpus', 'sip calculator with inflation and step up'], category: 'Retirement Calculators', relatedCalculators: ['retirement-calculator', 'step-up-sip-calculator', 'sip-calculator', 'inflation-calculator'] },
      { id: 'human-life-value-calculator', name: 'Human Life Value Calculator', description: 'Human Life Value (HLV) calculator India. Estimate ideal life insurance cover based on income, liabilities, goals, and inflation assumptions.', keywords: ['human life value calculator india', 'hlv calculator for term insurance', 'how much life insurance cover do i need', 'income replacement calculator india', 'term insurance sum assured calculator'], category: 'Retirement Calculators', relatedCalculators: ['term-insurance-calculator', 'retirement-calculator', 'pension-calculator'] },
      { id: 'nps-return-calculator', name: 'NPS Return Calculator', description: 'NPS Return Calculator India for Tier I and Tier II. Estimate maturity amount, total investment, annuity corpus, and expected monthly pension.', keywords: ['nps return calculator india', 'nps tier 1 tier 2 calculator', 'nps maturity calculator with annuity', 'national pension system return calculator', 'nps pension calculator india 2026'], category: 'Retirement Calculators', relatedCalculators: ['retirement-calculator', 'pension-calculator', 'ppf-calculator', 'epf-calculator'] },
      { id: 'epf-calculator', name: 'EPF Calculator', description: 'EPF Calculator India 2026. Calculate PF maturity, employer-employee contribution split, interest earnings, and withdrawal projections.', keywords: ['epf calculator india', 'pf calculator with employer contribution', 'employee provident fund maturity calculator', 'epf interest calculator 2026', 'pf withdrawal benefit calculator india'], category: 'Retirement Calculators', relatedCalculators: ['retirement-calculator', 'pension-calculator', 'nps-calculator', 'ppf-calculator'] }
    ]
  },
  // Business Calculators
  {
    id: 'business-calculators',
    name: 'Business Calculators',
    description: 'Calculate business metrics and financial ratios with our comprehensive business calculators',
    calculators: [
      { id: 'break-even-calculator',
        url: '/corporate-finance/break-even-calculator', name: 'Break-Even Calculator', description: 'Calculate your business break-even point', keywords: ['break-even', 'business', 'profit', 'loss', 'fixed costs', 'variable costs'], category: 'Business Calculators', relatedCalculators: ['profit-margin-calculator', 'inventory-turnover-calculator'] },
      {
        id: 'profit-margin-calculator',
        name: 'Profit Margin Calculator',
        description: 'Profit margin calculator India to estimate gross margin, operating margin, net profit margin, and markup for any business, product, or service. Compare pricing, costs, and profitability instantly.',
        keywords: [
          'profit margin calculator',
          'profit margin calculator india',
          'gross profit margin calculator',
          'operating margin calculator',
          'net profit margin calculator',
          'margin calculator for business',
          'profit margin formula',
          'markup vs margin calculator',
          'profitability calculator',
          'profit margin calculator for retail shop',
          'profit margin calculator for ecommerce',
          'profit margin calculator for restaurant',
          'profit margin calculator for services',
          'cost price selling price margin'
        ],
        category: 'Business Calculators',
        relatedCalculators: ['break-even-calculator', 'inventory-turnover-calculator'],
        faqs: [
          { question: 'How do I calculate profit margin?', answer: 'Profit margin = Profit ÷ Revenue × 100. Use gross profit for gross margin, operating profit for operating margin, and net profit for net margin.' },
          { question: 'What is the difference between markup and margin?', answer: 'Markup divides profit by cost, while margin divides profit by revenue. A 33.3% margin equals a 50% markup.' },
          { question: 'Which costs should be in COGS?', answer: 'Include direct costs such as materials, direct labor, packaging, and other expenses tied to production or service delivery.' },
          { question: 'Is profit margin the same as profit percentage?', answer: 'Profit percentage usually refers to margin, but some people mean markup. This calculator reports margins to match financial statements.' },
          { question: 'What is a good profit margin in India?', answer: 'It varies by industry. Retail often ranges 3-8%, restaurants 8-15%, manufacturing 10-20%, and services can exceed 20%.' },
          { question: 'Can I use this calculator for GST-inclusive pricing?', answer: 'Yes. Use consistent numbers—either GST-inclusive for both revenue and costs or GST-exclusive for both.' }
        ],
        info: [
          'Profit margin measures how much money remains after covering costs. Use gross margin to evaluate product economics, operating margin to judge efficiency, and net margin to see true profitability.',
          'Even a small change in price, supplier cost, or overhead can move net margin significantly. Use the calculator to test scenarios before changing pricing or promotions.',
          'Combine this tool with break-even and inventory turnover calculators to understand both profitability and cash flow impact.'
        ]
      },
      { id: 'inventory-turnover-calculator', name: 'Inventory Turnover Calculator', description: 'Calculate inventory turnover ratio and days inventory outstanding', keywords: ['inventory turnover', 'stock turnover', 'inventory management', 'days inventory outstanding'], category: 'Business Calculators', relatedCalculators: ['break-even-calculator', 'profit-margin-calculator'] },
      { id: 'debt-equity-calculator', name: 'Debt-Equity Calculator', description: 'Calculate debt-equity ratio and financial leverage', keywords: ['debt-equity', 'financial leverage', 'capital structure', 'financial ratio'], category: 'Business Calculators', relatedCalculators: ['break-even-calculator', 'profit-margin-calculator'] }
    ]
  },
  // Property Calculators
  {
    id: 'property-calculators',
    name: 'Property Calculators',
    description: 'Calculate property-related costs and returns with our comprehensive property calculators',
    calculators: [
      { id: 'rent-vs-buy-calculator', name: 'Rent vs Buy Calculator', description: 'Compare the costs of renting versus buying a property', keywords: ['rent vs buy', 'property', 'real estate', 'housing', 'home ownership'], category: 'Property Calculators', relatedCalculators: ['rent-vs-buy-advanced-calculator', 'home-loan-calculator', 'property-investment-calculator'] },
      { id: 'rent-vs-buy-advanced-calculator', name: 'Rent vs Buy Advanced Calculator', description: 'Comprehensive analysis of renting versus buying property with HRA benefits', keywords: ['rent vs buy', 'hra', 'property', 'real estate', 'tax benefits'], category: 'Property Calculators', relatedCalculators: ['rent-vs-buy-calculator', 'hra-exemption-calculator', 'home-loan-calculator'] },
      { id: 'property-investment-calculator', name: 'Property Investment Calculator', description: 'Calculate returns on property investments', keywords: ['property investment', 'real estate investment', 'rental yield', 'property returns'], category: 'Property Calculators', relatedCalculators: ['rent-vs-buy-calculator', 'home-loan-calculator'] },
      { id: 'stamp-duty-calculator', name: 'Stamp Duty Calculator', description: 'NSDL/CDSL securities stamp duty and property registration stamp duty calculator India with state-wise rates, concessions, and PDF reports.', keywords: ['nsdl stamp duty calculator', 'cdsl stamp duty calculator', 'securities stamp duty calculator', 'property stamp duty calculator', 'state wise stamp duty india', 'women concession stamp duty', 'registration charges calculator', 'sale deed stamp duty'], category: 'Property Calculators', relatedCalculators: ['property-registration-calculator', 'home-loan-calculator'] },
      { id: 'property-registration-calculator', name: 'Property Registration Calculator', description: 'Calculate all costs involved in property registration', keywords: ['property registration', 'registration charges', 'legal fees', 'property transfer'], category: 'Property Calculators', relatedCalculators: ['stamp-duty-calculator', 'home-loan-calculator'] },
      { id: 'property-registration-charges-calculator', name: 'Property Registration Charges Calculator', description: 'Property registration charges calculator India to estimate stamp duty, registration fee, legal cost estimate, and total acquisition outflow before buying.', keywords: ['property registration charges calculator india', 'stamp duty registration fee calculator', 'state wise property registration charges india', 'property transfer charges calculator', 'home purchase registration cost india'], category: 'Property Calculators', relatedCalculators: ['stamp-duty-calculator', 'property-registration-calculator', 'home-loan-calculator', 'emi-calculator'] }
    ]
  },
  // Insurance Calculators
  {
    id: 'insurance-calculators',
    name: 'Insurance Calculators',
    description: 'Calculate insurance premiums and coverage with our comprehensive insurance calculators',
    calculators: [
      {"id": "endowment-policy-irr-calculator", "name": "Endowment Policy IRR Calculator", "seoTitle": "Endowment Policy IRR Calculator 2026 - LIC Policy Return Kitna Hai | MoneyCal", "hinglishTitle": "आपकी LIC एंडोमेंट पॉलिसी असल में कितना रिटर्न दे रही है? बोनस के पीछे छिपा IRR निकालें", "description": "LIC या अन्य एंडोमेंट पॉलिसी का असली वार्षिक रिटर्न (IRR/XIRR) निकालें — प्रीमियम, मैच्योरिटी और सरेंडर वैल्यू के आधार पर जारी रखें, पेड-अप करें या सरेंडर करें, फैसला आसान होगा।", "keywords": ["endowment policy irr calculator", "lic policy return kitna", "lic surrender value", "policy paid up calculator", "jeevan labh return", "endowment vs term sip", "lic bonus calculation"], "category": "Insurance Calculators", "primaryKeyword": "endowment policy irr calculator", "introduction": "एंडोमेंट पॉलिसी बेचते समय एजेंट बोनस की बड़ी रकम दिखाता है — '₹10 लाख की पॉलिसी पर हर साल ₹48,000 बोनस' सुनने में शानदार लगता है। लेकिन बोनस सम एश्योर्ड पर बनता है, आपके जमा प्रीमियम पर नहीं, और यह साधारण (simple) बोनस होता है, चक्रवृद्धि नहीं। जब हर साल दिए गए प्रीमियम और अंत में मिलने वाली रकम को XIRR से तौला जाता है, तो अधिकांश पारंपरिक एंडोमेंट पॉलिसियों का असली रिटर्न आमतौर पर 4% से 5.5% सालाना के आसपास निकलता है — यानी FD से भी कम या बराबर, और महंगाई से पीछे। 27 दिसंबर 2026 की स्थिति में यही तस्वीर बनी हुई है।\n\nमैच्योरिटी रकम का ढांचा समझना जरूरी है: मैच्योरिटी = सम एश्योर्ड + कुल वेस्टेड रिवर्शनरी बोनस + फाइनल एडिशनल बोनस (FAB)। बोनस दर हर साल LIC के मूल्यांकन के बाद घोषित होती है, इसलिए भविष्य का बोनस गारंटीड नहीं है — कैलकुलेटर में डाला गया बोनस अनुमान मात्र है। बीच में पॉलिसी बंद करने पर सरेंडर वैल्यू मिलती है, जो गारंटीड सरेंडर वैल्यू (GSV) और स्पेशल सरेंडर वैल्यू (SSV) में से जो ज्यादा हो, वह होती है। IRDAI के अक्टूबर 2024 के नियमों के बाद पात्र पारंपरिक पॉलिसियों में 1 पूर्ण वर्ष बाद भी SSV मिल सकता है, फिर भी शुरुआती वर्षों में सरेंडर पर जमा रकम से काफी कम वापस मिलता है और FAB भी छूट जाता है।\n\nतीसरा रास्ता अक्सर सबसे समझदार होता है — पेड-अप। प्रीमियम देना बंद कर दें, तो सम एश्योर्ड अनुपात में घट जाता है (पेड-अप SA = मूल SA × दिए गए प्रीमियम ÷ कुल प्रीमियम), जमा बोनस बना रहता है और रकम मूल मैच्योरिटी तिथि पर मिलती है। बचा हुआ सालाना प्रीमियम फिर टर्म इंश्योरेंस और SIP में लगाया जा सकता है। फैसला इस पर निर्भर करता है कि मैच्योरिटी में कितने साल बचे हैं — अंतिम 2-3 साल में आमतौर पर जारी रखना बेहतर रहता है, शुरुआत में सरेंडर या पेड-अप का गणित अक्सर जीतता है।\n\nयह कैलकुलेटर सालाना प्रीमियम, अवधि, सम एश्योर्ड और अनुमानित बोनस दर लेकर मैच्योरिटी रकम और IRR दिखाता है, साथ में सरेंडर वैल्यू डालने पर आज बंद करने का रिटर्न भी। टैक्स की बात करें तो 1 अप्रैल 2023 के बाद ली गई पारंपरिक पॉलिसियों में सालाना कुल प्रीमियम ₹5 लाख से ऊपर हो तो मैच्योरिटी लाभ टैक्सेबल हो सकता है। कोई भी फैसला लेने से पहले बीमा कंपनी से GSV और SSV दोनों लिखित में जरूर लें।", "howToSteps": [{"step": "प्रीमियम और अवधि डालें", "description": "सालाना प्रीमियम, कुल अवधि और अब तक दिए गए प्रीमियम की संख्या भरें।"}, {"step": "सम एश्योर्ड और बोनस दर डालें", "description": "पॉलिसी का सम एश्योर्ड और प्रति ₹1,000 पर अनुमानित बोनस दर भरें।"}, {"step": "सरेंडर वैल्यू डालें (वैकल्पिक)", "description": "कंपनी से मिली आज की सरेंडर वैल्यू डालने पर बंद करने का रिटर्न भी दिखेगा।"}, {"step": "IRR देखकर फैसला लें", "description": "मैच्योरिटी IRR की तुलना FD और महंगाई से करके जारी रखें, पेड-अप या सरेंडर चुनें।"}], "faqs": [{"question": "एंडोमेंट पॉलिसी का असली रिटर्न कितना होता है?", "answer": "आमतौर पर 4% से 5.5% सालाना IRR के आसपास, क्योंकि बोनस सम एश्योर्ड पर साधारण दर से बनता है और शुरुआती प्रीमियम का बड़ा हिस्सा खर्च व कमीशन में जाता है।"}, {"question": "मैच्योरिटी पर कितना मिलेगा?", "answer": "सम एश्योर्ड + कुल वेस्टेड रिवर्शनरी बोनस + फाइनल एडिशनल बोनस। बोनस दर हर साल घोषित होती है, इसलिए अंतिम रकम अनुमान से कुछ ऊपर-नीचे हो सकती है।"}, {"question": "बीच में पॉलिसी बंद करने पर क्या मिलेगा?", "answer": "गारंटीड सरेंडर वैल्यू और स्पेशल सरेंडर वैल्यू में से जो ज्यादा हो वह मिलेगा; फाइनल एडिशनल बोनस छूट जाएगा। शुरुआती वर्षों में यह जमा प्रीमियम से काफी कम हो सकता है।"}, {"question": "पेड-अप करने का मतलब क्या है?", "answer": "प्रीमियम देना बंद कर देने पर सम एश्योर्ड दिए गए प्रीमियम के अनुपात में घट जाता है, जमा बोनस बना रहता है और रकम मूल मैच्योरिटी तिथि पर मिलती है।"}, {"question": "मैच्योरिटी रकम पर टैक्स लगेगा क्या?", "answer": "1 अप्रैल 2023 के बाद जारी पारंपरिक पॉलिसियों में अगर सभी ऐसी पॉलिसियों का कुल सालाना प्रीमियम ₹5 लाख से ऊपर है, तो मैच्योरिटी लाभ टैक्सेबल हो सकता है; उससे कम पर आमतौर पर छूट रहती है।"}], "relatedCalculators": ["life-insurance-calculator", "term-insurance-calculator", "sip-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "मैच्योरिटी = सम एश्योर्ड + (बोनस दर प्रति ₹1,000 × सम एश्योर्ड/1,000 × वर्ष) + FAB। IRR वह दर r है जिस पर सभी प्रीमियमों का वर्तमान मूल्य मैच्योरिटी रकम के वर्तमान मूल्य के बराबर हो: Σ प्रीमियम/(1+r)^t = मैच्योरिटी/(1+r)^n। सरेंडर IRR इसी समीकरण में मैच्योरिटी की जगह आज की सरेंडर वैल्यू रखकर निकाला जाता है।"},
      {"id": "health-insurance-premium-80d-vs-new-regime-calculator", "name": "Health Insurance Premium 80D vs New Regime Calculator", "seoTitle": "80D vs New Regime Calculator 2026 - Health Insurance Tax Bachat | MoneyCal", "hinglishTitle": "हेल्थ इंश्योरेंस प्रीमियम पर टैक्स छूट चाहिए तो पुरानी व्यवस्था चुनें या नई? 80D का असली फायदा निकालें", "description": "धारा 80D में स्वास्थ्य बीमा प्रीमियम पर ₹25,000 से ₹1,00,000 तक की कटौती का टैक्स लाभ निकालें और नई टैक्स व्यवस्था से तुलना करें।", "keywords": ["80d calculator", "health insurance tax chhoot", "80d vs new regime", "medical insurance premium deduction", "parents health insurance 80d", "senior citizen 80d 50000", "health insurance gst exempt"], "category": "Insurance Calculators", "primaryKeyword": "80d calculator", "introduction": "हर साल मार्च में लोग सिर्फ टैक्स बचाने के लिए हेल्थ इंश्योरेंस खरीदते हैं, लेकिन 27 दिसंबर 2026 की स्थिति में सच्चाई यह है कि धारा 80D की कटौती सिर्फ पुरानी टैक्स व्यवस्था में मिलती है — नई व्यवस्था (डिफॉल्ट) में प्रीमियम पर एक रुपये की भी आयकर छूट नहीं है। इसलिए असली सवाल यह नहीं कि प्रीमियम कितना है, बल्कि यह है कि आपकी कुल कटौतियां इतनी हैं या नहीं कि पुरानी व्यवस्था नई व्यवस्था से सस्ती पड़े। यह कैलकुलेटर ठीक यही हिसाब लगाता है।\n\n80D की सीमा दो अलग-अलग खानों में बंटी है। खुद, पति/पत्नी और आश्रित बच्चों के प्रीमियम पर ₹25,000 तक (बीमित व्यक्ति 60+ हो तो ₹50,000), और माता-पिता के प्रीमियम पर अलग से ₹25,000 तक (माता-पिता वरिष्ठ नागरिक हों तो ₹50,000)। इस तरह 60 से कम आयु का व्यक्ति वरिष्ठ माता-पिता समेत अधिकतम ₹75,000 और खुद भी वरिष्ठ हो तो ₹1,00,000 तक कटौती ले सकता है। प्रिवेंटिव हेल्थ चेकअप का ₹5,000 इन्हीं सीमाओं के भीतर शामिल है, और बिना बीमा वाले वरिष्ठ नागरिक के इलाज खर्च पर ₹50,000 तक की कटौती भी इसी धारा में मिलती है। प्रीमियम नकद में दिया हो तो कटौती नहीं मिलती — चेक, कार्ड या ऑनलाइन भुगतान जरूरी है।\n\nएक अच्छी खबर प्रीमियम की कीमत पर है: 22 सितंबर 2025 से व्यक्तिगत स्वास्थ्य और जीवन बीमा पॉलिसियों पर GST शून्य हो गया है, पहले 18% लगता था। यानी वही पॉलिसी अब सस्ती मिलती है, चाहे आप कोई भी टैक्स व्यवस्था चुनें। Income-tax Act, 2025 में 80D अब धारा 126 है, लेकिन सीमाएं वही हैं।\n\nउदाहरण: आपकी आय ₹15 लाख है, आप 60 से कम हैं और वरिष्ठ माता-पिता समेत कुल प्रीमियम ₹70,000 देते हैं, तो 80D कटौती ₹25,000 + ₹50,000 की सीमा में ₹70,000 तक हो सकती है। 30% स्लैब में यह करीब ₹21,840 (सेस समेत) टैक्स बचाती है — लेकिन अगर बाकी कटौतियां (80C, HRA आदि) कम हैं, तो नई व्यवस्था की कम दरें फिर भी ज्यादा बचा सकती हैं। कैलकुलेटर में प्रीमियम, आयु और कुल आय डालकर दोनों व्यवस्थाओं का टैक्स साथ-साथ देखें, तभी फैसला लें।", "howToSteps": [{"step": "प्रीमियम की रकम डालें", "description": "खुद/परिवार और माता-पिता के प्रीमियम अलग-अलग भरें, क्योंकि सीमाएं अलग हैं।"}, {"step": "आयु श्रेणी चुनें", "description": "बीमित व्यक्ति या माता-पिता 60+ हों तो सीमा ₹25,000 से बढ़कर ₹50,000 हो जाती है।"}, {"step": "कुल आय और अन्य कटौतियां डालें", "description": "80C, HRA समेत बाकी कटौतियां भरें ताकि पुरानी बनाम नई व्यवस्था की सही तुलना हो।"}, {"step": "कौन सी व्यवस्था सस्ती है देखें", "description": "80D से टैक्स बचत और दोनों व्यवस्थाओं का कुल टैक्स साथ दिखेगा।"}], "faqs": [{"question": "80D में अधिकतम कितनी कटौती मिल सकती है?", "answer": "खुद/परिवार के लिए ₹25,000 (60+ पर ₹50,000) और माता-पिता के लिए अलग से ₹25,000 (वरिष्ठ हों तो ₹50,000)। अधिकतम कुल ₹1,00,000, जब आप और माता-पिता सभी वरिष्ठ नागरिक हों।"}, {"question": "नई टैक्स व्यवस्था में 80D मिलेगा क्या?", "answer": "नहीं। 80D सिर्फ पुरानी व्यवस्था में उपलब्ध है। नई व्यवस्था चुनने पर प्रीमियम पर कोई आयकर कटौती नहीं मिलती।"}, {"question": "हेल्थ इंश्योरेंस प्रीमियम पर GST कितना है?", "answer": "22 सितंबर 2025 से व्यक्तिगत स्वास्थ्य बीमा पॉलिसियों पर GST शून्य है; पहले 18% लगता था। ग्रुप पॉलिसियों पर यह छूट लागू नहीं है।"}, {"question": "माता-पिता का बीमा न हो तो भी कटौती मिलेगी?", "answer": "हाँ, बिना बीमा वाले वरिष्ठ नागरिक माता-पिता के इलाज खर्च पर ₹50,000 तक की कटौती 80D में मिलती है, लेकिन उसी व्यक्ति के लिए प्रीमियम और इलाज खर्च दोनों एक साथ नहीं लिए जा सकते।"}, {"question": "प्रीमियम नकद दिया हो तो कटौती मिलेगी?", "answer": "नहीं। प्रीमियम चेक, कार्ड या ऑनलाइन जैसे गैर-नकद माध्यम से दिया होना चाहिए; सिर्फ प्रिवेंटिव हेल्थ चेकअप का भुगतान नकद में भी चल सकता है, वह भी ₹5,000 की सीमा के भीतर।"}], "relatedCalculators": ["health-insurance-calculator", "section-80d-calculator", "income-tax-regime-comparison-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "80D कटौती = न्यूनतम(परिवार प्रीमियम, सीमा1) + न्यूनतम(माता-पिता प्रीमियम, सीमा2), जहां सीमा आयु के अनुसार ₹25,000 या ₹50,000। टैक्स बचत = कटौती × सीमांत स्लैब दर × 1.04 (सेस)। फिर पुरानी व्यवस्था का कुल टैक्स (सभी कटौतियों के बाद) और नई व्यवस्था का टैक्स (बिना 80D) तुलना करके कम वाला सुझाया जाता है।"},
      { id: 'term-insurance-calculator', name: 'Term Insurance Calculator', description: 'Term insurance calculator India to estimate premium, ideal sum assured, and long-term protection affordability for family financial security.', keywords: ['term insurance calculator india', 'term insurance premium calculator india 2026', 'how much term insurance cover do i need', '1 crore term insurance premium calculator', 'family protection insurance calculator india'], category: 'Insurance Calculators', relatedCalculators: ['human-life-value-calculator', 'health-insurance-calculator', 'life-insurance-calculator'] },
      { id: 'health-insurance-calculator', name: 'Health Insurance Calculator', description: 'Calculate health insurance premium and coverage', keywords: ['health insurance', 'medical insurance', 'premium', 'coverage', 'sum insured'], category: 'Insurance Calculators', relatedCalculators: ['term-insurance-calculator', 'section-80d-calculator'] },
      { id: 'life-insurance-calculator',
        url: '/insurance-tools/life-insurance-calculator', name: 'Life Insurance Calculator', description: 'Life insurance calculator India to estimate premium, compare policy types, assess ideal cover amount, and evaluate long-term affordability for family protection.', keywords: ['life insurance calculator india 2026', 'how much life insurance cover do i need india', 'life insurance premium calculator india', 'endowment vs term insurance calculator', 'ulip life insurance calculator india'], category: 'Insurance Calculators', relatedCalculators: ['term-insurance-calculator', 'human-life-value-calculator', 'health-insurance-calculator', 'financial-goal-calculator'] }
    ]
  },
  // Banking & Finance Tools
  {
    id: 'banking-calculators',
    name: 'Banking & Finance Tools',
    description: 'Essential banking tools and calculators for everyday financial needs',
    calculators: [
      {"id": "credit-card-reward-points-value-calculator", "name": "Credit Card Reward Points Value Calculator", "seoTitle": "Reward Points Value Calculator 2026 - 1 Point Kitne Rupaye Ka Hai | MoneyCal", "hinglishTitle": "आपके क्रेडिट कार्ड के रिवॉर्ड पॉइंट असल में कितने रुपये के हैं? कैशबैक, वाउचर और माइल्स में फर्क निकालें", "description": "क्रेडिट कार्ड रिवॉर्ड पॉइंट की असली रुपये में कीमत निकालें — स्टेटमेंट क्रेडिट, वाउचर, ट्रैवल पोर्टल और एयर माइल्स में वही पॉइंट कितना देता है, तुलना समेत।", "keywords": ["reward points value calculator", "1 reward point kitne rupaye", "credit card points hindi", "points vs cashback", "reward points redemption", "air miles value india", "credit card rewards calculator"], "category": "Banking & Finance Tools", "primaryKeyword": "reward points value calculator", "introduction": "'हर ₹100 खर्च पर 6 पॉइंट' सुनकर लगता है जैसे 6% वापसी मिल रही हो, लेकिन असली गणित पॉइंट की कीमत पर टिका है। भारत में एक रिवॉर्ड पॉइंट की कीमत तय नहीं होती — वही पॉइंट स्टेटमेंट क्रेडिट में 15 से 30 पैसे, वाउचर में 20 से 65 पैसे, बैंक के ट्रैवल पोर्टल पर प्रीमियम कार्डों में ₹1 तक, और एयरलाइन माइल्स में बदलकर अच्छे अवार्ड टिकट पर ₹1 से भी ज्यादा दे सकता है। 27 दिसंबर 2026 की स्थिति में यही दायरा चल रहा है, हालांकि बैंक अपने रिवॉर्ड कार्यक्रमों में अक्सर बदलाव (devaluation) करते रहते हैं, इसलिए रिडीम करने से पहले अपने कार्ड की मौजूदा शर्तें जरूर जांचें।\n\nउदाहरण से समझें: आपके पास 10,000 पॉइंट हैं। स्टेटमेंट क्रेडिट में 25 पैसे प्रति पॉइंट से सिर्फ ₹2,500 मिलेंगे। वाउचर में 30 पैसे से ₹3,000। ट्रैवल पोर्टल पर ₹1 प्रति पॉइंट वाले कार्ड पर पूरे ₹10,000 की फ्लाइट या होटल बुकिंग हो सकती है। यानी सिर्फ रिडेम्पशन का तरीका बदलने से वही पॉइंट चार गुना तक ज्यादा दे सकता है। उल्टा भी सच है — कैटलॉग के सामान में पॉइंट भुनाना आमतौर पर सबसे खराब सौदा होता है, क्योंकि वहां कीमत बढ़ा-चढ़ाकर दिखाई जाती है।\n\nकुछ छिपे खर्च भी गणित बिगाड़ते हैं। कई बैंक हर रिडेम्पशन पर ₹99 + GST शुल्क लेते हैं, इसलिए छोटे-छोटे रिडेम्पशन में शुल्क ही लाभ खा जाता है — पॉइंट जमा करके एक बार में भुनाना बेहतर रहता है। पॉइंट की एक्सपायरी भी होती है, आमतौर पर 2-3 साल, और एक्सपायर हुए पॉइंट की कीमत शून्य है। इसलिए सबसे खराब रिडेम्पशन भी एक्सपायरी से बेहतर है।\n\nयह कैलकुलेटर आपके पॉइंट, प्रति ₹100 पर मिलने वाले पॉइंट और हर रिडेम्पशन तरीके की प्रति-पॉइंट कीमत लेकर कुल मूल्य और खर्च पर प्रभावी वापसी प्रतिशत दिखाता है। इससे आप यह भी तय कर सकते हैं कि आपका कार्ड कैशबैक कार्ड से बेहतर है या नहीं — कैशबैक में ₹1 हमेशा ₹1 ही होता है, जबकि पॉइंट की कीमत आपकी रिडेम्पशन समझदारी पर निर्भर करती है। वार्षिक शुल्क घटाकर शुद्ध लाभ देखना न भूलें।", "howToSteps": [{"step": "कुल पॉइंट डालें", "description": "आपके कार्ड में जमा कुल रिवॉर्ड पॉइंट भरें।"}, {"step": "रिडेम्पशन तरीका चुनें", "description": "स्टेटमेंट क्रेडिट, वाउचर, ट्रैवल पोर्टल या एयर माइल्स — या अपने कार्ड की प्रति-पॉइंट कीमत खुद डालें।"}, {"step": "खर्च और शुल्क डालें", "description": "पॉइंट कमाने में हुआ कुल खर्च और कार्ड का वार्षिक शुल्क भरें।"}, {"step": "असली मूल्य और वापसी देखें", "description": "पॉइंट की रुपये में कीमत, प्रभावी वापसी प्रतिशत और शुल्क के बाद शुद्ध लाभ दिखेगा।"}], "faqs": [{"question": "1 रिवॉर्ड पॉइंट कितने रुपये का होता है?", "answer": "तय नहीं है — स्टेटमेंट क्रेडिट में आमतौर पर 15–30 पैसे, वाउचर में 20–65 पैसे, प्रीमियम कार्डों के ट्रैवल पोर्टल पर ₹1 तक और एयर माइल्स में उससे भी ज्यादा मिल सकता है।"}, {"question": "पॉइंट भुनाने का सबसे अच्छा तरीका कौन सा है?", "answer": "आमतौर पर एयरलाइन/होटल लॉयल्टी में ट्रांसफर या बैंक ट्रैवल पोर्टल पर फ्लाइट-होटल बुकिंग। कैटलॉग सामान और स्टेटमेंट क्रेडिट सबसे कम मूल्य देते हैं।"}, {"question": "रिवॉर्ड पॉइंट कार्ड अच्छा है या कैशबैक कार्ड?", "answer": "कैशबैक सीधा और निश्चित है। पॉइंट कार्ड तभी जीतता है जब आप पॉइंट ऊंची कीमत पर भुनाएं; स्टेटमेंट क्रेडिट में भुनाने पर अक्सर कैशबैक कार्ड ही बेहतर निकलता है।"}, {"question": "क्या पॉइंट एक्सपायर भी होते हैं?", "answer": "हाँ, अधिकांश बैंकों में पॉइंट 2–3 साल में एक्सपायर हो जाते हैं। एक्सपायरी से पहले कम मूल्य पर भी भुना लेना शून्य से बेहतर है।"}, {"question": "रिडेम्पशन पर शुल्क लगता है क्या?", "answer": "कई बैंक प्रति रिडेम्पशन ₹99 + GST तक शुल्क लेते हैं, कुछ बैंक नहीं लेते। इसलिए छोटे रिडेम्पशन की जगह पॉइंट जमा करके एक बार भुनाना फायदेमंद रहता है।"}], "relatedCalculators": ["credit-card-emi-calculator", "credit-card-finder", "budget-calculator"], "authorName": "Harsh Raj", "lastUpdated": "2026-12-27", "methodology": "पॉइंट मूल्य = कुल पॉइंट × प्रति-पॉइंट कीमत (रिडेम्पशन तरीके के अनुसार)। प्रभावी वापसी % = पॉइंट मूल्य ÷ पॉइंट कमाने का कुल खर्च × 100। शुद्ध लाभ = पॉइंट मूल्य − वार्षिक शुल्क − रिडेम्पशन शुल्क।"},
      { id: 'bank-charges-analyzer', name: 'Bank Charges & Penalty Analyzer', description: 'Compare hidden charges, penalties, and fees across all major Indian banks. Get personalized analysis to avoid unnecessary banking costs.', keywords: ['bank charges comparison india', 'minimum balance penalty calculator', 'ATM withdrawal fees', 'hidden bank charges', 'bank locker charges', 'cheque bounce penalty', 'SMS charges', 'digital banking fees', 'bank charges analyzer', 'banking cost comparison', 'avoid bank penalties', 'bank fee Calculator india'], category: 'Banking & Finance Tools', relatedCalculators: ['bank-ifsc-finder', 'atm-locator', 'interest-rates-comparison'] },
      { id: 'bank-ifsc-finder', name: 'Bank IFSC/MICR Finder', description: 'Find IFSC and MICR codes for any bank branch in India', keywords: ['ifsc', 'micr', 'bank code', 'branch code', 'bank transfer'], category: 'Banking & Finance Tools', relatedCalculators: ['atm-locator', 'bank-holiday-calendar'] },
      { id: 'atm-locator', name: 'ATM Locator', description: 'Find ATMs near you with real-time information on cash availability', keywords: ['atm', 'cash withdrawal', 'bank', 'cash availability', 'atm finder'], category: 'Banking & Finance Tools', relatedCalculators: ['bank-ifsc-finder', 'bank-holiday-calendar'] },
      { id: 'bank-holiday-calendar', name: 'Bank Holiday Calendar', description: 'Check bank holidays across all states in India', keywords: ['bank holiday', 'bank closed', 'holiday calendar', 'banking hours'], category: 'Banking & Finance Tools', relatedCalculators: ['bank-ifsc-finder', 'atm-locator'] },
      { id: 'interest-rates-comparison', name: 'Interest Rates Comparison', description: 'Compare interest rates across banks for various financial products', keywords: ['interest rates', 'bank rates', 'fd rates', 'loan rates', 'savings rates'], category: 'Banking & Finance Tools', relatedCalculators: ['fd-calculator', 'savings-account-calculator'] },
      { id: 'savings-account-calculator', name: 'Savings Account Calculator', description: 'Calculate interest earned on your savings account', keywords: ['savings account', 'interest calculation', 'bank interest', 'savings interest'], category: 'Banking & Finance Tools', relatedCalculators: ['fd-calculator', 'interest-rates-comparison'] },
      { id: 'currency-converter', name: 'Currency Converter', description: 'Advanced currency converter India with benchmark FX rate, provider markup impact, fee-adjusted final amount, and INR-first travel/remittance planning.', keywords: ['currency converter india 2026', 'inr to usd converter india', 'forex markup calculator india', 'exchange rate calculator inr aed eur', 'remittance conversion calculator india', 'travel currency converter india', 'fx spread and fee calculator'], category: 'Banking & Finance Tools', relatedCalculators: ['interest-rates-comparison', 'forex-margin-calculator', 'forex-pip-calculator'] },
      { id: 'upi-failure-troubleshooter', name: 'UPI Failure Troubleshooter', description: 'Diagnose and fix UPI transaction failures', keywords: ['upi', 'upi failure', 'payment failure', 'transaction failure', 'troubleshoot'], category: 'Banking & Finance Tools', relatedCalculators: ['bank-ifsc-finder', 'atm-locator'] },

      { id: 'credit-card-finder', name: 'Credit Card Finder & Score Estimator', description: 'Find the best credit card based on your spending patterns and estimate your credit score', keywords: ['credit card', 'credit score', 'rewards', 'cashback', 'eligibility', 'cibil score', 'credit rating'], category: 'Banking & Finance Tools', relatedCalculators: ['credit-card-emi-calculator', 'loan-affordability-calculator', 'emi-calculator'] },
      { id: 'take-home-salary-calculator', name: 'Take Home Salary Calculator', description: 'Calculate your net take-home salary after deductions including income tax, PF, professional tax, and other statutory deductions in India.', keywords: ['take home salary Calculator india', 'salary Calculator after tax', 'net salary calculator', 'salary after deductions calculator', 'income tax salary calculator'], category: 'Banking & Finance Tools', relatedCalculators: ['income-tax-calculator', 'hra-exemption-calculator', 'section-80c-calculator'] }
    ]
  },
  // FinTech & Payments
  {
    id: 'fintech-payments',
    name: 'FinTech & Payments',
    description: 'Modern financial technology tools for digital payments, virtual cards, and innovative lending solutions',
    calculators: [
      {
        id: 'step-up-sip-calculator',
        name: 'The Step-up Wealth Multiplier',
        description: 'Advanced Step-up SIP Calculator India 2026. Maximize your mutual fund corpus with geometric compounding increments. Professional wealth projection for FY 2026-27.',
        keywords: ['step up sip calculator', 'top up sip calculator india', 'geometric compounding sip', 'wealth multiplier calculator', 'sip with annual increment', 'best mutual fund planner 2026'],
        category: 'FinTech & Payments',
        relatedCalculators: ['sip-calculator', 'mutual-fund-returns-calculator', 'retirement-calculator', 'tax-strategy-wizard'],
        faqs: [
          { question: 'Why is Step-up SIP better than a regular SIP?', answer: 'A regular SIP remains constant, while a Step-up SIP grows with your income. Increasing your SIP by just 10% annually can result in a 130% larger corpus over 20 years compared to a flat SIP.' }
        ],
        info: [
          'The Wealth Multiplier utilizes the power of "Incremental Savings". By aligning your investment growth with your career progression, you reach your financial milestones years earlier.',
          'Emerald Prosperity Aesthetic: This tool is optimized for visual clarity, showing the momentum of your wealth as it hits the exponential curve.'
        ]
      },
      { id: 'inflation-adjusted-sip-calculator', name: 'Inflation-Adjusted SIP & Retirement Planner', description: 'Plan your retirement with inflation-adjusted SIP investments', keywords: ['inflation', 'retirement', 'corpus', 'sip', 'real returns'], category: 'FinTech & Payments', relatedCalculators: ['retirement-calculator', 'step-up-sip-calculator', 'sip-calculator'] },
      { id: 'rent-vs-buy-advanced-calculator', name: 'Rent vs Buy Advanced Calculator', description: 'Comprehensive analysis of renting versus buying property with HRA benefits', keywords: ['rent vs buy', 'hra', 'property', 'real estate', 'tax benefits'], category: 'FinTech & Payments', relatedCalculators: ['rent-vs-buy-calculator', 'hra-exemption-calculator', 'home-loan-calculator'] },
      { id: 'gold-etf-vs-physical-calculator', name: 'Gold ETF vs Physical Gold ROI Calculator', description: 'Compare returns on investment between Gold ETF and physical gold', keywords: ['gold etf', 'physical gold', 'gold investment', 'roi', 'tax implications'], category: 'FinTech & Payments', relatedCalculators: ['gold-investment-calculator', 'capital-gains-tax-advanced-calculator', 'mutual-fund-returns-calculator'] },
      { id: 'income-tax-regime-comparison-calculator', name: 'Income Tax Regime Comparison Calculator', description: 'Compare old vs new tax regime in India with deductions, slab impact, surcharge, cess, and final tax outgo.', keywords: ['old vs new tax regime calculator india', 'income tax regime comparison fy 2026-27', 'which tax regime is better calculator', 'new regime vs old regime with deductions', 'tax liability comparison india'], category: 'FinTech & Payments', relatedCalculators: ['income-tax-calculator', 'tax-saving-investment-calculator', 'section-80c-calculator', 'hra-exemption-calculator', 'section-80d-calculator'] },
      { id: 'capital-gains-tax-advanced-calculator', name: 'Capital Gains Tax Advanced Calculator', description: 'Advanced capital gains calculator with holding period checks, indexation scenarios, and asset-specific tax treatment.', keywords: ['advanced capital gains tax calculator india', 'indexation capital gains calculator', 'asset wise ltcg stcg calculator', 'property gold debt equity gains tax calculator', 'capital gains with indexation calculator india'], category: 'FinTech & Payments', relatedCalculators: ['capital-gains-tax-calculator', 'income-tax-calculator', 'gold-etf-vs-physical-calculator'] },
      { id: 'gst-seller-calculator', name: 'GST Calculator for Sellers', description: 'Business GST calculator with invoice-ready output for B2B and B2C transactions including state-wise tax split.', keywords: ['gst calculator for sellers india', 'gst invoice calculator b2b b2c', 'seller gst calculation tool', 'gst invoice breakup cgst sgst igst', 'business gst compliance calculator'], category: 'FinTech & Payments', relatedCalculators: ['gst-calculator', 'profit-margin-calculator', 'break-even-calculator'] },
      { id: 'virtual-card-issuer', name: 'Virtual Card Issuer', description: 'Generate virtual cards for secure online transactions', keywords: ['virtual card', 'online payment', 'secure transaction', 'digital card', 'e-commerce'], category: 'FinTech & Payments', relatedCalculators: ['credit-card-emi-calculator', 'bnpl-calculator'] },
      { id: 'bnpl-calculator', name: 'Buy Now Pay Later (BNPL) Calculator', description: 'Calculate installments and costs for Buy Now Pay Later services', keywords: ['bnpl', 'buy now pay later', 'emi', 'installment', 'no cost emi'], category: 'FinTech & Payments', relatedCalculators: ['credit-card-emi-calculator', 'personal-loan-calculator', 'virtual-card-issuer'] },
      { id: 'p2p-lending-calculator', name: 'Peer-to-Peer Lending Calculator', description: 'Calculate returns and risks for P2P lending investments', keywords: ['p2p lending', 'peer to peer', 'alternative investment', 'lending', 'borrowing'], category: 'FinTech & Payments', relatedCalculators: ['personal-loan-calculator', 'loan-affordability-calculator', 'bnpl-calculator'] }
    ]
  },
  // Investments & Wealth Management
  {
    id: 'investments-wealth-management',
    name: 'Investments & Wealth Management',
    description: 'Advanced tools for portfolio optimization, investment tracking, and wealth management',
    calculators: [
      { id: 'mutual-fund-overlap-checker',
        url: '/finance-tools/mutual-fund-overlap-checker', name: 'Mutual Fund Overlap Checker', description: 'Mutual fund overlap checker India to compare common holdings, overlap percentage, and diversification quality across equity portfolios.', keywords: ['mutual fund overlap checker india', 'fund overlap calculator', 'portfolio overlap between mutual funds', 'mutual fund diversification tool', 'common stocks in mutual funds'], category: 'Investments & Wealth Management', relatedCalculators: ['mutual-fund-returns-calculator', 'asset-allocation-planner', 'sip-calculator'] },
      { 
        id: 'xirr-tracker', 
        name: 'XIRR Tracker for Irregular Investments', 
        description: 'Calculate XIRR for irregular investments, SIPs, redemptions, and portfolio cash flows with annualized return tracking.', 
        keywords: ['xirr calculator india', 'xirr for irregular cash flows', 'mutual fund xirr tracker', 'sip xirr calculator', 'annualized return with multiple transactions'], 
        category: 'Investments & Wealth Management', 
        relatedCalculators: ['mutual-fund-returns-calculator', 'sip-calculator', 'lumpsum-calculator'],
        info: {
          title: "XIRR Tracker",
          description: "Internal Rate of Return (XIRR) is the definitive way to track portfolio performance with non-periodic cash flows. This tracker uses Newton's method for precise annualized yield reporting.",
          benefits: ["Precision Timing", "Multiple SIP/Lumpsum Entries", "Redemption Impact Tracking", "Portfolio Performance Audit"],
          howToSteps: [
            { step: "Input Dates", details: "List the exact date of every buy and sell operation." },
            { step: "Assign Amounts", details: "Provide the investment (outflow) or withdrawal (inflow) amount." },
            { step: "Add Current Value", details: "Enter today's portfolio value as the final transaction line." },
            { step: "Audit XIRR", details: "The annualized percentage return will be generated instantly." }
          ],
          examples: [
            {
              scenario: "3-Year Irregular SIP",
              inputs: [{ label: "Invested", value: "₹5L over 3 yrs" }, { label: "Curr Value", value: "₹7.2L" }],
              result: "18.3% XIRR",
              explanation: "XIRR calculates the exact rate at which your invested capital grew, regardless of the messy timing."
            }
          ],
          tips: ["Higher XIRR than Nifty 50 over 5 years indicates alpha generation.", "Always use the 'Final Market Value' as the closing flow."],
          mistakes: ["Entering the total invested amount as a single line for SIPs (breaks timing precision).", "Miscalculating the terminal value date."],
          faqs: [
            { question: "What is a good XIRR?", answer: "For long-term equity in India, 12-15% is healthy. Anything above 18% is exceptional." },
            { question: "Why is XIRR zero?", answer: "This usually happens if the current value or initial date is missing." }
          ]
        }
      },
      { id: 'dividend-yield-calculator', name: 'Dividend Yield & Reinvestment Calculator', description: 'Estimate dividend yield, after-tax dividend income, and long-term corpus impact using reinvestment (DRIP) scenarios.', keywords: ['dividend yield calculator india', 'dividend reinvestment calculator', 'drip calculator', 'after tax dividend return', 'dividend stock income calculator'], category: 'Investments & Wealth Management', relatedCalculators: ['mutual-fund-returns-calculator', 'lumpsum-calculator', 'compound-interest-calculator'] },
      { id: 'asset-allocation-planner', name: 'Asset Allocation Planner', description: 'Build a goal-based asset allocation plan using age, risk profile, horizon, and expected return assumptions.', keywords: ['asset allocation planner india', 'portfolio allocation calculator', 'equity debt gold allocation', 'risk based asset allocation', 'goal based portfolio planning'], category: 'Investments & Wealth Management', relatedCalculators: ['risk-appetite-assessment', 'mutual-fund-overlap-checker', 'retirement-calculator'] },
      { id: 'risk-appetite-assessment', name: 'Risk Appetite Assessment Tool', description: 'Assess investment risk tolerance through a structured questionnaire and map to suitable portfolio allocation bands.', keywords: ['risk appetite assessment india', 'investment risk profile tool', 'risk tolerance questionnaire', 'aggressive moderate conservative investor test', 'portfolio risk suitability'], category: 'Investments & Wealth Management', relatedCalculators: ['asset-allocation-planner', 'mutual-fund-overlap-checker', 'retirement-calculator'] },
      { id: 'crowdfunding-investment-portal', name: 'Crowdfunding Startup Investment Portal', description: 'Evaluate startup crowdfunding opportunities with risk filters, ticket-size planning, and portfolio suitability checks.', keywords: ['equity crowdfunding india', 'startup investment portal', 'crowdfunding investment analysis', 'startup risk assessment tool', 'early stage investment platform'], category: 'Investments & Wealth Management', relatedCalculators: ['p2p-lending-calculator', 'risk-appetite-assessment', 'asset-allocation-planner'] },
      { id: 'digital-wealth-robo-advisor', name: 'Digital Wealth Robo-Advisor', description: 'Get automated portfolio recommendations based on income, goals, risk tolerance, and investment horizon.', keywords: ['robo advisor india', 'automated investment planner', 'digital wealth management tool', 'personalized portfolio recommendation', 'goal based robo advisory'], category: 'Investments & Wealth Management', relatedCalculators: ['asset-allocation-planner', 'risk-appetite-assessment', 'sip-calculator'] },
      { id: 'stable-return-fixed-income-aggregator', name: 'Stable-Return Fixed-Income Aggregator', description: 'Compare fixed income products by rate, risk, tenure, taxability, and liquidity to choose stable return options.', keywords: ['fixed income comparison india', 'best fixed income options', 'fd bond debt returns comparison', 'stable return investment finder', 'low risk income products india'], category: 'Investments & Wealth Management', relatedCalculators: ['fd-calculator', 'post-office-schemes-calculator', 'ppf-calculator'] },
      { id: 'crypto-tax-estimator', name: 'Crypto Tax Estimator', description: 'Estimate crypto tax under Indian VDA rules with 30% tax treatment, transaction-based gains, and compliance-ready summaries.', keywords: ['crypto tax calculator india', 'vda tax estimator', 'bitcoin tax india 30 percent', 'crypto 1 percent tds calculator', 'cryptocurrency tax filing india'], category: 'Investments & Wealth Management', relatedCalculators: ['capital-gains-tax-advanced-calculator', 'income-tax-calculator', 'tds-calculator'] },
      { id: 'nri-stock-investment-dashboard', name: 'US/NRI Stock Investment Dashboard', description: 'Track US and Indian stock portfolios for NRIs with exchange-rate impact and cross-border tax planning context.', keywords: ['nri stock portfolio tracker', 'us stock investment for nri india', 'nri tax on us stocks india', 'cross border portfolio dashboard', 'nri equity investment tool'], category: 'Investments & Wealth Management', relatedCalculators: ['capital-gains-tax-advanced-calculator', 'currency-converter', 'asset-allocation-planner'] },
      { id: 'brokerage-calculator', name: 'Brokerage Calculator', description: 'Calculate brokerage, STT, GST, exchange charges, stamp duty, and net P&L for equity, futures, and options trades.', keywords: ['brokerage calculator india', 'intraday brokerage charges calculator', 'fno brokerage and taxes calculator', 'stt gst stamp duty calculator', 'net profit after trading charges'], category: 'Investments & Wealth Management', relatedCalculators: ['capital-gains-tax-calculator', 'margin-trading-calculator'] },
      { id: 'margin-trading-calculator', name: 'Margin Trading Calculator', description: 'Compute margin required, leverage exposure, target return, and stop-loss risk for margin trading positions.', keywords: ['margin trading calculator india', 'leverage trading risk calculator', 'margin requirement calculator', 'position sizing with leverage', 'stop loss impact on margin trade'], category: 'Investments & Wealth Management', relatedCalculators: ['brokerage-calculator', 'forex-margin-calculator'] },
      { id: 'commodity-margin-calculator', name: 'Commodity Margin Calculator', description: 'Estimate commodity futures margin, exposure value, and leverage for major contracts such as gold, silver, and crude.', keywords: ['commodity margin calculator india', 'mcx margin calculator', 'gold futures margin requirement', 'commodity leverage calculator', 'futures contract exposure calculator'], category: 'Investments & Wealth Management', relatedCalculators: ['margin-trading-calculator', 'brokerage-calculator'] },
      { id: 'forex-margin-calculator', name: 'Forex Margin Calculator', description: 'Calculate required margin, leverage ratio, and potential stop-loss impact for forex positions.', keywords: ['forex margin calculator india', 'currency trading margin requirement', 'forex leverage calculator', 'forex risk and margin tool', 'stop loss forex loss calculator'], category: 'Investments & Wealth Management', relatedCalculators: ['margin-trading-calculator', 'forex-pip-calculator'] },
      { id: 'forex-pip-calculator', name: 'Forex Pip Calculator', description: 'Calculate pip value by lot size, currency pair, and account currency for precise forex risk management.', keywords: ['forex pip calculator', 'pip value calculator inr', 'lot size pip value tool', 'currency pair pip calculation', 'forex position risk calculator'], category: 'Investments & Wealth Management', relatedCalculators: ['forex-margin-calculator', 'currency-converter'] }
    ]
  },
  // Personal Finance
  {
    id: 'personal-finance',
        url: '/personal-finance',
    name: 'Personal Finance',
    description: 'Manage your personal finances with our comprehensive calculators',
    calculators: [
      {"id": "pm-surya-ghar-subsidy-calculator", "name": "PM Surya Ghar Subsidy Calculator", "seoTitle": "PM Surya Ghar Subsidy Calculator - 1kW 2kW 3kW Par Kitni Subsidy | MoneyCal", "hinglishTitle": "छत पर सोलर लगाने पर पीएम सूर्य घर योजना में कितनी सब्सिडी मिलेगी?", "description": "PM Surya Ghar subsidy calculator se jaanein 1kW par 30000, 2kW par 60000 aur 3kW par 78000 tak ki kendriya subsidy. Apne system ki net keemat turant nikaalein.", "keywords": ["pm surya ghar subsidy calculator", "solar subsidy 78000", "rooftop solar subsidy hindi", "3kw solar price subsidy", "pm surya ghar muft bijli yojana", "solar panel subsidy calculator india"], "category": "Personal Finance", "primaryKeyword": "pm surya ghar subsidy calculator", "introduction": "पीएम सूर्य घर: मुफ्त बिजली योजना के तहत घर की छत पर सोलर लगाने पर केंद्र सरकार तय दर से सब्सिडी देती है, जो आपके बिल का प्रतिशत नहीं बल्कि क्षमता के हिसाब से तय रकम है। सामान्य राज्यों में पहले 2 किलोवाट तक ₹30,000 प्रति किलोवाट और तीसरे किलोवाट पर ₹18,000 मिलता है, इसलिए 1 किलोवाट पर ₹30,000, 2 किलोवाट पर ₹60,000 और 3 किलोवाट या उससे बड़े सिस्टम पर अधिकतम ₹78,000 सब्सिडी मिलती है। विशेष श्रेणी के राज्यों में यह सीमा ₹85,800 तक जाती है। 3 किलोवाट से बड़ी क्षमता पर केंद्रीय सब्सिडी नहीं बढ़ती, इसलिए जरूरत से बड़ा सिस्टम लगाने से पहले हिसाब जरूरी है। यह कैलकुलेटर आपकी प्रस्तावित क्षमता और इंस्टॉलर की कीमत लेकर सब्सिडी, आपकी जेब से जाने वाली शुद्ध लागत और मासिक बिजली खपत के हिसाब से उपयुक्त आकार का अंदाज़ा देता है। आवेदन राष्ट्रीय पोर्टल pmsuryaghar.gov.in से अपने बिजली कनेक्शन पर ही होता है और योजना की समय-सीमा का ध्यान रखना चाहिए।", "howToSteps": [{"step": "क्षमता चुनें", "description": "लगाने वाले सोलर सिस्टम की क्षमता किलोवाट में डालें, जैसे 2 या 3।"}, {"step": "राज्य श्रेणी बताएं", "description": "सामान्य राज्य है या विशेष श्रेणी का राज्य, यह चुनें।"}, {"step": "इंस्टॉलर कीमत डालें", "description": "वेंडर द्वारा बताई कुल कीमत भरें ताकि शुद्ध लागत निकल सके।"}, {"step": "सब्सिडी देखें", "description": "केंद्रीय सब्सिडी, शुद्ध लागत और उपयुक्त आकार का सुझाव देखें।"}], "faqs": [{"question": "3 किलोवाट सोलर पर कितनी सब्सिडी मिलती है?", "answer": "सामान्य राज्यों में ₹78,000 — पहले 2 किलोवाट पर ₹60,000 और तीसरे किलोवाट पर ₹18,000। विशेष श्रेणी राज्यों में ₹85,800 तक।"}, {"question": "5 किलोवाट लगाने पर सब्सिडी बढ़ेगी क्या?", "answer": "नहीं, केंद्रीय सब्सिडी 3 किलोवाट पर ही अधिकतम हो जाती है। 5 किलोवाट पर भी सामान्य राज्यों में ₹78,000 ही मिलेंगे।"}, {"question": "2.5 किलोवाट पर कितनी सब्सिडी बनेगी?", "answer": "₹69,000 — पहले 2 किलोवाट के ₹60,000 और आधे किलोवाट के ₹9,000 जोड़कर।"}, {"question": "सब्सिडी के लिए आवेदन कहाँ करें?", "answer": "राष्ट्रीय पोर्टल pmsuryaghar.gov.in पर अपने घरेलू बिजली कनेक्शन के माध्यम से आवेदन होता है; सिस्टम ग्रिड से जुड़ा और छत पर लगा होना चाहिए।"}, {"question": "मेरे घर के लिए कितने किलोवाट सही हैं?", "answer": "योजना मार्गदर्शन के अनुसार मासिक 150 यूनिट तक 1–2 किलोवाट, 150–300 यूनिट पर 2–3 किलोवाट और उससे अधिक खपत पर 3 किलोवाट से बड़ा सिस्टम उपयुक्त रहता है।"}], "relatedCalculators": ["emi-calculator", "fd-calculator", "sip-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: सब्सिडी = min(क्षमता, 2) × ₹30,000 + min(max(क्षमता − 2, 0), 1) × ₹18,000; विशेष श्रेणी राज्यों में दरें ₹33,000 और ₹19,800 हैं। शुद्ध लागत = इंस्टॉलर कीमत − सब्सिडी।"},
      {"id": "credit-card-minimum-due-calculator", "name": "Credit Card Minimum Due Calculator", "seoTitle": "Credit Card Minimum Due Calculator - Sirf Minimum Bharne Ka Asli Kharcha | MoneyCal", "hinglishTitle": "क्रेडिट कार्ड का सिर्फ मिनिमम ड्यू भरने से कर्ज खत्म होने में कितना समय लगेगा?", "description": "Credit card minimum due calculator se jaanein sirf minimum bharne par kitna byaaj lagega aur karz kab khatm hoga. Pura bill bharne se tulna karke faisla lein.", "keywords": ["credit card minimum due calculator", "minimum amount due credit card", "credit card interest calculator hindi", "credit card karz kaise khatm kare", "minimum due bharne ka nuksan", "credit card minimum payment trap"], "category": "Personal Finance", "primaryKeyword": "credit card minimum due calculator", "introduction": "क्रेडिट कार्ड बिल में दिखने वाला मिनिमम अमाउंट ड्यू अक्सर कुल बकाये का छोटा-सा हिस्सा, आमतौर पर करीब 5%, होता है। इसे भरने से लेट फीस तो बच जाती है, लेकिन बचा हुआ बकाया अगले महीने से भारी ब्याज के साथ आगे बढ़ता है और नई खरीद पर मिलने वाली ब्याज-मुक्त अवधि भी खत्म हो सकती है। यही वजह है कि सिर्फ मिनिमम भरते रहने से छोटा बकाया भी सालों तक खिंचता है और कुल ब्याज मूल रकम के करीब पहुँच जाता है। यह कैलकुलेटर आपका बकाया, मासिक ब्याज दर और मिनिमम प्रतिशत लेकर बताता है कि कर्ज खत्म होने में कितने महीने लगेंगे और कुल कितना ब्याज देना पड़ेगा। साथ में एक तय मासिक किस्त भरने का विकल्प भी तुलना के लिए मिलता है, जिससे साफ दिखता है कि थोड़ी-सी अतिरिक्त रकम हर महीने भरने से कितनी बड़ी बचत होती है।", "howToSteps": [{"step": "कुल बकाया डालें", "description": "क्रेडिट कार्ड का वर्तमान कुल बकाया रुपये में भरें।"}, {"step": "ब्याज दर बताएं", "description": "कार्ड की मासिक ब्याज दर डालें, जो स्टेटमेंट में लिखी होती है।"}, {"step": "मिनिमम प्रतिशत चुनें", "description": "बैंक द्वारा तय मिनिमम ड्यू प्रतिशत, आमतौर पर करीब 5%, भरें।"}, {"step": "तुलना देखें", "description": "सिर्फ मिनिमम बनाम तय किस्त — समय और कुल ब्याज की तुलना करें।"}], "faqs": [{"question": "मिनिमम ड्यू आमतौर पर कितना होता है?", "answer": "अधिकांश बैंकों में यह कुल बकाये का करीब 5% होता है, लेकिन सटीक प्रतिशत आपके कार्ड की शर्तों पर निर्भर करता है।"}, {"question": "सिर्फ मिनिमम भरने से क्रेडिट स्कोर खराब होता है क्या?", "answer": "समय पर मिनिमम भरने से लेट पेमेंट नहीं लगता, लेकिन लंबे समय तक ऊँचा बकाया बनाए रखना क्रेडिट उपयोग अनुपात बढ़ाकर स्कोर पर असर डाल सकता है।"}, {"question": "मिनिमम भरने के बाद ब्याज कब से लगता है?", "answer": "बचे हुए बकाये पर ब्याज लगता है और नई खरीद पर ब्याज-मुक्त अवधि आमतौर पर तब तक नहीं मिलती जब तक पूरा बकाया साफ न हो जाए।"}, {"question": "कर्ज जल्दी खत्म करने का तरीका क्या है?", "answer": "मिनिमम से अधिक एक तय रकम हर महीने भरें और नई खरीद रोकें। कैलकुलेटर में किस्त बढ़ाकर बचत तुरंत देख सकते हैं।"}, {"question": "क्या कार्ड बकाये को EMI में बदलना बेहतर है?", "answer": "यदि ब्याज दर कार्ड के सामान्य ब्याज से काफी कम हो तो EMI विकल्प सस्ता पड़ सकता है; प्रोसेसिंग फीस जोड़कर तुलना करें।"}], "relatedCalculators": ["credit-card-emi-calculator", "emi-calculator", "income-tax-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: हर महीने मिनिमम भुगतान = बकाया × मिनिमम प्रतिशत; ब्याज = बचा बकाया × मासिक ब्याज दर; नया बकाया = पुराना बकाया + ब्याज − भुगतान। यही चक्र बकाया शून्य होने तक दोहराया जाता है।"},
      {"id": "gold-making-charges-calculator", "name": "Gold Making Charges Calculator", "seoTitle": "Gold Making Charges Calculator - Gehne Ki Kul Keemat Janein | MoneyCal", "hinglishTitle": "सोने के गहने पर मेकिंग चार्ज जोड़कर कुल कीमत कितनी बनेगी?", "description": "Gold making charges calculator se sone ke gehne ki kul keemat, GST aur making charge ka hissa jaanein. Kharidne se pehle sahi daam ka hisaab lagayein aasani se.", "keywords": ["gold making charges calculator", "sone ka making charge", "gold jewellery price calculator", "making charges percent gold", "gst on gold jewellery", "gehne ki keemat kaise nikale"], "category": "Personal Finance", "primaryKeyword": "gold making charges calculator", "introduction": "सोने का गहना खरीदते समय बोर्ड पर लिखा भाव ही अंतिम कीमत नहीं होती। असली बिल में सोने के वजन के हिसाब से धातु की कीमत, उस पर मेकिंग चार्ज, कभी-कभी पत्थर या नग की कीमत और अंत में GST जुड़ता है। मेकिंग चार्ज साधारण गहनों पर कम और बारीक डिज़ाइन वाले गहनों पर काफी अधिक हो सकता है, इसलिए दो दुकानों के भाव की तुलना केवल सोने के रेट से करना भ्रम पैदा करता है। यह कैलकुलेटर वजन, प्रति ग्राम भाव और मेकिंग चार्ज प्रतिशत डालने पर धातु मूल्य, मेकिंग चार्ज की रकम, GST और कुल देय राशि अलग-अलग दिखाता है। साथ ही यह भी समझ आता है कि कुल बिल का कितना हिस्सा सिर्फ बनवाई में जा रहा है, जो बेचते समय वापस नहीं मिलता। शादी-ब्याह के मौसम में खरीदारी से पहले यह हिसाब लगाना बजट बचाने का सबसे आसान तरीका है।", "howToSteps": [{"step": "वजन और भाव डालें", "description": "गहने का वजन ग्राम में और उस दिन का प्रति ग्राम सोने का भाव भरें।"}, {"step": "मेकिंग चार्ज बताएं", "description": "दुकानदार द्वारा बताया गया मेकिंग चार्ज प्रतिशत या प्रति ग्राम रकम डालें।"}, {"step": "अन्य खर्च जोड़ें", "description": "पत्थर, नग या अन्य अतिरिक्त कीमत हो तो वह भी भरें।"}, {"step": "कुल बिल देखें", "description": "धातु मूल्य, मेकिंग चार्ज, GST और कुल कीमत का पूरा ब्योरा देखें।"}], "faqs": [{"question": "मेकिंग चार्ज आमतौर पर कितना होता है?", "answer": "यह डिज़ाइन और दुकान पर निर्भर करता है; साधारण गहनों पर कम और भारी बारीक काम वाले गहनों पर अधिक प्रतिशत लिया जाता है। खरीद से पहले प्रतिशत स्पष्ट पूछें।"}, {"question": "क्या मेकिंग चार्ज पर भी GST लगता है?", "answer": "हाँ, गहने की कुल कीमत, जिसमें मेकिंग चार्ज शामिल है, पर GST लागू होता है। बिल में इसका अलग ब्योरा मांगें।"}, {"question": "गहना बेचते समय मेकिंग चार्ज वापस मिलता है क्या?", "answer": "नहीं, बेचते समय आमतौर पर केवल सोने के वजन और शुद्धता के आधार पर कीमत मिलती है, मेकिंग चार्ज वापस नहीं मिलता।"}, {"question": "प्रति ग्राम मेकिंग चार्ज और प्रतिशत में क्या फर्क है?", "answer": "प्रतिशत वाला चार्ज सोने की कीमत के साथ बढ़ता-घटता है, जबकि प्रति ग्राम चार्ज तय रकम होता है। दोनों को कुल रकम में बदलकर तुलना करें।"}, {"question": "पुराना सोना देकर नया गहना लेने पर क्या देखें?", "answer": "पुराने सोने की शुद्धता, कटौती और नए गहने के मेकिंग चार्ज — तीनों का लिखित ब्योरा लेकर ही सौदा तय करें।"}], "relatedCalculators": ["gold-investment-calculator", "fd-calculator", "sip-calculator"], "authorName": "MoneyCal Team", "lastUpdated": "2026-12-26", "methodology": "फॉर्मूला: धातु मूल्य = वजन (ग्राम) × प्रति ग्राम भाव; मेकिंग चार्ज = धातु मूल्य × मेकिंग प्रतिशत (या वजन × प्रति ग्राम चार्ज); उप-योग = धातु मूल्य + मेकिंग चार्ज + अन्य कीमत; कुल कीमत = उप-योग + GST।"},
      { id: 'budget-calculator',
        url: '/tools/budget-calculator', name: 'Budget Calculator', description: 'Personal budget calculator India to track monthly income, category-wise expenses, and savings surplus for smarter money management.', keywords: ['budget calculator india', 'monthly expense tracker india', 'personal budget planner online', 'income expense calculator india', 'household budget calculator'], category: 'Personal Finance', relatedCalculators: ['emergency-fund-calculator', 'financial-goal-calculator', 'net-worth-calculator'] },
      { id: 'emergency-fund-calculator',
        url: '/tools/emergency-fund-calculator', name: 'Emergency Fund Calculator', description: 'Emergency fund calculator India to estimate 3 to 12 months safety corpus based on essential expenses and income risk profile.', keywords: ['emergency fund calculator india', 'how much emergency fund do i need', '6 month expense calculator', 'financial safety net calculator', 'emergency corpus planning india'], category: 'Personal Finance', relatedCalculators: ['budget-calculator', 'financial-goal-calculator', 'net-worth-calculator'] },
      { id: 'financial-goal-calculator', name: 'Financial Goal Calculator', description: 'Financial goal calculator to estimate monthly SIP needed for life goals using timeline, expected return, existing corpus, and annual step-up.', keywords: ['financial goal calculator india', 'monthly savings required calculator', 'goal planning calculator with sip', 'step up sip goal calculator', 'future goal planning tool india'], category: 'Personal Finance', relatedCalculators: ['budget-calculator', 'sip-calculator', 'inflation-calculator'] },
      { id: 'net-worth-calculator',
        url: '/tools/net-worth-calculator', name: 'Net Worth Calculator', description: 'Calculate personal net worth by listing assets and liabilities to monitor wealth growth, debt pressure, and financial health.', keywords: ['net worth calculator india', 'assets liabilities calculator', 'personal balance sheet calculator', 'wealth tracking tool india', 'financial health calculator'], category: 'Personal Finance', relatedCalculators: ['budget-calculator', 'debt-equity-calculator', 'financial-goal-calculator'] },
      { id: 'inflation-calculator', name: 'Inflation Calculator', description: 'Advanced inflation calculator India with future cost projection, present value estimation, and real return analysis for goal-based planning.', keywords: ['inflation calculator india 2026', 'future cost inflation calculator india', 'purchasing power loss calculator rupee', 'real return calculator after inflation india', 'education inflation calculator india', 'retirement inflation planning calculator', 'salary hike vs inflation calculator'], category: 'Personal Finance', relatedCalculators: ['retirement-calculator', 'inflation-adjusted-sip-calculator', 'financial-goal-calculator', 'sip-calculator', 'future-value-calculator'] },
      { id: 'interest-rate-converter', name: 'Interest Rate Converter', description: 'Convert flat, reducing, APR, and effective annual rates to compare loan offers accurately and avoid hidden borrowing costs.', keywords: ['interest rate converter india', 'flat to reducing interest converter', 'apr to eir calculator', 'loan interest comparison tool', 'reducing balance rate converter'], category: 'Personal Finance', relatedCalculators: ['emi-calculator', 'loan-comparison-calculator', 'personal-loan-calculator'] },
      { id: 'schemes-finder',
        url: '/schemes-finder', name: 'Govt Scheme Eligibility Checker', description: 'Find matching government schemes based on simple questions like age, income, and gender. Get eligibility details and apply links.', keywords: ['govt scheme eligibility checker', 'government schemes india', 'pm kisan eligibility check', 'sukanya samriddhi eligibility', 'scheme finder india'], category: 'Personal Finance', relatedCalculators: ['budget-calculator', 'emergency-fund-calculator'] }
    ]
  },
  // Math & Education Calculators
  {
    id: 'math-education-calculators',
    name: 'Math & Education Calculators',
    description: 'Essential mathematical calculators for students, teachers, and professionals',
    calculators: [
      { id: 'lcm-hcf-calculator', name: 'LCM and HCF Calculator', description: 'Calculate Least Common Multiple (LCM) and Highest Common Factor (HCF/GCD) of multiple numbers with step-by-step solutions using prime factorization, Euclidean algorithm, and division method.', keywords: ['lcm and hcf calculator with steps', 'gcd and lcm calculator for multiple numbers', 'least common multiple calculator online', 'highest common factor calculator', 'prime factorization lcm hcf solver', 'euclidean algorithm gcd calculator', 'math calculator for students india', 'lcm hcf for competitive exams'], category: 'Math & Education Calculators', relatedCalculators: ['compound-interest-calculator', 'simple-interest-calculator', 'gram-to-tola-converter', 'interest-rate-converter'] },
      { id: 'gram-to-tola-converter', name: 'Gram to Tola Converter', description: 'Precise weight conversion for gold and precious metals. Standard 11.6638g conversion rate with high accuracy for India, Pakistan, and South Asia.', keywords: ['gram to tola converter', 'tola to gram', 'gold weight calculator', '1 tola in grams', 'jewellers weight converter india'], category: 'Math & Education Calculators', relatedCalculators: ['gold-investment-calculator', 'lcm-hcf-calculator'] }
    ]
  },
  // Advisor & Marketing Tools
  {
    id: 'advisor-marketing-tools',
    name: 'Advisor & Marketing Tools',
    description: 'Professional tools for financial advisors, agents, and marketing professionals to grow their business.',
    calculators: [
      {
        id: 'promo-designer',
        url: '/tools/promo-designer',
        name: 'Promo Designer & Banner Maker',
        description: 'Create professional financial promotional banners for SIP, Loans, and Insurance instantly. Custom templates, high-res downloads, and SEO-optimized marketing tools for advisors.',
        keywords: ['promo designer online', 'finance banner maker', 'loan ad maker', 'sip poster generator', 'social media post maker finance', 'moneycal marketing tools', 'financial advisor marketing banner', 'insurance agent marketing tool'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['sip-calculator', 'loan-calculator', 'emi-calculator']
      },
      {
        id: 'poster-maker',
        url: '/tools/marketing/poster-maker',
        name: 'Goal Poster Maker',
        description: 'Create high-impact financial goal posters for retirement, education, and wealth. Professional templates for financial advisors.',
        keywords: ['financial poster maker', 'goal planning banner', 'wealth advisor marketing', 'sip poster creator'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['promo-designer', 'sip-calculator']
      },
      {
        id: 'sip-delay-visualizer',
        url: '/tools/marketing/sipdelay-visualizer',
        name: 'SIP Delay Visualizer',
        description: 'Visualize the cost of delaying your SIP investments. Professional posters for advisors to show wealth loss.',
        keywords: ['cost of delay calculator', 'sip delay visualizer', 'wealth loss calculator', 'advisor lead magnet'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['sip-calculator', 'poster-maker']
      },
      {
        id: 'loan-savings-visualizer',
        url: '/tools/marketing/loan-savings-visualizer',
        name: 'Loan Savings Visualizer',
        description: 'Show clients how much interest they can save with extra EMI payments. Visual posters for loan advisors.',
        keywords: ['loan savings calculator', 'emi savings visualizer', 'interest saving tool', 'prepayment benefit visualizer'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['loan-calculator', 'emi-calculator']
      },
      {
        id: 'email-signature-generator',
        url: '/tools/marketing/email-signature-generator',
        name: 'Email Signature Generator',
        description: 'Create professional branded email signatures for financial advisors and bankers. Free HD downloads.',
        keywords: ['email signature generator finance', 'professional email signature', 'advisor branding tool'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['promo-designer']
      },
      {
        id: 'roi-comparison-designer',
        url: '/tools/marketing/roicomparison-designer',
        name: 'ROI Comparison Designer',
        description: 'Visual comparison of returns from SIP, FD, Gold, and Real Estate. High-impact marketing graphics.',
        keywords: ['roi comparison tool', 'sip vs fd visualizer', 'investment return comparison creator'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['poster-maker', 'sip-calculator']
      },
      {
        id: 'tax-bucket-visualizer',
        url: '/tools/marketing/tax-bucket-visualizer',
        name: 'Tax Bucket Visualizer',
        description: 'Visualize tax saving progress across 80C, 80D, and NPS. Fill your buckets before March 31st!',
        keywords: ['tax saving bucket', '80c visualizer', 'tax planning lead magnet'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['income-tax-calculator']
      },
      {
        id: 'investment-risk-profiler',
        url: '/tools/marketing/investment-risk-profiler',
        name: 'Investment Risk Profiler',
        description: 'Interactive quiz to find your investor DNA and ideal asset allocation. Lead generation for advisors.',
        keywords: ['risk profiler quiz', 'investor dna test', 'risk tolerance calculator'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['sip-calculator', 'poster-maker']
      },
      {
        id: 'education-cost-visualizer',
        url: '/tools/marketing/education-cost-visualizer',
        name: 'Education Cost Visualizer',
        description: 'Project future costs of higher education with inflation. Visual planning for parents.',
        keywords: ['education inflation calculator', 'future college cost visualizer', 'child plan lead magnet'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['poster-maker', 'sip-calculator']
      },
      {
        id: 'retirement-scorecard',
        url: '/tools/marketing/retirement-scorecard',
        name: 'Retirement Scorecard',
        description: 'Assess retirement readiness and corpus gaps visually. High-ticket lead magnet for planners.',
        keywords: ['retirement scorecard', 'retirement readiness visualizer', 'corpus gap calculator'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['retirement-calculator', 'poster-maker']
      },
      {
        id: 'referral-message-builder',
        url: '/tools/marketing/referral-message-builder',
        name: 'Referral Message Builder',
        description: 'Craft professional high-conversion WhatsApp referral messages for your clients.',
        keywords: ['financial advisor referral template', 'whatsapp referral builder', 'client referral tool'],
        category: 'Advisor & Marketing Tools',
        relatedCalculators: ['promo-designer', 'email-signature-generator']
      }
    ]
  }
];


// Dedupe by calculator id (first/best entry wins) so listings and sitemap never repeat a tool.
const seenCalcIds = new Set<string>();
export const calculatorCategories: CalculatorCategory[] = rawCalculatorCategories
  .map((cat) => ({ ...cat, calculators: cat.calculators.filter((c) => !seenCalcIds.has(c.id) && seenCalcIds.add(c.id)) }))
  .filter((cat) => cat.calculators.length > 0);
