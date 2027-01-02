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
  exampleTable?: { label: string; value: string }[];
  sourceName?: string;
  sourceUrl?: string;
  seoUpgraded2027?: boolean;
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
      {"id": "pm-kisan-kist-kcc-byaaj-bachat-calculator", "name": "PM Kisan Kist KCC Byaaj Bachat Calculator", "seoTitle": "PM Kisan Kist Se KCC Byaaj Kitna Bachega? | MoneyCal", "hinglishTitle": "PM Kisan की किस्त से KCC ब्याज कितना बचेगा?", "description": "KCC loan, ब्याज दर और किस्त की रकम डालकर जानें कि PM Kisan की किस्त loan में जल्दी जमा करने से ब्याज कितना बचता है।", "keywords": ["pm kisan kcc byaaj", "kisan credit card byaaj bachat", "kist se loan chukana", "kcc interest saving hindi"], "category": "Loan Calculators", "introduction": "फसल ऋण लिए हुए किसान के लिए PM Kisan की किस्त सिर्फ खर्च का सहारा नहीं है, यह ब्याज बचाने का मौका भी बन सकती है। तरीका सीधा है: किस्त आते ही वह रकम KCC loan में जमा कर दें, तो उतनी रकम पर आगे का ब्याज नहीं लगेगा। बचत छोटी लग सकती है, लेकिन हर साल दोहराने से यह आदत loan का बोझ हल्का करती है। PM Kisan में हर किस्त ₹2,000 की होती है और साल में तीन किस्तें, कुल ₹6,000 मिलते हैं। 25वीं किस्त की तारीख अभी घोषित नहीं हुई है। अब उदाहरण लें: मान लीजिए KCC loan ₹1,00,000 है और साल भर की तीनों किस्तें, कुल ₹6,000, loan की देय तारीख से औसतन 6 महीने पहले जमा कर दी जाती हैं। अगर ब्याज दर 7 प्रतिशत है, जो KCC की सामान्य दर के रूप में यहां उदाहरण है, तो ब्याज बचत करीब ₹210 होगी। समय पर चुकाने पर मिलने वाली छूट के बाद प्रभावी दर 4 प्रतिशत बैठे, तो वही बचत करीब ₹120 होगी। रकम छोटी है, लेकिन यह बिना extra कमाई के मिली बचत है, और किस्त खर्च में उड़ जाने के बजाय loan घटाती है। असली फायदा तब बढ़ता है जब किस्त के साथ फसल की आमदनी का हिस्सा भी समय पर जमा हो और loan समय पर बंद होकर अगली फसल के लिए फिर उपलब्ध रहे। यह कैलकुलेटर loan रकम, ब्याज दर, जमा की जाने वाली किस्त रकम और कितने महीने पहले जमा किया, यह डालकर ब्याज बचत दिखाता है। अपने bank से ब्याज गणना की विधि और समय पर भुगतान की शर्तें ज़रूर पूछ लें, क्योंकि असली बचत bank के नियम से तय होगी।", "howToSteps": [{"step": "KCC loan डालें", "description": "अपना बकाया loan भरें, डिफॉल्ट ₹1,00,000 उदाहरण है।"}, {"step": "ब्याज दर भरें", "description": "अपनी असली दर डालें, डिफॉल्ट 7% उदाहरण है।"}, {"step": "किस्त रकम डालें", "description": "Loan में जमा की जाने वाली रकम भरें, डिफॉल्ट साल की तीन किस्तें ₹6,000 है।"}, {"step": "महीने पहले बताएं", "description": "देय तारीख से कितने महीने पहले जमा किया, वह डालकर बचत देखें।"}], "faqs": [{"question": "PM Kisan की किस्त से KCC ब्याज कितना बचेगा?", "answer": "उदाहरण में साल की ₹6,000 किस्तें 6 महीने पहले जमा करने पर 7% दर से करीब ₹210 और 4% प्रभावी दर से करीब ₹120 ब्याज बचता है।"}, {"question": "KCC पर ब्याज दर कितनी होती है?", "answer": "सामान्य दर 7% बताई जाती है और समय पर चुकाने पर छूट से प्रभावी दर 4% तक बैठ सकती है। अपनी असली दर और शर्तें bank से पुष्टि करें।"}, {"question": "किस्त loan में जमा करना सही है या खर्च में?", "answer": "अगर घर का ज़रूरी खर्च रुका न हो, तो किस्त loan में जमा करने से ब्याज बचता है और loan समय पर बंद होने में मदद मिलती है। फैसला अपनी नकदी स्थिति देखकर लें।"}, {"question": "25वीं किस्त कब आएगी?", "answer": "तारीख अभी घोषित नहीं हुई है। किस्त की स्थिति आधिकारिक PM-KISAN पोर्टल पर जांचें।"}], "relatedCalculators": ["kisan-credit-card-interest-subvention-calculator", "loan-calculator", "pm-kisan-25vi-kist-amount-calculator"], "methodology": "ब्याज बचत = जमा रकम × ब्याज% × महीने पहले ÷ 1200। उदाहरण दरें 7% और प्रभावी 4% हैं, असली बचत bank की गणना विधि से तय होगी।", "primaryKeyword": "pm kisan kist se kcc byaaj bachat", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "gold-loan-byaaj-vs-wapas-kharidna-calculator", "name": "Gold Loan Byaaj vs Wapas Kharidna Calculator", "seoTitle": "Gold Loan Byaaj Sasta Ya Sona Bechkar Wapas Kharidna? | MoneyCal", "hinglishTitle": "Gold loan का ब्याज सस्ता या सोना बेचकर वापस खरीदना?", "description": "सोना बेचकर बाद में वही सोना वापस खरीदने का कुल नुकसान और gold loan के ब्याज की तुलना करके सही रास्ता चुनें।", "keywords": ["gold loan interest vs sell rebuy", "sona bechkar wapas kharidna loss", "girvi byaaj hisaab", "gold round trip loss"], "category": "Loan Calculators", "introduction": "पैसे की ज़रूरत में सोना बेचना आसान लगता है, लेकिन असली नुकसान तब दिखता है जब वही सोना बाद में वापस खरीदना पड़ता है। बेचते समय कटौती होती है और वापस खरीदते समय मेकिंग चार्ज और GST फिर से लगता है — यानी एक ही सोने पर दो बार खर्च। इसकी तुलना gold loan के ब्याज से करके ही फैसला लेना चाहिए। 1 जनवरी 2027 को IBJA के शाम के भाव के अनुसार 22 कैरेट सोना ₹1,13,438 प्रति 10 ग्राम था। 2 जनवरी शनिवार होने से नया भाव नहीं आया। मान लीजिए आपके पास 20 ग्राम का गहना है, जिसकी धातु कीमत करीब ₹2,26,876 बनती है। अगर आप बेचते हैं और 2 प्रतिशत कटौती होती है, जो सिर्फ assumption है, तो हाथ में करीब ₹2,22,338 आएंगे। बाद में वही 20 ग्राम वापस खरीदने पर 12 प्रतिशत मेकिंग (assumption) और 3 प्रतिशत GST के साथ करीब ₹2,61,724 लगेंगे। यानी बेचकर वापस खरीदने का कुल नुकसान करीब ₹39,386 हुआ। दूसरी तरफ gold loan में कीमत का 75 प्रतिशत, यानी करीब ₹1,70,157 मिल सकते हैं, यह प्रतिशत भी assumption है और संस्था तय करती है। 12 प्रतिशत सालाना ब्याज (assumption) पर 6 महीने का ब्याज करीब ₹10,209 होगा — बेचकर वापस खरीदने के नुकसान से काफी कम, और सोना भी घर में बचा रहेगा। हां, loan में पैसा कम मिलता है और चुकाने की पक्की योजना ज़रूरी है, वरना ब्याज बढ़ता जाएगा और सोना नीलामी के खतरे में पड़ सकता है। यह कैलकुलेटर वजन, भाव, कटौती, मेकिंग, loan प्रतिशत, ब्याज और समय डालकर दोनों रास्तों का नुकसान आमने-सामने रखता है।", "howToSteps": [{"step": "वजन और भाव डालें", "description": "गहने का वजन और 22K भाव प्रति 10 ग्राम भरें, डिफॉल्ट IBJA 1 जनवरी 2027 शाम का भाव है।"}, {"step": "बेचने की कटौती भरें", "description": "दुकान वाला कितनी कटौती करेगा वह डालें, डिफॉल्ट 2% सिर्फ assumption है।"}, {"step": "Loan शर्तें डालें", "description": "Loan प्रतिशत, ब्याज दर और महीने भरें, डिफॉल्ट सिर्फ assumption हैं।"}, {"step": "दोनों नुकसान compare करें", "description": "बेचकर वापस खरीदने का नुकसान और loan का ब्याज एक साथ देखें।"}], "faqs": [{"question": "सोना बेचकर वापस खरीदने में कितना नुकसान होता है?", "answer": "उदाहरण में 20 ग्राम सोने पर बेचने की कटौती, फिर मेकिंग और GST मिलाकर कुल नुकसान करीब ₹39,386 बनता है। कटौती और मेकिंग assumption हैं, असल अंक दुकान से बदलेंगे।"}, {"question": "Gold loan का ब्याज इससे सस्ता पड़ता है क्या?", "answer": "उदाहरण में 6 महीने का ब्याज करीब ₹10,209 है, जो बेचकर वापस खरीदने के नुकसान से कम है और सोना भी बचा रहता है। लेकिन loan में रकम कम मिलती है।"}, {"question": "Loan न चुका पाए तो क्या होगा?", "answer": "समय पर न चुकाने पर संस्था नियमों के तहत सोना नीलाम कर सकती है। चुकाने की पक्की योजना हो तभी loan लें और शर्तें लिखित में समझें।"}, {"question": "भाव बदल जाए तो हिसाब बदलेगा क्या?", "answer": "हां। वापस खरीदने की कीमत उस समय के भाव पर बनेगी। भाव बढ़ा तो नुकसान और बढ़ेगा, इसलिए खरीद वाले दिन का भाव डालकर हिसाब ताज़ा करें।"}], "relatedCalculators": ["gold-loan-emi-calculator", "gold-loan-vs-bechna-calculator", "loan-calculator"], "methodology": "धातु कीमत = वजन × भाव ÷ 10। बेचने पर प्राप्ति = कीमत × (1 − कटौती%)। वापस खरीद = कीमत × (1 + मेकिंग%) × 1.03 GST। Round-trip नुकसान = वापस खरीद − बेचने पर प्राप्ति। Loan ब्याज = loan रकम × ब्याज% × महीने ÷ 1200।", "primaryKeyword": "gold loan byaaj vs sona bechkar wapas kharidna", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "gold-loan-vs-bechna-calculator", "name": "Gold Loan vs Bechna Calculator", "seoTitle": "Sona Girvi Rakhein Ya Bechein? Gold Loan Vs Bechna Hisaab | MoneyCal", "hinglishTitle": "सोना गिरवी रखें या बेच दें?", "description": "सोने का वजन, भाव, loan प्रतिशत और ब्याज डालकर तुलना करें कि सोना गिरवी रखना सस्ता पड़ेगा या बेचना।", "keywords": ["gold loan vs sell", "sona girvi ya bechna", "gold loan calculator hindi", "sona bechne me katauti"], "category": "Loan Calculators", "introduction": "अचानक पैसे की ज़रूरत पड़े तो घर का सोना सबसे पहले याद आता है, और फिर वही पुराना सवाल खड़ा होता है — सोना गिरवी रखें या बेच दें? दोनों के अपने फायदे और नुकसान हैं, और सही फैसला अंकड़े देखकर ही होता है। 31 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार 22 कैरेट सोना ₹1,12,917 प्रति 10 ग्राम था। मान लीजिए आपके पास 20 ग्राम का 22 कैरेट गहना है, जिसकी धातु कीमत करीब ₹2,25,834 बनती है। अगर आप बेचते हैं और दुकान वाला 2 प्रतिशत कटौती करता है, जो यहां सिर्फ assumption है, तो हाथ में करीब ₹2,21,317 आएंगे — लेकिन सोना हमेशा के लिए गया। कल को वही सोना वापस खरीदना पड़े तो मेकिंग और GST के साथ करीब ₹2,60,522 लग सकते हैं, यानी बेचना और वापस खरीदना दोनों तरफ से महंगा पड़ता है। दूसरी तरफ गिरवी रखने पर आमतौर पर कीमत का एक हिस्सा loan मिलता है। मान लीजिए 75 प्रतिशत loan मिला, जो assumption है और हर संस्था पर अलग होता है, तो करीब ₹1,69,376 मिलेंगे। 12 प्रतिशत सालाना ब्याज (assumption) पर एक साल बाद करीब ₹20,325 ब्याज के साथ कुल करीब ₹1,89,701 चुकाकर सोना वापस मिल जाएगा। यानी गिरवी में पैसा कम मिलता है लेकिन सोना बचा रहता है, बेचने में पैसा ज़्यादा मिलता है लेकिन सोना जाता है। यह कैलकुलेटर आपको वजन, भाव, loan प्रतिशत, ब्याज दर और समय डालकर दोनों रास्तों के अंकड़े सामने रखता है। फैसला इस पर करें कि ज़रूरत कितने समय की है और चुकाने की पक्की योजना है या नहीं — बिना योजना के गिरवी रखा सोना ब्याज में डूब सकता है।", "howToSteps": [{"step": "सोने का वजन और भाव डालें", "description": "गहने का वजन ग्राम में और 22K भाव प्रति 10 ग्राम भरें, डिफॉल्ट IBJA 31 दिसंबर 2026 बंद भाव है।"}, {"step": "Loan प्रतिशत भरें", "description": "कीमत का कितना प्रतिशत loan मिलेगा, डिफॉल्ट 75% सिर्फ assumption है।"}, {"step": "ब्याज और समय चुनें", "description": "सालाना ब्याज दर और कितने महीने के लिए loan चाहिए, यह डालें।"}, {"step": "दोनों रास्ते compare करें", "description": "बेचने पर हाथ में कितना, गिरवी पर कितना मिलेगा और कुल चुकाना कितना पड़ेगा, यह देखें।"}], "faqs": [{"question": "सोना गिरवी रखना बेहतर है या बेचना?", "answer": "अगर ज़रूरत कुछ समय की है और चुकाने की योजना पक्की है तो गिरवी बेहतर है क्योंकि सोना बचा रहता है। लंबी ज़रूरत और चुकाने की उम्मीद न हो तो बेचना ब्याज से बचाता है।"}, {"question": "20 ग्राम सोने पर कितना loan मिलेगा?", "answer": "31 दिसंबर 2026 के भाव पर 20 ग्राम 22K की कीमत करीब ₹2,25,834 है। 75% loan (assumption) पर करीब ₹1,69,376 मिल सकते हैं, असल प्रतिशत संस्था तय करती है।"}, {"question": "बेचने पर कितनी कटौती होती है?", "answer": "हर दुकान पर अलग होती है। इस उदाहरण में 2% कटौती (assumption) पर करीब ₹2,21,317 हाथ आएंगे। दो-तीन जगह भाव पूछना ज़रूरी है।"}, {"question": "Loan न चुकाया तो क्या होगा?", "answer": "समय पर न चुकाने पर संस्था नियमों के तहत सोना नीलाम कर सकती है। Loan लेने से पहले शर्तें, ब्याज और समय-सीमा लिखित में समझें।"}, {"question": "ब्याज दर कितनी होती है?", "answer": "हर bank और NBFC की दर अलग होती है। कैलकुलेटर में 12% सिर्फ assumption है, असली दर वही डालें जो आपको दी जा रही है।"}], "relatedCalculators": ["gold-loan-emi-calculator", "loan-calculator", "gold-investment-calculator"], "methodology": "कीमत = वजन × भाव ÷ 10। बेचने पर प्राप्ति = कीमत × (1 − कटौती%)। Loan = कीमत × loan%। ब्याज = loan × ब्याज% × महीने ÷ 1200 (सरल ब्याज अनुमान)। कुल चुकाना = loan + ब्याज।", "primaryKeyword": "sona girvi rakhein ya bechein", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "gold-loan-per-gram-value-calculator", "name": "Gold Loan Per Gram Value Calculator", "seoTitle": "Gold Loan Per Gram Calculator 2026 - 1 Gram Sone Par Kitna Loan | MoneyCal", "hinglishTitle": "1 ग्राम सोने पर कितना गोल्ड लोन मिलेगा?", "description": "सोने का वजन, कैरेट और आज का भाव डालकर जानें कि RBI के 75% LTV नियम से प्रति ग्राम और कुल कितना गोल्ड लोन मिल सकता है।", "keywords": ["gold loan per gram", "1 gram sone par kitna loan", "gold loan ltv 75 percent", "gold loan calculator hindi", "per gram gold loan value"], "category": "Loan Calculators", "introduction": "गोल्ड लोन की रकम दो चीजों से तय होती है — आपके सोने का शुद्ध वजन और बैंक या NBFC जिस भाव पर उसे आंकता है। RBI के नियम के अनुसार गोल्ड लोन सोने के मूल्य के 75% (LTV) से ज्यादा नहीं हो सकता, और यह सीमा 29 दिसंबर 2026 की स्थिति में भी लागू है। 28 दिसंबर 2026 के IBJA बंद भाव के हिसाब से 24 कैरेट सोना ₹1,24,745 प्रति 10 ग्राम यानी ₹12,475 प्रति ग्राम था, और GST समेत खुदरा बोर्ड भाव दिल्ली में करीब ₹12,610 प्रति ग्राम रहा। बैंक आमतौर पर 22 कैरेट के भाव को आधार बनाते हैं, इसलिए प्रति ग्राम लोन 24 कैरेट की तुलना में कम बैठता है।\n\nउदाहरण से समझिए। आपके पास 22 कैरेट के 20 ग्राम गहने हैं। शुद्धता अनुपात 22/24 होने से शुद्ध सोना 18.33 ग्राम बनता है। ₹12,610 प्रति ग्राम के बोर्ड भाव पर मूल्य करीब ₹2,31,183 होगा और 75% LTV पर अधिकतम लोन करीब ₹1,73,387 मिलेगा, यानी प्रति ग्राम गहने पर करीब ₹8,669। यही हिसाब यह कैलकुलेटर आपके वजन, कैरेट और भाव के हिसाब से निकालता है।\n\nतीन बातें ध्यान रखें। पहला, बैंक गहनों के पत्थर और मीनाकारी का वजन घटाकर ही सोना गिनते हैं। दूसरा, कुछ बैंक LTV 75% से कम, जैसे 65-70%, रखते हैं ताकि भाव गिरने पर सुरक्षा रहे। तीसरा, लोन की असली लागत ब्याज दर, प्रोसेसिंग फीस और नीलामी शर्तों से तय होती है — प्रति ग्राम ज्यादा लोन हमेशा बेहतर नहीं होता। भाव रोज बदलता है, इसलिए आवेदन वाले दिन का बोर्ड भाव ही अंतिम होगा।", "howToSteps": [{"step": "वजन डालें", "description": "गहनों का कुल वजन ग्राम में भरें; पत्थर का वजन अलग हो तो घटा लें।"}, {"step": "कैरेट चुनें", "description": "गहनों की शुद्धता 24, 22 या 18 कैरेट के हिसाब से डालें।"}, {"step": "आज का भाव भरें", "description": "प्रति ग्राम 24 कैरेट का बोर्ड भाव डालें, डिफॉल्ट ₹12,610 रखा है।"}, {"step": "LTV जांचें", "description": "बैंक जितना LTV दे रहा है वह प्रतिशत डालकर अधिकतम लोन देखें।"}], "faqs": [{"question": "गोल्ड लोन में LTV 75% से ज्यादा क्यों नहीं मिलता?", "answer": "RBI ने गोल्ड लोन पर LTV की अधिकतम सीमा 75% तय की है, ताकि सोने का भाव गिरने पर भी बैंक का लोन सुरक्षित रहे। यह सीमा बैंकों और NBFC दोनों पर लागू है।"}, {"question": "बैंक 22 कैरेट पर ही लोन क्यों गिनते हैं?", "answer": "अधिकतर गहने 22 कैरेट के होते हैं और बैंक मूल्यांकन में शुद्धता के हिसाब से भाव घटाते हैं। 24 कैरेट सिक्के या बिस्कुट पर भाव अलग बैठ सकता है, बैंक की नीति देखें।"}, {"question": "प्रति ग्राम लोन हर बैंक में अलग क्यों होता है?", "answer": "भाव का स्रोत, LTV प्रतिशत और मूल्यांकन शुल्क हर बैंक में अलग होता है, इसलिए एक ही गहने पर प्रति ग्राम रकम बदल सकती है।"}, {"question": "क्या सिक्कों पर भी गोल्ड लोन मिलता है?", "answer": "बैंक आमतौर पर प्रति उधारकर्ता 50 ग्राम तक के सोने के सिक्के स्वीकार करते हैं, लेकिन गहनों की तुलना में शर्तें अलग हो सकती हैं।"}], "relatedCalculators": ["gold-loan-ltv-2026-calculator", "gold-investment-calculator", "gold-making-charges-calculator"], "methodology": "शुद्ध सोना (ग्राम) = वजन × कैरेट/24। मूल्य = शुद्ध सोना × प्रति ग्राम 24K भाव। अधिकतम लोन = मूल्य × LTV% (अधिकतम 75)। प्रति ग्राम लोन = अधिकतम लोन ÷ कुल वजन।", "primaryKeyword": "gold loan per gram", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "home-loan-rate-reset-emi-calculator", "name": "Home Loan Rate Reset EMI Calculator", "seoTitle": "Home Loan EMI Reset Calculator 2026 - EMI Badhayein Ya Tenure | MoneyCal", "hinglishTitle": "रेपो दर बढ़ी तो EMI बढ़ाएं या tenure? होम लोन reset पर सही चुनाव का हिसाब", "description": "रेपो दर 6.00% होने के बाद होम लोन दर बढ़ने पर EMI बढ़ाने, tenure लंबा करने या prepay करने में कौन सस्ता पड़ेगा, हिसाब लगाएं।", "keywords": ["home loan rate reset", "emi increase vs tenure extension", "repo rate 6 percent emi", "floating rate reset rbi", "home loan emi calculator hindi"], "category": "Loan Calculators", "introduction": "दिसंबर 2026 में RBI ने रेपो दर 50 बेसिस पॉइंट बढ़ाकर 6.00% कर दी, और अक्टूबर की बढ़ोतरी मिलाकर दो महीनों में कुल 75 बेसिस पॉइंट की वृद्धि हो चुकी है। अक्टूबर 2019 के बाद लिए गए ज्यादातर फ्लोटिंग होम लोन बाहरी बेंचमार्क — आमतौर पर रेपो दर — से जुड़े हैं और उनकी दर कम से कम हर तीन महीने में reset होती है। यानी आपकी EMI या tenure अगले reset पर बदल सकती है, भले ही बैंक ने अभी सूचना न भेजी हो। RBI के नियमों के तहत बैंक को दर बढ़ने की सूचना तुरंत देनी होती है और आपको चुनाव देना होता है: EMI बढ़ाएं, tenure लंबा करें, या दोनों का मेल चुनें। साथ ही आप कभी भी आंशिक या पूरा prepayment कर सकते हैं, और व्यक्तियों के गैर-व्यावसायिक फ्लोटिंग लोन पर prepayment पेनल्टी नहीं लगती।\n\nज्यादातर बैंक चुपचाप tenure बढ़ा देते हैं क्योंकि EMI वही रहती है और ग्राहक को झटका नहीं लगता। लेकिन गणित उल्टा है: tenure बढ़ाने से ब्याज लंबे समय तक लगता है और कुल लागत EMI बढ़ाने के मुकाबले कई गुना ज्यादा हो जाती है। उदाहरण लें — ₹32 लाख बकाया, 14 साल बचे, दर 8% से बढ़कर 8.75% हुई। Tenure वही रखने पर EMI ₹31,722 से बढ़कर ₹33,100 होगी, यानी महीने के ₹1,378 अतिरिक्त। EMI वही रखी तो लोन लगभग 15 महीने और चलेगा और EMI बढ़ाने वाले विकल्प के मुकाबले करीब ₹2.47 लाख अतिरिक्त ब्याज देना पड़ेगा। तीसरा रास्ता है एकमुश्त लगभग ₹1,33,206 prepay करना, जिससे EMI और समाप्ति तिथि दोनों पहले जैसी रह जाएंगी।\n\nकौन-सा विकल्प चुनें, यह आपकी नकदी स्थिति पर निर्भर करता है। मासिक बजट में जगह हो तो EMI बढ़ाना सबसे सस्ता पड़ता है। हाथ में एकमुश्त रकम हो और आपातकालीन फंड सुरक्षित हो तो prepayment ब्याज की सबसे तेज बचत देता है, क्योंकि घटा हुआ मूलधन आगे के हर महीने का ब्याज कम करता है। Tenure बढ़ाना तभी सोचें जब EMI बढ़ाना सच में संभव न हो, और यह भी जांच लें कि नई समाप्ति तिथि आपकी सेवानिवृत्ति के बाद तो नहीं जा रही। ध्यान रखें, tenure इतना नहीं बढ़ सकता कि EMI मासिक ब्याज से भी कम हो जाए — ऋणात्मक परिशोधन (negative amortisation) पर रोक है।\n\nयह कैलकुलेटर बकाया राशि, पुरानी और नई दर और बचे हुए महीने डालकर तीनों विकल्पों की लागत साथ-साथ दिखाता है: नई EMI, tenure बढ़ने के महीने, अतिरिक्त ब्याज और EMI-tenure दोनों स्थिर रखने के लिए जरूरी prepayment। बैंक का तिमाही स्टेटमेंट देखकर अपना बकाया और बची EMI की संख्या जरूर मिलान कर लें, और चुनाव बैंक को लिखित में — ऐप या पंजीकृत ईमेल से — भेजकर पुष्टि ले लें।", "howToSteps": [{"step": "बकाया राशि डालें", "description": "ताजा लोन स्टेटमेंट से बकाया मूलधन भरें।"}, {"step": "पुरानी और नई दर भरें", "description": "Reset से पहले और बाद की वार्षिक ब्याज दर डालें।"}, {"step": "बचे हुए महीने बताएं", "description": "मूल योजना के अनुसार बची EMI की संख्या डालें।"}, {"step": "तीनों विकल्प तुलना करें", "description": "नई EMI, बढ़ा tenure और prepayment रकम देखकर बैंक को चुनाव लिखित में भेजें।"}], "faqs": [{"question": "दर बढ़ने पर बैंक EMI क्यों नहीं बढ़ाता?", "answer": "कई बैंक डिफॉल्ट रूप से tenure बढ़ा देते हैं ताकि EMI न बदले। RBI नियमों के तहत चुनाव आपका है — बैंक को EMI बढ़ाने, tenure बढ़ाने या दोनों का विकल्प देना और सूचना तुरंत भेजनी होती है।"}, {"question": "EMI बढ़ाना और tenure बढ़ाना, सस्ता कौन है?", "answer": "EMI बढ़ाना लगभग हमेशा सस्ता है। Tenure बढ़ने से ब्याज ज्यादा महीनों तक लगता है; उदाहरण में 15 महीने extra tenure की लागत EMI बढ़ाने से करीब ₹2.47 लाख ज्यादा आई।"}, {"question": "Prepayment पर पेनल्टी लगेगी क्या?", "answer": "व्यक्तियों के गैर-व्यावसायिक फ्लोटिंग दर लोन पर prepayment पेनल्टी नहीं लगती। फिर भी अपने लोन समझौते की शर्तें एक बार जांच लें।"}, {"question": "मेरी दर कब reset होगी?", "answer": "बाहरी बेंचमार्क से जुड़े लोन की दर कम से कम हर तीन महीने में reset होती है; सटीक तारीख आपके लोन समझौते में होती है। बैंक का तिमाही स्टेटमेंट दर और बची EMI दिखाता है।"}, {"question": "रेपो दर अभी कितनी है?", "answer": "RBI ने 4 दिसंबर 2026 को रेपो दर 50 बेसिस पॉइंट बढ़ाकर 6.00% कर दी। अक्टूबर समेत दो महीनों में कुल 75 बेसिस पॉइंट की बढ़ोतरी हुई है।"}], "relatedCalculators": ["home-loan-calculator", "emi-calculator", "loan-prepayment-calculator"], "methodology": "EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1), जहां r मासिक दर और n बचे महीने हैं। EMI स्थिर रखने पर नया tenure = −ln(1 − P×r/EMI) ÷ ln(1+r)। अतिरिक्त ब्याज = दोनों विकल्पों के कुल भुगतान का अंतर। EMI और tenure दोनों स्थिर रखने के लिए prepayment = बकाया − पुरानी EMI का नई दर पर वर्तमान मूल्य। दर आगे स्थिर मानी गई है।", "primaryKeyword": "home loan rate reset", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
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
      { id: 'car-loan-calculator', name: 'Car Loan Calculator', seoTitle: 'Car Loan EMI Calculator 2027 — EMI, Down Payment, Kul Byaaj', hinglishTitle: 'Car Loan EMI कितनी होगी? Down Payment के साथ पूरा हिसाब', description: 'Car loan EMI calculator 2027: on-road price, down payment, byaaj dar aur tenure daalkar mahine ki EMI aur kul byaaj turant jaanein. ₹5 lakh–₹20 lakh car loan ka hisaab free, bina login.', keywords: ['car loan emi calculator', 'car loan calculator india', 'car price calculator', 'car emi calculator 2027', 'vehicle loan emi', 'auto loan calculator'], category: 'Loan Calculators', primaryKeyword: 'car loan emi calculator', introduction: 'Car loan EMI calculator se aap on-road price, down payment, byaaj dar aur tenure daalkar mahine ki EMI aur pure loan par kul byaaj turant nikaal sakte hain. Udaharan: ₹10 lakh ki car, ₹2 lakh down payment, ₹8 lakh loan 9% byaaj par 5 saal ke liye — EMI lagbhag ₹16,607 mahina aur kul byaaj lagbhag ₹1.96 lakh. Tenure badhane se EMI ghat ti hai lekin kul byaaj badh jata hai, isliye 3, 5 aur 7 saal teeno ka hisaab compare karke faisla lein. Processing fee aur insurance loan rakam me jodkar EMI nikaalein to asal mahina kharcha saaf dikhega.', howToSteps: [{ step: 'Car ki on-road price daalein', description: 'Ex-showroom ke saath RTO aur insurance jodkar kul keemat bharein.' }, { step: 'Down payment bharein', description: 'Jo rakam aap pehle denge, woh ghata kar loan rakam bachegi.' }, { step: 'Byaaj dar aur tenure chunein', description: 'Bank ki dar aur 1–7 saal ki avadhi daalkar EMI dekhein.' }, { step: 'Kul byaaj compare karein', description: 'Alag tenure par EMI aur kul byaaj ki tulna karke chunein.' }], faqs: [{ question: '₹10 lakh car loan ki EMI kitni hogi?', answer: '9% byaaj par 5 saal ke liye ₹10 lakh loan ki EMI lagbhag ₹20,758 mahina hogi aur kul byaaj lagbhag ₹2.45 lakh. Dar aur tenure badalne se EMI badal jayegi — calculator me apne number daalkar dekhein.' }, { question: 'Car loan me down payment kitna dena chahiye?', answer: 'Aam taur par on-road price ka 10–20% down payment manga jata hai. Zyada down payment matlab kam loan, kam EMI aur kam kul byaaj.' }, { question: 'Car loan tenure 5 saal ya 7 saal, kya behtar hai?', answer: '7 saal me EMI kam hoti hai lekin kul byaaj zyada lagta hai. Budget allow kare to chhota tenure sasta padta hai.' }], relatedCalculators: ['emi-calculator', 'loan-comparison-calculator', 'credit-card-emi-calculator', 'bike-loan-calculator'] },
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
      { id: 'credit-card-emi-calculator', name: 'Credit Card EMI Calculator', seoTitle: 'Credit Card EMI Calculator 2027 — EMI, Byaaj, GST Hisab', hinglishTitle: 'Credit Card EMI कितनी होगी? ब्याज और GST समेत पूरा हिसाब', description: 'Credit card EMI calculator 2027: kharid rakam, byaaj dar aur tenure (3–24 mahine) daalkar mahine ki EMI, kul byaaj aur GST turant jaanein. No-cost EMI ka asal kharcha bhi check karein — free, bina login.', keywords: ['credit card emi calculator', 'credit card emi calculator india', 'cc emi calculator', 'credit card interest calculator', 'credit card emi conversion calculator', 'no cost emi calculator', 'credit card payment calculator', 'credit card emi calculator 2027'], category: 'Loan Calculators', primaryKeyword: 'credit card emi calculator', introduction: 'Credit card EMI calculator se aap kisi bhi kharid ko EMI me badalne se pehle mahine ki EMI, kul byaaj aur us par lagne wala GST turant nikaal sakte hain. Udaharan: ₹50,000 ki kharid 15% salana byaaj par 12 mahine ki EMI me badlein to EMI lagbhag ₹4,513 mahina hogi aur kul byaaj lagbhag ₹4,155, jis par 18% GST alag se statement me judega. Dhyan dein: no-cost EMI me byaaj aksar discount ghata kar ya keemat me jodkar vasool hota hai, aur processing fee par bhi GST lagta hai — isliye EMI chunne se pehle kul bhugtan (EMI × mahine + fee + GST) hamesha compare karein. EMI chalne tak utni credit limit block rehti hai, aur statement ka total amount due samay par bharna zaroori hai, varna bachi rakam par card ka bhari revolving byaaj lagta hai.', howToSteps: [{ step: 'Kharid rakam daalein', description: 'Jis kharid ko EMI me badalna hai, uski kul rakam bharein.' }, { step: 'Byaaj dar bharein', description: 'Bank dwara di gayi salana EMI dar daalein; no-cost EMI par 0% daalkar fee compare karein.' }, { step: 'Tenure chunein', description: '3, 6, 9, 12 ya 24 mahine — har avadhi par EMI aur kul byaaj dekhein.' }, { step: 'Kul kharcha jaanchein', description: 'EMI × mahine + processing fee + GST jodkar asal kul bhugtan compare karein.' }], faqs: [{ question: 'Credit card EMI calculator kaise use karein?', answer: 'Kharid rakam, bank ki salana byaaj dar aur tenure daalein. Calculator mahine ki EMI, kul byaaj aur kul bhugtan turant dikhayega.' }, { question: '₹50,000 ki credit card EMI kitni hogi?', answer: '15% salana byaaj par 12 mahine me EMI lagbhag ₹4,513 mahina hogi, kul byaaj lagbhag ₹4,155 aur us par 18% GST alag. Dar bank aur offer ke hisaab se badalti hai.' }, { question: 'No-cost EMI sach me free hoti hai kya?', answer: 'Aksar nahi. Byaaj ke barabar discount ghata diya jata hai ya keemat badha di jati hai, aur processing fee par GST bhi lagta hai. Kul bhugtan compare karke hi faisla lein.' }, { question: 'Credit card EMI par GST lagta hai kya?', answer: 'Haan, EMI ke byaaj hisse aur processing fee par 18% GST lagta hai, jo har mahine statement me judta hai.' }, { question: 'Credit card EMI band (foreclose) kar sakte hain kya?', answer: 'Zyadatar bank app ya customer care se EMI foreclose karne dete hain; bachi mool rakam ek saath bill hoti hai aur foreclosure charge par GST lag sakta hai.' }], authorName: 'Harsh Raj', lastUpdated: '2026-12-31', relatedCalculators: ['emi-calculator', 'credit-card-minimum-due-calculator', 'personal-loan-calculator', 'car-loan-calculator'] },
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
      {"id": "gold-sip-target-grams-months-calculator", "name": "Gold SIP Target Grams Months Calculator", "seoTitle": "₹5,000 Mahina Gold SIP Se 10 Gram Kab Hoga? | MoneyCal", "hinglishTitle": "₹5,000 महीना gold SIP से 10 ग्राम सोना कब होगा?", "description": "महीने की रकम, सोने का भाव और target ग्राम डालकर जानें कि हर महीने सोने के लिए बचत करने से target कितने महीनों में पूरा होगा।", "keywords": ["gold sip target grams", "mahina 5000 sona bachat", "10 gram sona kitne mahine", "gold monthly saving hindi"], "category": "Investment Calculators", "introduction": "शादी या किसी बड़े मौके के लिए सोना चाहिए, लेकिन एक साथ बड़ी रकम निकालना मुश्किल है — ऐसे में हर महीने थोड़ा-थोड़ा बचाकर सोने का target पूरा करना समझदारी भरा रास्ता है। सवाल यह है कि महीने की तय रकम से target ग्राम कितने समय में बनेगा। 1 जनवरी 2027 को IBJA के शाम के भाव के अनुसार 22 कैरेट सोना ₹1,13,438 प्रति 10 ग्राम था, यानी एक ग्राम करीब ₹11,344 का। 2 जनवरी शनिवार है, नया भाव नहीं आया। अगर आप हर महीने ₹5,000 सोने के लिए अलग रखते हैं, तो आज के भाव पर महीने में करीब 0.44 ग्राम सोना बनता है। इसी रफ्तार से 10 ग्राम का target करीब 23 महीनों में पूरा होगा, यानी लगभग दो साल। इस दौरान कुल करीब ₹1,15,000 जमा होंगे। ध्यान रहे, यह हिसाब भाव स्थिर मानकर है — असल में भाव हर महीने बदलेगा, भाव बढ़ा तो ग्राम कम बनेंगे और target में समय ज़्यादा लगेगा, भाव घटा तो उल्टा होगा। साथ ही गहना खरीदते समय मेकिंग चार्ज और GST अलग से लगेगा, इसलिए target ग्राम के साथ उस खर्च का बजट भी जोड़कर चलें। यह कैलकुलेटर महीने की रकम, भाव और target ग्राम डालकर महीने में बनने वाले ग्राम, target तक के महीने और कुल जमा रकम दिखाता है। बचत का तरीका जो भी चुनें, शुल्क और शुद्धता की शर्तें पहले समझें और किसी भी योजना में पैसा लगाने से पहले उसकी विश्वसनीयता जांचें। यह कैलकुलेटर सिर्फ बचत की योजना का हिसाब है, निवेश की सलाह नहीं।", "howToSteps": [{"step": "महीने की रकम डालें", "description": "हर महीने सोने के लिए कितना अलग रखेंगे वह भरें, डिफॉल्ट ₹5,000 है।"}, {"step": "भाव भरें", "description": "22K भाव प्रति 10 ग्राम डालें, डिफॉल्ट IBJA 1 जनवरी 2027 शाम का भाव है।"}, {"step": "Target ग्राम चुनें", "description": "कुल कितने ग्राम सोना चाहिए वह डालें, डिफॉल्ट 10 ग्राम है।"}, {"step": "महीने देखें", "description": "Target कितने महीनों में पूरा होगा और कुल कितना जमा होगा, यह देखें।"}], "faqs": [{"question": "₹5,000 महीना बचाने से 10 ग्राम सोना कब होगा?", "answer": "1 जनवरी 2027 के IBJA 22K भाव पर महीने में करीब 0.44 ग्राम बनता है, इसलिए 10 ग्राम का target करीब 23 महीनों में पूरा होगा, भाव स्थिर मानकर।"}, {"question": "भाव बढ़ गया तो क्या होगा?", "answer": "भाव बढ़ने पर उतनी ही रकम में ग्राम कम बनेंगे और target में समय ज़्यादा लगेगा। नया भाव डालकर हिसाब ताज़ा कर लें।"}, {"question": "गहना लेते समय extra खर्च क्या होगा?", "answer": "मेकिंग चार्ज और 3% GST अलग से लगेगा, इसलिए target के साथ उस खर्च का बजट भी रखें।"}, {"question": "क्या यह निवेश की सलाह है?", "answer": "नहीं, यह सिर्फ बचत योजना का हिसाब है। कोई भी योजना चुनने से पहले शुल्क, शुद्धता और विश्वसनीयता जांचें।"}], "relatedCalculators": ["gold-monthly-sip-grams-calculator", "gold-investment-calculator", "sip-calculator"], "methodology": "महीने के ग्राम = महीने की रकम ÷ (भाव ÷ 10)। Target के महीने = target ग्राम ÷ महीने के ग्राम, ऊपर की ओर पूर्णांक। कुल जमा = महीने की रकम × महीने। भाव स्थिर माना गया है।", "primaryKeyword": "5000 mahina gold sip se 10 gram kab hoga", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "gold-rate-target-drop-calculator", "name": "Gold Rate Target Drop Calculator", "seoTitle": "Sona Kitna Sasta Ho To Kharidein? Target Rate Calculator | MoneyCal", "hinglishTitle": "सोना कितना सस्ता हो तो खरीदें?", "description": "वर्तमान भाव, अपना target भाव और वजन डालकर जानें कि भाव target तक गिरने पर कितनी बचत होगी और गिरावट कितने प्रतिशत चाहिए।", "keywords": ["gold rate target", "sona sasta kab hoga", "gold price drop calculator", "sona kharidne ka sahi bhav"], "category": "Investment Calculators", "introduction": "सोने के भाव आसमान छूने के बाद हर खरीदार के मन में एक ही बात घूमती है — थोड़ा सस्ता हो जाए तो खरीद लें। लेकिन कितना सस्ता? बिना अंकड़े के यह इंतज़ार कभी खत्म नहीं होता, क्योंकि भाव गिरने पर भी मन कहता है और गिरेगा, और बढ़ने पर अफसोस होता है। इसीलिए अपना target भाव पहले से तय करना समझदारी है, और यह कैलकुलेटर उसी target की बचत अंकड़ों में दिखाता है। 31 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार 22 कैरेट सोना ₹1,12,917 प्रति 10 ग्राम और 24 कैरेट सोना ₹1,23,272 प्रति 10 ग्राम था। मान लीजिए आप 20 ग्राम सोना खरीदना चाहते हैं और आपका target भाव ₹1,00,000 प्रति 10 ग्राम है। आज के भाव पर धातु की कीमत करीब ₹2,25,834 बनती है, जबकि target भाव पर वही सोना करीब ₹2,00,000 का पड़ेगा — यानी करीब ₹25,834 की बचत। इसके लिए भाव को करीब 11.44 प्रतिशत गिरना होगा। अब यह अंक आपको फैसला लेने में मदद करता है: क्या इतनी गिरावट का इंतज़ार करना ठीक है, या ज़रूरत नज़दीक है तो थोड़ा-थोड़ा करके खरीदना बेहतर है? ध्यान रहे, भाव कब गिरेगा या बढ़ेगा, यह कोई पक्के तौर पर नहीं बता सकता — यह कैलकुलेटर सिर्फ बचत का हिसाब देता है, भविष्यवाणी नहीं करता। मेकिंग चार्ज और GST दोनों स्थितियों में अलग से लगेगा, इसलिए यहां सिर्फ धातु की कीमत की तुलना की गई है। अपना target तय करके भाव पर नज़र रखें, और target आते ही बिना लालच के खरीद का फैसला लें, यही अनुशासन सोने की खरीद में सबसे काम आता है।", "howToSteps": [{"step": "वर्तमान भाव डालें", "description": "22K का प्रति 10 ग्राम भाव भरें, डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का बंद भाव है।"}, {"step": "Target भाव चुनें", "description": "जिस भाव पर खरीदना चाहते हैं वह डालें, डिफॉल्ट ₹1,00,000 है।"}, {"step": "वजन भरें", "description": "कितने ग्राम सोना खरीदना है, वह डालें।"}, {"step": "बचत देखें", "description": "Target पर कितनी बचत होगी और भाव कितने प्रतिशत गिरना चाहिए, यह दिखेगा।"}], "faqs": [{"question": "सोना कितना सस्ता होने पर खरीदना चाहिए?", "answer": "यह आपके बजट और ज़रूरत पर निर्भर है। अपना target भाव तय करके इस कैलकुलेटर से बचत देखें, फिर फैसला लें। भाव की भविष्यवाणी कोई पक्की नहीं कर सकता।"}, {"question": "₹1,00,000 target पर 20 ग्राम में कितनी बचत होगी?", "answer": "31 दिसंबर 2026 के भाव ₹1,12,917/10 ग्राम पर 20 ग्राम करीब ₹2,25,834 का है। Target ₹1,00,000 पर करीब ₹2,00,000 पड़ेगा, यानी करीब ₹25,834 बचत, जिसके लिए करीब 11.44% गिरावट चाहिए।"}, {"question": "क्या इसमें मेकिंग और GST शामिल है?", "answer": "नहीं, यहां सिर्फ धातु की कीमत की तुलना है। मेकिंग और GST खरीद के समय अलग से लगेगा, दोनों स्थितियों में।"}, {"question": "भाव बढ़ता ही गया तो क्या करें?", "answer": "ज़रूरत नज़दीक हो तो एक साथ खरीदने के बजाय थोड़ा-थोड़ा करके खरीदना जोखिम कम करता है। Target के पीछे ज़रूरत को न टालें।"}], "relatedCalculators": ["gold-investment-calculator", "gold-etf-vs-physical-calculator", "budget-calculator"], "methodology": "आज की कीमत = वजन × वर्तमान भाव ÷ 10। Target कीमत = वजन × target भाव ÷ 10। बचत = अंतर। ज़रूरी गिरावट% = (वर्तमान − target) ÷ वर्तमान × 100।", "primaryKeyword": "sona kitna sasta hoga target rate", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "silver-coin-100-gram-premium-calculator", "name": "Silver Coin 100 Gram Premium Calculator", "seoTitle": "100 Gram Chandi Ka Sikka Kitne Ka Padega? Premium Calculator | MoneyCal", "hinglishTitle": "100 ग्राम चांदी का सिक्का कितने का पड़ेगा?", "description": "100 ग्राम चांदी के सिक्के पर प्रीमियम और GST मिलाकर असली कीमत, और भाव कितना बढ़ने पर पैसा वापस होगा, यह जानें।", "keywords": ["silver coin 100 gram price", "chandi sikka premium", "silver coin calculator", "100g silver coin rate hindi"], "category": "Investment Calculators", "introduction": "त्योहार पर चांदी का सिक्का खरीदना शुभ भी माना जाता है और निवेश भी, लेकिन सिक्के की कीमत सिर्फ चांदी के भाव से नहीं बनती। दुकान वाला भाव के ऊपर प्रीमियम जोड़ता है — सिक्का बनाने, पैकिंग और अपने मुनाफे के नाम पर — और फिर GST भी लगता है। इसी लिए 100 ग्राम का सिक्का अक्सर भाव से काफी महंगा पड़ता है, और यह बात बेचते समय समझ आती है जब कीमत सिर्फ धातु के वजन पर मिलती है। 31 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार चांदी ₹1,46,462 प्रति किलो थी, यानी 100 ग्राम चांदी की धातु कीमत करीब ₹14,646 बनती है। अब मान लीजिए दुकान वाला 8 प्रतिशत प्रीमियम लेता है, जो यहां सिर्फ एक assumption है क्योंकि हर दुकान और हर ब्रांड पर प्रीमियम अलग होता है। तब कीमत करीब ₹15,818 होगी और 3 प्रतिशत GST जोड़ने पर बिल करीब ₹16,292 का बनेगा। यानी भाव के ऊपर करीब ₹1,646 extra दिए गए। इसका मतलब है कि सिर्फ पैसा बराबर करने के लिए भी चांदी के भाव को करीब 11.24 प्रतिशत बढ़ना होगा, तब जाकर बेचने पर उतना मिलेगा जितना दिया था — और बेचने पर कटौती हो तो और ज़्यादा। यह कैलकुलेटर आपको सिक्के का वजन, भाव और प्रीमियम डालकर यही तीन बातें साफ दिखाता है: कुल बिल कितना, भाव से ऊपर कितना extra, और breakeven के लिए भाव कितना बढ़ना चाहिए। सिक्का खरीदते समय शुद्धता (999 या 925) और वापस खरीदने की शर्त बिल पर लिखवाना सबसे ज़रूरी काम है। अगर मकसद सिर्फ निवेश है, तो प्रीमियम वाले सिक्के और बिना प्रीमियम वाले विकल्प की तुलना करके ही पैसा लगाएं, क्योंकि प्रीमियम ही आपके मुनाफे को सबसे पहले खाता है।", "howToSteps": [{"step": "सिक्के का वजन डालें", "description": "ग्राम में वजन भरें, डिफॉल्ट 100 ग्राम है।"}, {"step": "चांदी का भाव भरें", "description": "प्रति किलो भाव डालें, डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का बंद भाव है।"}, {"step": "प्रीमियम प्रतिशत डालें", "description": "दुकान वाला भाव के ऊपर कितना प्रीमियम ले रहा है, डिफॉल्ट 8% सिर्फ assumption है।"}, {"step": "Breakeven देखें", "description": "कुल बिल, extra रकम और भाव कितना बढ़ने पर पैसा बराबर होगा, यह देखें।"}], "faqs": [{"question": "100 ग्राम चांदी का सिक्का कितने का पड़ेगा?", "answer": "31 दिसंबर 2026 के IBJA भाव ₹1,46,462/किलो पर धातु कीमत करीब ₹14,646 है। 8% प्रीमियम (assumption) और 3% GST के साथ बिल करीब ₹16,292 बनेगा।"}, {"question": "प्रीमियम क्या होता है?", "answer": "भाव के ऊपर दुकान वाला जो extra लेता है, वही प्रीमियम है। यह हर दुकान पर अलग होता है, इसलिए दो-तीन जगह पूछना फायदेमंद है।"}, {"question": "सिक्का बेचने पर प्रीमियम वापस मिलता है?", "answer": "नहीं। बेचने पर कीमत आमतौर पर धातु के वजन और उस दिन के भाव पर बनती है, प्रीमियम और GST वापस नहीं मिलता।"}, {"question": "999 और 925 शुद्धता में क्या अंतर है?", "answer": "999 का मतलब लगभग शुद्ध चांदी, 925 में 92.5% चांदी होती है। सिक्के पर शुद्धता और बिल पर वापस खरीद की शर्त ज़रूर लिखवाएं।"}, {"question": "Breakeven का मतलब क्या है?", "answer": "भाव कितने प्रतिशत बढ़ने पर बेचने से उतना ही पैसा मिलेगा जितना खरीद में दिया था। इस उदाहरण में करीब 11.24% बढ़ोतरी चाहिए।"}], "relatedCalculators": ["gold-etf-vs-physical-calculator", "gold-investment-calculator", "gst-calculator"], "methodology": "धातु कीमत = वजन × प्रति किलो भाव ÷ 1000। कुल बिल = धातु × (1 + प्रीमियम%/100) × 1.03 GST। Breakeven बढ़ोतरी = (कुल बिल ÷ धातु कीमत − 1) × 100।", "primaryKeyword": "100 gram chandi ka sikka price", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "silver-bar-breakeven-rise-calculator", "name": "Silver Bar Breakeven Rise Calculator", "seoTitle": "Silver Bar Breakeven Calculator 2026 - Silver Bar Par Munafa Kab Shuru Hoga | MoneyCal", "hinglishTitle": "Silver bar पर मुनाफा कब शुरू होगा?", "description": "बार का प्रीमियम, GST और बायबैक कटौती डालकर जानें कि भाव कितने प्रतिशत बढ़ने पर मुनाफा शुरू होगा।", "keywords": ["silver bar breakeven", "silver investment breakeven", "chandi bar premium gst", "silver bar profit calculator", "silver buyback loss"], "category": "Investment Calculators", "introduction": "चांदी का बार खरीदने वाले अक्सर यह सोचकर चलते हैं कि भाव बढ़ते ही मुनाफा शुरू हो जाएगा, लेकिन असली हिसाब इससे थोड़ा आगे का है। खरीदते समय बार पर प्रीमियम और 3 प्रतिशत GST लगता है, और बेचते समय बायबैक आमतौर पर धातु मूल्य पर होता है, इसलिए भाव को पहले यह शुरुआती लागत पार करनी पड़ती है, तभी मुनाफा शुरू होता है। 30 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार चांदी ₹1,44,230 प्रति किलो थी, जबकि 31 दिसंबर की सुबह का भाव इस हिसाब के समय तक नहीं आया था। उदाहरण के लिए एक किलो का बार लें, प्रीमियम 2 प्रतिशत assumption हो और GST 3 प्रतिशत लगे, तो कुल खरीद कीमत करीब ₹1,51,528 बनेगी, यानी भाव से करीब 5.06 प्रतिशत ऊपर। इसका मतलब है कि चांदी का भाव कम से कम 5.06 प्रतिशत बढ़कर करीब ₹1,51,528 प्रति किलो पहुंचे, तभी आप बराबरी पर आएंगे। यदि बेचते समय बायबैक में 1 प्रतिशत कटौती का assumption भी हो, तो जरूरी बढ़ोतरी करीब 6.12 प्रतिशत हो जाएगी और भाव करीब ₹1,53,059 प्रति किलो चाहिए होगा। यह कैलकुलेटर आपके वजन, प्रीमियम और बायबैक कटौती के साथ यही breakeven स्तर बता देता है। ध्यान रखें कि प्रीमियम ब्रांड, वजन और दुकान के हिसाब से बदलता है, इसलिए खरीद से पहले प्रीमियम प्रतिशत लिखित में पूछें। छोटा बार लेने पर प्रति ग्राम प्रीमियम आमतौर पर ज्यादा पड़ता है, इसलिए वजन चुनते समय भी यह हिसाब काम आता है। भाव की बढ़ोतरी की कोई गारंटी नहीं होती, इसलिए breakeven स्तर जानकर ही निवेश का समय और रकम तय करें।", "howToSteps": [{"step": "बार का वजन डालें", "description": "वजन ग्राम में भरें, डिफॉल्ट 1000 ग्राम है।"}, {"step": "आज का भाव भरें", "description": "प्रति किलो भाव डालें, डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का ₹1,44,230 है।"}, {"step": "प्रीमियम डालें", "description": "बार का प्रीमियम प्रतिशत भरें, डिफॉल्ट 2% सिर्फ assumption है।"}, {"step": "Breakeven स्तर देखें", "description": "मुनाफे के लिए जरूरी बढ़ोतरी प्रतिशत और भाव देखें।"}], "faqs": [{"question": "भाव बढ़ने पर भी मुनाफा क्यों नहीं होता?", "answer": "खरीद पर प्रीमियम और 3% GST लगता है जो बायबैक में वापस नहीं मिलता, इसलिए भाव को पहले यह लागत पार करनी पड़ती है।"}, {"question": "प्रीमियम कितना होता है?", "answer": "यह ब्रांड, वजन और दुकान पर निर्भर करता है। कैलकुलेटर में 2% सिर्फ assumption है, असली प्रीमियम पूछकर डालें।"}, {"question": "बायबैक कटौती क्या है?", "answer": "कुछ खरीदार धातु मूल्य से कुछ प्रतिशत काटकर भुगतान करते हैं। यह assumption है, बेचने से पहले शर्त पूछ लें।"}, {"question": "आज चांदी का भाव क्या है?", "answer": "30 दिसंबर 2026 शाम को IBJA भाव ₹1,44,230 प्रति किलो था।"}], "relatedCalculators": ["silver-etf-vs-coin-cost-calculator", "silver-payal-price-calculator", "gold-investment-calculator"], "methodology": "खरीद कीमत = धातु मूल्य × (1+प्रीमियम%) × 1.03 GST। Breakeven बढ़ोतरी = (1+प्रीमियम%)×1.03/(1−बायबैक कटौती%) − 1।", "primaryKeyword": "silver bar par munafa kab shuru hoga", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "gold-purity-weight-converter-calculator", "name": "Gold Purity Weight Converter Calculator", "seoTitle": "Gold Purity Converter 2026 - 22K Sona Matlab Kitna Shudh 24K Sona | MoneyCal", "hinglishTitle": "22K सोना मतलब कितना शुद्ध 24K सोना?", "description": "22K या 18K गहने का वजन डालकर जानें कि उसमें शुद्ध 24K सोना कितने ग्राम है और उसका मूल्य कितना बनता है।", "keywords": ["22k to 24k gold converter", "gold purity converter", "916 gold pure grams", "shudh sona kitna gram", "22 carat gold purity"], "category": "Investment Calculators", "introduction": "गहना खरीदते या बेचते समय सबसे जरूरी समझ यही है कि 22 कैरेट गहने का पूरा वजन शुद्ध सोना नहीं होता, उसमें मजबूती के लिए अन्य धातु मिली होती है। 22 कैरेट यानी 916 हॉलमार्क का मतलब है 91.6 प्रतिशत शुद्ध सोना, और 18 कैरेट यानी 750 का मतलब 75 प्रतिशत शुद्ध सोना। इसलिए मूल्य हमेशा शुद्ध ग्राम पर बनता है, कुल वजन पर नहीं। 30 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार 24 कैरेट सोना ₹1,22,846 प्रति 10 ग्राम, 22 कैरेट ₹1,12,527 और 18 कैरेट ₹92,135 प्रति 10 ग्राम था, जबकि 31 दिसंबर की सुबह का भाव इस हिसाब के समय तक नहीं आया था। उदाहरण के लिए 10 ग्राम के 22 कैरेट गहने में शुद्ध सोना 9.16 ग्राम होता है, जिसका मूल्य 24 कैरेट भाव पर करीब ₹1,12,527 बनता है, जो IBJA के 22 कैरेट भाव से मेल खाता है। वहीं 10 ग्राम के 18 कैरेट गहने में शुद्ध सोना सिर्फ 7.5 ग्राम होगा और मूल्य करीब ₹92,135 बनेगा। उल्टा हिसाब भी जरूरी है, यदि आपको 10 ग्राम शुद्ध सोना चाहिए तो 22 कैरेट में करीब 10.92 ग्राम का गहना लेना पड़ेगा। यह कैलकुलेटर वजन और शुद्धता डालकर शुद्ध ग्राम, मूल्य और उल्टा वजन तीनों बता देता है। खरीद पर BIS हॉलमार्क अंक और बिल में दर्ज शुद्धता जरूर मिलाएं, क्योंकि बेचते या exchange करते समय हिसाब इन्हीं शुद्ध ग्रामों पर होगा। मेकिंग चार्ज और GST इस मूल्य के ऊपर अलग से जुड़ते हैं, इसलिए धातु मूल्य और कुल बिल को अलग-अलग समझकर ही सौदा करें।", "howToSteps": [{"step": "गहने का वजन डालें", "description": "कुल वजन ग्राम में भरें, डिफॉल्ट 10 ग्राम है।"}, {"step": "शुद्धता चुनें", "description": "916, 750 या अन्य हॉलमार्क अंक चुनें।"}, {"step": "24K भाव भरें", "description": "प्रति 10 ग्राम भाव डालें, डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का ₹1,22,846 है।"}, {"step": "शुद्ध ग्राम देखें", "description": "शुद्ध सोना, मूल्य और उल्टा वजन देखें।"}], "faqs": [{"question": "916 का मतलब क्या है?", "answer": "916 का मतलब 91.6% शुद्ध सोना है, जिसे 22 कैरेट कहते हैं। बाकी हिस्सा मजबूती के लिए मिली धातु है।"}, {"question": "18K में शुद्ध सोना कितना होता है?", "answer": "18K यानी 750 में 75% शुद्ध सोना होता है, 10 ग्राम गहने में 7.5 ग्राम शुद्ध सोना होगा।"}, {"question": "मूल्य किस पर बनता है?", "answer": "मूल्य शुद्ध ग्राम पर बनता है। मेकिंग और GST इसके ऊपर अलग से जुड़ते हैं।"}, {"question": "आज का भाव क्या है?", "answer": "30 दिसंबर 2026 शाम को IBJA 24K भाव ₹1,22,846 और 22K भाव ₹1,12,527 प्रति 10 ग्राम था।"}], "relatedCalculators": ["gold-old-exchange-net-payable-calculator", "gold-investment-calculator", "gram-to-tola-converter"], "methodology": "शुद्ध ग्राम = वजन × शुद्धता/1000। मूल्य = शुद्ध ग्राम × 24K भाव/10। उल्टा वजन = शुद्ध ग्राम / (शुद्धता/1000)।", "primaryKeyword": "22k sona matlab kitna shudh 24k sona", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "silver-etf-vs-coin-cost-calculator", "name": "Silver ETF Vs Coin Cost Calculator", "seoTitle": "Silver ETF Vs Coin Calculator 2026 - Silver ETF Sasta Ya Chandi Ka Sikka | MoneyCal", "hinglishTitle": "Silver ETF सस्ता या चांदी का सिक्का?", "description": "रकम, अवधि, ETF expense ratio और सिक्के के प्रीमियम की तुलना करके जानें कि लागत के बाद किसमें ज्यादा मूल्य बचेगा।", "keywords": ["silver etf vs coin", "silver etf expense ratio", "chandi sikka premium", "silver investment cost compare", "silver etf calculator"], "category": "Investment Calculators", "introduction": "चांदी में निवेश के दो आम रास्ते हैं, Silver ETF और चांदी का सिक्का, और दोनों की लागत का ढांचा बिल्कुल अलग है। सिक्के पर खरीदते समय प्रीमियम और 3 प्रतिशत GST लगता है, जो बेचते समय आमतौर पर वापस नहीं मिलता, जबकि ETF में हर साल expense ratio के रूप में छोटी लागत कटती रहती है लेकिन प्रीमियम और GST वाला बड़ा शुरुआती खर्च नहीं होता। 30 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार चांदी ₹1,44,230 प्रति किलो थी, इसलिए भाव का स्तर ऊंचा होने पर प्रीमियम की रकम भी बड़ी बनती है। उदाहरण के लिए ₹1,00,000 की रकम लें, सिक्के का प्रीमियम 8 प्रतिशत assumption हो और GST 3 प्रतिशत लगे, तो धातु के रूप में सिर्फ करीब ₹89,896 की चांदी हाथ लगेगी। वहीं ETF में expense ratio 0.5 प्रतिशत सालाना assumption हो तो पांच साल में लागत करीब ढाई प्रतिशत के आसपास रहेगी। यदि चांदी का भाव पांच साल में हर साल 8 प्रतिशत बढ़े, जो सिर्फ एक assumption परिदृश्य है, तो ETF का मूल्य करीब ₹1,43,296 और सिक्के का बायबैक मूल्य करीब ₹1,32,086 बन सकता है, यानी करीब ₹11,210 का अंतर सिर्फ लागत के ढांचे से आएगा। यह कैलकुलेटर यही तुलना आपकी रकम, अवधि और लागत के आंकड़ों के साथ करके देता है। ध्यान रखें कि ETF के लिए डीमैट खाता चाहिए और उसकी कीमत बाजार में भाव से थोड़ी ऊपर-नीचे हो सकती है, जबकि सिक्का हाथ में रखने का संतोष और उपहार का उपयोग अलग है। शुद्ध निवेश के नजरिए से लागत कम रखना ही असली बढ़त देता है, क्योंकि भाव की बढ़ोतरी दोनों में एक जैसी मिलती है।", "howToSteps": [{"step": "निवेश रकम डालें", "description": "कुल रकम भरें, डिफॉल्ट ₹1,00,000 है।"}, {"step": "अवधि और बढ़ोतरी भरें", "description": "साल और भाव बढ़ोतरी का assumption परिदृश्य डालें।"}, {"step": "ETF लागत डालें", "description": "Expense ratio प्रतिशत भरें, डिफॉल्ट 0.5% सिर्फ assumption है।"}, {"step": "सिक्के का प्रीमियम भरें", "description": "प्रीमियम प्रतिशत डालकर दोनों का अंत मूल्य तुलना करें।"}], "faqs": [{"question": "सिक्के पर GST वापस मिलता है क्या?", "answer": "आमतौर पर नहीं। बायबैक धातु मूल्य पर होता है, प्रीमियम और 3% GST वापस नहीं मिलते।"}, {"question": "ETF में कौन सी लागत लगती है?", "answer": "मुख्य लागत expense ratio है जो हर साल कटता है, साथ में ब्रोकरेज और बाजार भाव का अंतर भी हो सकता है। असली expense ratio फंड के दस्तावेज में देखें।"}, {"question": "क्या भाव बढ़ोतरी पक्की है?", "answer": "नहीं, बढ़ोतरी सिर्फ assumption परिदृश्य है। चांदी का भाव गिर भी सकता है और दोनों विकल्पों में असर एक जैसा पड़ेगा।"}, {"question": "उपहार के लिए कौन सा बेहतर है?", "answer": "उपहार और संग्रह के लिए सिक्का व्यावहारिक है, शुद्ध निवेश में कम लागत वाला विकल्प आमतौर पर आगे रहता है।"}], "relatedCalculators": ["silver-bar-breakeven-rise-calculator", "gold-monthly-sip-grams-calculator", "gold-investment-calculator"], "methodology": "ETF अंत मूल्य = रकम × (1+बढ़ोतरी)^साल × (1−expense ratio)^साल। सिक्के की धातु = रकम / ((1+प्रीमियम%) × 1.03 GST), अंत मूल्य = धातु × (1+बढ़ोतरी)^साल।", "primaryKeyword": "silver etf sasta ya chandi ka sikka", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "gold-monthly-sip-grams-calculator", "name": "Gold Monthly SIP Grams Calculator", "seoTitle": "Gold Monthly SIP Calculator 2026 - Har Mahine 10000 Se Kitna Sona Jama Hoga | MoneyCal", "hinglishTitle": "हर महीने ₹10,000 से कितना सोना जमा होगा?", "description": "मासिक रकम, अवधि और भाव बढ़ोतरी का परिदृश्य डालकर जानें कि कुल कितने ग्राम सोना जमा होगा और अंत में मूल्य कितना हो सकता है।", "keywords": ["gold sip calculator", "monthly gold investment", "sona sip grams", "gold accumulation calculator", "har mahine sona kharidna"], "category": "Investment Calculators", "introduction": "हर महीने तय रकम से सोना खरीदना उन लोगों के लिए आसान तरीका है जो एक साथ बड़ी रकम नहीं लगाना चाहते और भाव के उतार-चढ़ाव का असर बांटना चाहते हैं। लेकिन सवाल यह है कि तय रकम से आखिर कितने ग्राम सोना जमा होगा, क्योंकि भाव बढ़ने पर हर महीने मिलने वाले ग्राम घटते जाते हैं। 30 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार 24 कैरेट सोना ₹1,22,846 प्रति 10 ग्राम था, यानी करीब ₹12,285 प्रति ग्राम, और 31 दिसंबर की सुबह का भाव इस हिसाब के समय तक नहीं आया था। उदाहरण के लिए यदि आप हर महीने ₹10,000 लगाते हैं और भाव बिल्कुल स्थिर रहे, तो 36 महीनों में कुल ₹3,60,000 से करीब 29.30 ग्राम सोना जमा होगा। लेकिन यदि भाव हर साल 8 प्रतिशत बढ़े, जो यहां सिर्फ एक assumption परिदृश्य है और कोई गारंटी नहीं है, तो हर महीने मिलने वाले ग्राम घटेंगे और कुल जमा करीब 26.25 ग्राम रहेगा। उस परिदृश्य में अवधि के अंत में भाव करीब ₹15,475 प्रति ग्राम होगा और जमा सोने का मूल्य करीब ₹4,06,251 हो सकता है, जो लगाई गई रकम से ज्यादा है क्योंकि शुरुआती महीनों में सोना सस्ता मिला था। यह कैलकुलेटर यही हिसाब आपकी मासिक रकम, अवधि और भाव बढ़ोतरी के परिदृश्य के साथ करके देता है। ध्यान रखें कि असली भाव कभी सीधी रेखा में नहीं बढ़ता, वह गिर भी सकता है, इसलिए परिदृश्य को भविष्यवाणी न समझें। डिजिटल गोल्ड, गोल्ड ETF या फिजिकल खरीद, हर माध्यम में लागत और शुद्धता के नियम अलग होते हैं, माध्यम चुनते समय वह लागत भी हिसाब में रखें। लंबे समय तक नियमित खरीद का असली फायदा अनुशासन है, भाव का सही समय पकड़ने की कोशिश नहीं।", "howToSteps": [{"step": "मासिक रकम डालें", "description": "हर महीने लगाने वाली रकम भरें, डिफॉल्ट ₹10,000 है।"}, {"step": "अवधि चुनें", "description": "कितने महीनों तक खरीदेंगे, डिफॉल्ट 36 महीने है।"}, {"step": "आज का भाव भरें", "description": "24K भाव प्रति 10 ग्राम डालें, डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का ₹1,22,846 है।"}, {"step": "बढ़ोतरी परिदृश्य देखें", "description": "सालाना भाव बढ़ोतरी का assumption डालकर जमा ग्राम और अंत मूल्य देखें।"}], "faqs": [{"question": "भाव बढ़ने पर ग्राम क्यों घटते हैं?", "answer": "मासिक रकम तय है, इसलिए भाव ऊंचा होने पर उसी रकम में कम ग्राम आते हैं। यही वजह है कि बढ़ोतरी वाले परिदृश्य में कुल ग्राम स्थिर भाव से कम रहते हैं।"}, {"question": "क्या 8% बढ़ोतरी पक्की है?", "answer": "नहीं, 8% सिर्फ assumption परिदृश्य है। सोने का भाव गिर भी सकता है, कोई गारंटी नहीं होती।"}, {"question": "डिजिटल गोल्ड और फिजिकल में क्या अंतर है?", "answer": "डिजिटल गोल्ड में छोटी रकम से शुरुआत आसान है लेकिन प्लेटफॉर्म शुल्क और GST देखना होता है, फिजिकल में मेकिंग और सुरक्षा का खर्च जुड़ता है। माध्यम की लागत अलग से जांचें।"}, {"question": "आज का भाव क्या है?", "answer": "30 दिसंबर 2026 शाम को IBJA 24K भाव ₹1,22,846 प्रति 10 ग्राम था। खरीद वाले दिन का ताजा भाव डालकर हिसाब करें।"}], "relatedCalculators": ["gold-investment-calculator", "silver-etf-vs-coin-cost-calculator", "sip-calculator"], "methodology": "हर महीने के ग्राम = मासिक रकम / उस महीने का भाव, जहां भाव सालाना बढ़ोतरी assumption से मासिक बढ़ता है। कुल ग्राम सभी महीनों का योग है। अंत मूल्य = कुल ग्राम × अंत का भाव। स्थिर भाव वाला आंकड़ा तुलना के लिए है।", "primaryKeyword": "har mahine 10000 se kitna sona jama hoga", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "gold-purity-916-750-value-calculator", "name": "Gold Purity 916 750 Value Calculator", "seoTitle": "Gold Purity 916 750 Value Calculator 2026 - Shuddha Sona Kitna | MoneyCal", "hinglishTitle": "916/750 में शुद्ध सोना कितना होता है?", "description": "वजन और शुद्धता (999/995/916/750/585) डालकर जानें कि आपके सोने में शुद्ध सोना कितने ग्राम है और उसकी कीमत कितनी है।", "keywords": ["916 750 gold purity", "shuddha sona kitna hota hai", "22 carat 916 value calculator", "18 carat 750 gold value", "bis hallmark purity meaning"], "category": "Investment Calculators", "introduction": "गहनों पर लिखा 916 या 750 कोई कोड नहीं, शुद्धता का सीधा प्रतिशत है। 916 का मतलब है कि 1,000 हिस्सों में 916 हिस्सा शुद्ध सोना है, यानी 91.6% — यही 22 कैरेट है। 750 यानी 75% शुद्ध सोना, जो 18 कैरेट कहलाता है। इसी तरह 999 लगभग पूरा शुद्ध सोना है और 585 यानी 58.5% या 14 कैरेट। BIS हॉलमार्क में यही अंक गहने पर दर्ज होता है, ताकि खरीददार को पता रहे कि वह कितना शुद्ध सोना खरीद रहा है। बाकी हिस्सा मजबूती के लिए मिलाई गई अन्य धातु होती है, जिसकी कीमत सोने जैसी नहीं होती।\n\nउदाहरण देखिए। 10 ग्राम का 916 गहना लें तो शुद्ध सोना 9.16 ग्राम होगा। 29 दिसंबर 2026 की शाम IBJA भाव के हिसाब से 999 सोना ₹1,24,505 प्रति 10 ग्राम यानी करीब ₹12,451 प्रति ग्राम था, और 916 का भाव ₹1,14,047 प्रति 10 ग्राम दर्ज हुआ — यह ठीक 9.16 × ₹12,451 के आसपास बैठता है। वही 10 ग्राम अगर 750 शुद्धता का हो तो शुद्ध सोना 7.5 ग्राम और मूल्य करीब ₹93,383 होगा, जो IBJA के 750 भाव ₹93,379 से मेल खाता है। यह कैलकुलेटर आपके वजन, शुद्धता और 24K भाव से शुद्ध ग्राम और मूल्य निकालता है।\n\nखरीदते समय हॉलमार्क अंक और बिल पर शुद्धता जरूर मिलाएं। बेचते या exchange करते समय भी मूल्य शुद्ध सोने के ग्राम पर ही बनता है, कुल वजन पर नहीं। मेकिंग चार्ज और GST इस धातु मूल्य के ऊपर अलग से जुड़ते हैं।", "howToSteps": [{"description": "गहने या सिक्के का कुल वजन ग्राम में भरें।", "step": "वजन डालें"}, {"description": "हॉलमार्क अंक 999, 995, 916, 750 या 585 में से चुनें।", "step": "शुद्धता चुनें"}, {"description": "प्रति ग्राम शुद्ध सोने का भाव डालें, डिफॉल्ट ₹12,451 है।", "step": "24K भाव भरें"}, {"description": "शुद्ध सोना ग्राम में और उसकी कुल कीमत तुरंत दिखेगी।", "step": "शुद्ध ग्राम और मूल्य देखें"}], "faqs": [{"answer": "916 का मतलब 91.6% शुद्ध सोना है, जो 22 कैरेट के बराबर है। इसी तरह 750 यानी 75% या 18 कैरेट और 585 यानी 58.5% या 14 कैरेट है।", "question": "916 और 22 कैरेट में क्या संबंध है?"}, {"answer": "मजबूती के लिए मिलाई गई धातु सस्ती होती है और मूल्यांकन में सोने के भाव से नहीं गिनी जाती। कीमत सिर्फ शुद्ध सोने के ग्राम पर बनती है।", "question": "बाकी धातु की कीमत क्यों नहीं मिलती?"}, {"answer": "999 में 99.9% और 995 में 99.5% शुद्ध सोना होता है। 10 ग्राम पर अंतर सिर्फ 0.04 ग्राम का है, लेकिन भाव ऊंचा होने से रकम में फर्क दिखता है।", "question": "999 और 995 में कितना फर्क है?"}, {"answer": "BIS हॉलमार्क अंक देखें और बिल पर वजन व शुद्धता लिखवाएं। संदेह हो तो BIS मान्यता प्राप्त assaying केंद्र पर जांच कराएं।", "question": "शुद्धता कैसे जांचें?"}], "relatedCalculators": ["gold-investment-calculator", "gram-to-tola-converter", "gold-loan-emi-calculator"], "methodology": "शुद्ध सोना (ग्राम) = कुल वजन × शुद्धता/1000। धातु मूल्य = शुद्ध सोना × प्रति ग्राम 24K भाव। प्रति ग्राम प्रभावी भाव = 24K भाव × शुद्धता/1000। मेकिंग और GST अलग।", "primaryKeyword": "916 750 mein shuddha sona kitna hota hai", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "silver-coin-vs-bar-calculator", "name": "Silver Coin vs Bar Calculator", "seoTitle": "Silver Coin vs Bar Calculator 2026 - Chandi Ka Sikka Ya Bar | MoneyCal", "hinglishTitle": "चांदी का सिक्का लें या बार?", "description": "चांदी के वजन, सिक्के और बार के प्रीमियम और 3% GST के साथ जानें कि निवेश के लिए सिक्का सस्ता पड़ेगा या बार।", "keywords": ["silver coin vs bar", "chandi ka sikka ya bar", "silver bar premium india", "chandi coin premium calculator", "silver investment coin bar difference"], "category": "Investment Calculators", "introduction": "चांदी में निवेश करते समय सबसे पहला सवाल यही आता है — सिक्का लें या बार? दोनों में चांदी वही होती है, फर्क सिर्फ प्रीमियम का होता है। सिक्के पर ढलाई, डिज़ाइन, पैकेजिंग और ब्रांड का खर्च जुड़ता है, इसलिए उसका प्रीमियम आमतौर पर बार से ज्यादा होता है। बार साधारण आकार में आता है, इसलिए प्रति ग्राम लागत कम बैठती है। 29 दिसंबर 2026 की शाम IBJA के हिसाब से 999 चांदी ₹1,48,028 प्रति किलो थी, यानी करीब ₹148 प्रति ग्राम। इस भाव पर प्रीमियम का छोटा-सा प्रतिशत भी बड़ी रकम बन जाता है, और उस पर 3% GST अलग से लगता है।\n\nउदाहरण से समझिए। 100 ग्राम चांदी की मूल कीमत ₹14,803 बनती है। सिक्के पर 8% प्रीमियम लगाएं तो कीमत ₹15,987 और GST समेत करीब ₹16,467 बैठेगी। वहीं बार पर 2% प्रीमियम से कीमत ₹15,099 और GST समेत करीब ₹15,552 होगी। यानी एक ही 100 ग्राम चांदी पर सिक्का करीब ₹915 महंगा पड़ा। बेचते समय बायबैक आमतौर पर धातु मूल्य पर होता है, इसलिए प्रीमियम और GST वापस नहीं मिलते — यह अंतर सीधे आपके रिटर्न से कटता है।\n\nफैसला उद्देश्य से लें। उपहार, पूजा या संग्रह के लिए सिक्का ठीक है, क्योंकि वहां डिज़ाइन और पैकेजिंग का मूल्य है। शुद्ध निवेश के लिए कम प्रीमियम वाला बार या बड़ा वजन आमतौर पर बेहतर बैठता है, क्योंकि प्रति ग्राम प्रीमियम घटता है। खरीद से पहले दोनों विकल्पों का प्रीमियम प्रतिशत पूछकर इस कैलकुलेटर में डालें और कुल अंतर देखकर फैसला करें। शुद्धता 999 और टैम्पर-प्रूफ पैक की जांच दोनों में जरूरी है।", "howToSteps": [{"description": "कितने ग्राम चांदी खरीदनी है, वह वजन भरें।", "step": "वजन डालें"}, {"description": "ज्वेलर या ब्रांड सिक्के पर जितना प्रतिशत प्रीमियम मांग रहा है, वह डालें।", "step": "सिक्के का प्रीमियम भरें"}, {"description": "बार पर मांगा गया प्रीमियम प्रतिशत डालें, आमतौर पर सिक्के से कम होता है।", "step": "बार का प्रीमियम भरें"}, {"description": "GST समेत दोनों की कुल कीमत और रुपये में अंतर तुरंत दिखेगा।", "step": "अंतर देखें"}], "faqs": [{"answer": "सिक्के पर ढलाई, डिज़ाइन, पैकेजिंग और ब्रांडिंग का खर्च जुड़ता है। बार साधारण होता है, इसलिए उसका प्रीमियम कम रहता है।", "question": "सिक्का बार से महंगा क्यों होता है?"}, {"answer": "आमतौर पर नहीं। बायबैक धातु के उस दिन के भाव पर होता है, इसलिए प्रीमियम और GST खरीद की लागत बनकर रह जाते हैं।", "question": "क्या बेचते समय प्रीमियम वापस मिलता है?"}, {"answer": "चांदी के सिक्के और बार दोनों पर 3% GST लगता है, जो प्रीमियम समेत कुल कीमत पर गिना जाता है।", "question": "चांदी पर GST कितना लगता है?"}, {"answer": "शुद्ध निवेश में कम प्रीमियम वाला बार आमतौर पर बेहतर है। उपहार या संग्रह के लिए सिक्के का डिज़ाइन और पैकेजिंग मायने रखता है।", "question": "निवेश के लिए कौन-सा विकल्प बेहतर है?"}], "relatedCalculators": ["gold-investment-calculator", "gram-to-tola-converter", "gst-calculator"], "methodology": "मूल कीमत = वजन (ग्राम) × भाव प्रति किलो/1000। सिक्का कीमत = मूल कीमत × (1 + सिक्का प्रीमियम%) × 1.03। बार कीमत = मूल कीमत × (1 + बार प्रीमियम%) × 1.03। अंतर = सिक्का कीमत − बार कीमत।", "primaryKeyword": "chandi ka sikka len ya bar", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "gold-rate-city-compare-calculator", "name": "Gold Rate City Compare Calculator", "seoTitle": "Gold Rate City Compare Calculator 2026 - Kis Shahar Mein Sona Sasta | MoneyCal", "hinglishTitle": "किस शहर में सोना सस्ता मिलेगा?", "description": "दो शहरों के 24K सोने के भाव, वजन और यात्रा खर्च डालकर जानें कि दूसरे शहर से सोना खरीदना सच में सस्ता पड़ेगा या नहीं।", "keywords": ["gold rate city compare", "kis shahar mein sona sasta", "delhi mumbai chennai gold rate difference", "sona kharidne ka sahi shahar", "gold price difference cities india"], "category": "Investment Calculators", "introduction": "सोने का भाव पूरे देश में एक जैसा नहीं होता। स्थानीय मांग, ज्वेलर एसोसिएशन के बोर्ड भाव और परिवहन लागत की वजह से शहर-दर-शहर अंतर आता है। 30 दिसंबर 2026 की सुबह के बोर्ड भावों के हिसाब से 24 कैरेट सोना दिल्ली में ₹1,24,540 प्रति 10 ग्राम, मुंबई में ₹1,24,750, कोलकाता में ₹1,24,590 और चेन्नई में ₹1,25,110 प्रति 10 ग्राम था। यानी सबसे सस्ते दिल्ली और सबसे महंगे चेन्नई के बीच अंतर ₹570 प्रति 10 ग्राम का रहा। यही अंतर देखकर कई लोग सोचते हैं कि दूसरे शहर जाकर सोना खरीदना फायदेमंद होगा, लेकिन असली हिसाब वजन और यात्रा खर्च जोड़ने पर ही बनता है।\n\nउदाहरण देखिए। मान लीजिए आप 50 ग्राम सोना खरीदना चाहते हैं। चेन्नई की तुलना में दिल्ली में प्रति 10 ग्राम ₹570 की बचत से कुल बचत ₹2,850 होगी। लेकिन अगर आने-जाने, रहने और स्थानीय यात्रा का खर्च ₹2,000 बैठता है, तो शुद्ध बचत सिर्फ ₹850 रह जाएगी। वजन 20 ग्राम होता तो बचत ₹1,140 होती और यात्रा खर्च के बाद घाटा हो जाता। यही हिसाब यह कैलकुलेटर दोनों शहरों के भाव, आपके वजन और यात्रा खर्च के आधार पर निकालता है।\n\nतीन बातें और ध्यान रखें। पहला, बोर्ड भाव दिन में बदल सकता है, इसलिए खरीद वाले दिन का भाव ही अंतिम मानें। दूसरा, मेकिंग चार्ज हर ज्वेलर पर अलग होता है — सस्ता बोर्ड भाव ऊंचे मेकिंग से कट सकता है। तीसरा, GST दोनों शहरों में 3% ही है, इसलिए अंतर सिर्फ भाव और मेकिंग से बनता है। यात्रा का समय और सुरक्षा का जोखिम भी फैसले में जोड़ें।", "howToSteps": [{"description": "अपने शहर का 24K भाव प्रति 10 ग्राम भरें, डिफॉल्ट दिल्ली का ₹1,24,540 है।", "step": "पहले शहर का भाव डालें"}, {"description": "जिस शहर से तुलना करनी है उसका भाव भरें, डिफॉल्ट चेन्नई का ₹1,25,110 है।", "step": "दूसरे शहर का भाव डालें"}, {"description": "कुल कितने ग्राम सोना खरीदना है, वह वजन डालें।", "step": "वजन भरें"}, {"description": "आने-जाने और रहने का कुल खर्च डालकर शुद्ध बचत देखें।", "step": "यात्रा खर्च जोड़ें"}], "faqs": [{"answer": "स्थानीय मांग, ज्वेलर एसोसिएशन के बोर्ड भाव, परिवहन और स्टॉक लागत की वजह से शहरों के भाव में अंतर आता है। अंतर आमतौर पर प्रति 10 ग्राम कुछ सौ रुपये का होता है।", "question": "सोने का भाव हर शहर में अलग क्यों होता है?"}, {"answer": "जब वजन ज्यादा हो और भाव का अंतर यात्रा खर्च से काफी बड़ा हो। छोटे वजन पर यात्रा खर्च बचत को खा जाता है, जैसा उदाहरण में दिखाया गया है।", "question": "दूसरे शहर जाकर सोना खरीदना कब फायदेमंद है?"}, {"answer": "नहीं, सोने पर GST पूरे देश में 3% है। शहरों के बीच अंतर सिर्फ बोर्ड भाव और मेकिंग चार्ज से बनता है।", "question": "क्या GST शहर के हिसाब से बदलता है?"}, {"answer": "IBJA राष्ट्रीय संदर्भ भाव देता है, जैसे 29 दिसंबर 2026 की शाम 999 सोना ₹1,24,505 प्रति 10 ग्राम था। खुदरा बोर्ड भाव शहर के हिसाब से इससे थोड़ा ऊपर-नीचे हो सकता है।", "question": "बोर्ड भाव और IBJA भाव में क्या अंतर है?"}], "relatedCalculators": ["gold-investment-calculator", "gram-to-tola-converter", "gst-calculator"], "methodology": "प्रति 10 ग्राम अंतर = |शहर A भाव − शहर B भाव|। कुल बचत = अंतर × वजन/10। शुद्ध बचत = कुल बचत − यात्रा खर्च। दोनों शहरों की कुल कीमत = भाव × वजन/10 (मेकिंग और GST अलग)।", "primaryKeyword": "kis shahar mein sona sasta milega", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "gold-coin-premium-calculator", "name": "Gold Coin Premium Calculator", "seoTitle": "Gold Coin Premium Calculator - Sikke Par Premium Kitna Dena Chahiye | MoneyCal", "hinglishTitle": "सोने के सिक्के पर प्रीमियम कितना सही?", "description": "सिक्के का वजन, शुद्धता, प्रति ग्राम भाव और मांगा गया प्रीमियम डालकर जानें कि आप पिघले मूल्य से कितना ज्यादा दे रहे हैं और GST समेत कुल कीमत क्या है।", "keywords": ["gold coin premium calculator", "sona sikka premium hindi", "gold coin price calculator", "bank gold coin vs jeweller coin", "gold coin gst calculator"], "category": "Investment Calculators", "introduction": "सोने का सिक्का खरीदते समय कीमत सिर्फ भाव से नहीं बनती — बैंक और ब्रांडेड सिक्कों पर पैकेजिंग व ब्रांड के नाम पर 8-15% तक प्रीमियम जुड़ना आम है, जबकि स्थानीय ज्वैलर के सिक्के कम प्रीमियम पर मिल सकते हैं। समस्या यह है कि बेचते समय यह प्रीमियम वापस नहीं मिलता; बायबैक पिघले मूल्य (melt value) के आसपास ही होता है। यह कैलकुलेटर वही अंतर आंकड़ों में दिखाता है।\n\n28 दिसंबर 2026 के भाव से उदाहरण लें: 10 ग्राम 24 कैरेट सिक्का, प्रति ग्राम भाव ₹12,610। पिघला मूल्य ₹1,26,100। बैंक 12% प्रीमियम लगाए तो कीमत ₹1,41,232 और 3% GST के बाद करीब ₹1,45,469 — यानी आप सोने के मूल्य से करीब ₹19,369 ज्यादा दे रहे हैं, जो बेचते समय लगभग पूरा डूबेगा। वही सिक्का 4% प्रीमियम पर GST समेत करीब ₹1,35,077 पड़ेगा।\n\nसिक्का लेते समय TAMPER-proof पैक, शुद्धता प्रमाणपत्र और बायबैक नीति लिखित में लें। निवेश ही उद्देश्य है तो कम प्रीमियम वाला विकल्प या SGB जैसे विकल्पों से तुलना जरूर करें। उपहार के लिए ब्रांडेड सिक्का लेना अलग निर्णय है — बस प्रीमियम की रकम जानकर लें।", "howToSteps": [{"step": "वजन व शुद्धता डालें", "description": "सिक्के का वजन ग्राम में और कैरेट भरें।"}, {"step": "प्रति ग्राम भाव डालें", "description": "24K भाव डिफॉल्ट ₹12,610 रखा है।"}, {"step": "प्रीमियम प्रतिशत भरें", "description": "विक्रेता जितना प्रीमियम मांग रहा है वह डालें।"}, {"step": "अतिरिक्त रकम देखें", "description": "GST समेत कुल कीमत और पिघले मूल्य से अतिरिक्त रकम जांचें।"}], "faqs": [{"question": "सिक्के पर प्रीमियम क्यों लगता है?", "answer": "ढलाई, पैकेजिंग, प्रमाणन और ब्रांड की लागत प्रीमियम के रूप में जुड़ती है। बैंक सिक्कों में यह आमतौर पर ज्यादा होता है।"}, {"question": "बेचते समय प्रीमियम वापस मिलता है क्या?", "answer": "आमतौर पर नहीं। बायबैक उस दिन के पिघले मूल्य पर होता है, जिसमें छोटी कटौती भी हो सकती है।"}, {"question": "सिक्के पर GST कितना है?", "answer": "सोने के सिक्के पर 3% GST लगता है, प्रीमियम समेत कुल मूल्य पर।"}, {"question": "कितना प्रीमियम उचित है?", "answer": "कोई तय मानक नहीं, लेकिन निवेश के लिए जितना कम उतना बेहतर। 8% से ऊपर प्रीमियम पर SGB या कम-प्रीमियम विकल्प से तुलना करें।"}], "relatedCalculators": ["gold-investment-calculator", "gold-vs-sgb-return-calculator", "gold-jewellery-bill-calculator"], "methodology": "पिघला मूल्य = वजन × (कैरेट/24) × प्रति ग्राम 24K भाव। प्रीमियम रकम = पिघला मूल्य × प्रीमियम%। GST = (पिघला मूल्य + प्रीमियम) का 3%। कुल = पिघला मूल्य + प्रीमियम + GST।", "primaryKeyword": "gold coin premium calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "gold-vs-sgb-return-calculator", "name": "Gold vs SGB Return Calculator", "seoTitle": "Gold vs SGB Return Calculator - Sona Vs Sovereign Gold Bond Hisab | MoneyCal", "hinglishTitle": "सोना लें या SGB? रिटर्न में कौन आगे?", "description": "एक ही रकम और सोने की एक ही बढ़त पर फिजिकल गोल्ड (GST व मेकिंग के साथ) और SGB (2.5% अतिरिक्त ब्याज के साथ) का रिटर्न तुलना करें।", "keywords": ["gold vs sgb return", "sovereign gold bond vs physical gold", "sgb calculator hindi", "sona vs sgb fayda", "sgb 2.5 percent interest calculator"], "category": "Investment Calculators", "introduction": "फिजिकल सोना और Sovereign Gold Bond (SGB) दोनों का भाव सोने से ही जुड़ा है, फिर भी रिटर्न में अंतर आता है। फिजिकल सोने में खरीद पर 3% GST और गहनों में मेकिंग चार्ज पहले दिन से लागत बढ़ा देता है, जबकि SGB में न GST का यह बोझ है, न रखने की चिंता, और ऊपर से सरकार हर साल निवेश मूल्य पर 2.5% अतिरिक्त ब्याज देती है। SGB की परिपक्वता अवधि 8 साल है और 5 साल बाद निकासी का विकल्प मिलता है, शर्तें इश्यू के हिसाब से देखें।\n\nउदाहरण: ₹2,00,000 का निवेश, सोने की बढ़त सालाना 9% मानी जाए और अवधि 8 साल। SGB में रकम करीब ₹3,98,000 बनेगी और साथ में 2.5% ब्याज के रूप में करीब ₹40,000 अतिरिक्त मिलेगा — कुल करीब ₹4,38,000। वही रकम गहनों में लगती तो GST व मेकिंग की वजह से प्रभावी सोना कम मिलता और रिटर्न करीब ₹3,75,000-₹3,85,000 के आसपास रहता। यह कैलकुलेटर आपके आंकड़ों से यही तुलना करता है।\n\nध्यान रखें: 29 दिसंबर 2026 की स्थिति में SGB की नई किस्त (tranche) घोषित नहीं है; SGB द्वितीयक बाजार से भी मिल सकता है, जहां भाव IBJA भाव से ऊपर-नीचे (प्रीमियम/डिस्काउंट) हो सकता है। शादी-ब्याह के उपयोग के लिए गहनों की जरूरत अलग बात है — यह तुलना सिर्फ निवेश के नजरिए से है। सोने की बढ़त का अनुमान बदलकर अलग-अलग परिदृश्य जरूर देखें।", "howToSteps": [{"step": "निवेश रकम डालें", "description": "जितनी रकम सोने या SGB में लगानी है वह भरें।"}, {"step": "अवधि चुनें", "description": "SGB के लिए 5 से 8 साल की अवधि व्यावहारिक रहती है।"}, {"step": "सोने की बढ़त का अनुमान डालें", "description": "पिछले रिटर्न को गारंटी न मानें; 7-11% के बीच परिदृश्य देखें।"}, {"step": "अंतर जांचें", "description": "GST-मेकिंग की लागत और SGB के 2.5% ब्याज का कुल असर देखें।"}], "faqs": [{"question": "SGB पर 2.5% ब्याज किस रकम पर मिलता है?", "answer": "शुरुआती निवेश मूल्य पर सालाना 2.5%, जो हर छह महीने में खाते में आता है। यह ब्याज आपके स्लैब से टैक्सेबल है।"}, {"question": "क्या SGB की नई किस्त आ रही है?", "answer": "29 दिसंबर 2026 तक नई किस्त घोषित नहीं है। विकल्प के रूप में एक्सचेंज पर सूचीबद्ध पुरानी किस्तें मिल सकती हैं, भाव जांचकर लें।"}, {"question": "SGB का रिडेम्पशन टैक्स-फ्री है क्या?", "answer": "व्यक्ति निवेशक के लिए परिपक्वता पर रिडेम्पशन से मिलने वाला कैपिटल गेन टैक्स-मुक्त है; बीच में एक्सचेंज पर बेचने पर सामान्य कैपिटल गेन नियम लागू होते हैं।"}, {"question": "गहनों में रिटर्न कम क्यों पड़ता है?", "answer": "खरीद पर 3% GST और मेकिंग चार्ज लागत बढ़ाते हैं, और बेचते समय मेकिंग वापस नहीं मिलती — इसलिए उतनी ही बढ़त पर भी रिटर्न घट जाता है।"}], "relatedCalculators": ["sovereign-gold-bond-vs-gold-etf-calculator", "gold-investment-calculator", "gold-jewellery-bill-calculator"], "methodology": "SGB मूल्य = निवेश × (1+बढ़त%)^वर्ष + निवेश × 2.5% × वर्ष (ब्याज साधारण)। फिजिकल = निवेश ÷ 1.03 (GST) पर खरीदा सोना × (1+बढ़त%)^वर्ष, मेकिंग अलग से घटाने का विकल्प अनुमान में शामिल नहीं। बढ़त अनुमान है, गारंटी नहीं।", "primaryKeyword": "gold vs sgb return", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "silver-weight-price-calculator", "name": "Silver Weight Price Calculator", "seoTitle": "Silver Weight Price Calculator - Gram Ke Hisab Se Chandi Ki Keemat | MoneyCal", "hinglishTitle": "चांदी के वजन से कीमत कैसे निकालें? हिसाब", "description": "चांदी का वजन ग्राम में डालकर आज के प्रति किलो भाव और 3% GST के साथ कुल कीमत निकालें — 10 ग्राम से 1 किलो तक का तैयार हिसाब।", "keywords": ["silver price by weight", "chandi gram hisab calculator", "silver 100 gram price hindi", "chandi ka bhav weight calculator", "silver gst price calculator"], "category": "Investment Calculators", "introduction": "चांदी का भाव प्रति किलो में बोला जाता है, लेकिन खरीद ग्राम में होती है — यहीं सबसे ज्यादा भ्रम होता है। 28 दिसंबर 2026 के IBJA बंद भाव के अनुसार चांदी ₹1,46,864 प्रति किलो रही, यानी ₹146.86 प्रति ग्राम। इस पर 3% GST जोड़ने से खुदरा हिसाब करीब ₹1,51,270 प्रति किलो यानी ₹151.27 प्रति ग्राम बैठता है। यह कैलकुलेटर उसी गणना को आपके वजन पर लागू करता है।\n\nउदाहरण: 100 ग्राम चांदी की मूल कीमत ₹14,686 होगी और GST समेत करीब ₹15,127। 500 ग्राम पर GST समेत करीब ₹75,635 और 1 किलो पर ₹1,51,270। गहनों में इसके ऊपर मेकिंग चार्ज जुड़ता है, जो डिजाइन और ज्वैलर के हिसाब से बदलता है, इसलिए गहनों के लिए मेकिंग अलग से पूछें। सिक्के और बार पर प्रीमियम भी अलग हो सकता है।\n\nध्यान रखें कि IBJA भाव बेंचमार्क है; आपके शहर का बोर्ड भाव और ज्वैलर का रिटेल भाव इससे कुछ अलग हो सकता है। बेचते समय GST वापस नहीं मिलता और ज्वैलर बायबैक में कुछ कटौती करता है, इसलिए खरीद-बिक्री का अंतर पहले से समझकर ही चांदी लें।", "howToSteps": [{"step": "वजन डालें", "description": "जितनी चांदी लेनी है उसका वजन ग्राम में भरें।"}, {"step": "प्रति किलो भाव जांचें", "description": "डिफॉल्ट IBJA 28 दिसंबर भाव ₹1,46,864 रखा है, चाहें तो बदलें।"}, {"step": "GST देखें", "description": "3% GST के साथ और बिना GST दोनों कीमतें जांचें।"}, {"step": "मेकिंग अलग पूछें", "description": "गहनों पर मेकिंग चार्ज इसमें शामिल नहीं है, ज्वैलर से अलग लिखवाएं।"}], "faqs": [{"question": "1 ग्राम चांदी का भाव कैसे निकलेगा?", "answer": "प्रति किलो भाव को 1,000 से भाग दें। ₹1,46,864 प्रति किलो का मतलब ₹146.86 प्रति ग्राम; GST समेत करीब ₹151.27 प्रति ग्राम।"}, {"question": "चांदी पर GST कितना लगता है?", "answer": "चांदी और उसके गहनों पर 3% GST लगता है। मेकिंग चार्ज पर अलग दर लागू हो सकती है, बिल में अलग दिखवाना सही रहता है।"}, {"question": "बेचने पर GST वापस मिलता है क्या?", "answer": "नहीं। बायबैक में ज्वैलर उस दिन के भाव से कटौती करके रकम देता है, GST वापस नहीं होता।"}, {"question": "चांदी का भाव रोज कितना बदलता है?", "answer": "अंतरराष्ट्रीय भाव और डॉलर-रुपये के हिसाब से रोज बदलाव होता है; IBJA दिन में दो बार भाव जारी करता है।"}], "relatedCalculators": ["gold-investment-calculator", "gram-to-tola-converter", "gold-coin-premium-calculator"], "methodology": "प्रति ग्राम भाव = प्रति किलो भाव ÷ 1,000। मूल कीमत = वजन × प्रति ग्राम भाव। GST = मूल कीमत का 3%। कुल = मूल + GST। मेकिंग चार्ज शामिल नहीं।", "primaryKeyword": "silver price by weight", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "sovereign-gold-bond-vs-gold-etf-calculator", "name": "Sovereign Gold Bond vs Gold ETF Calculator", "seoTitle": "SGB vs Gold ETF Calculator 2026 - Kaun Sa Sona Behtar | MoneyCal", "hinglishTitle": "Sovereign Gold Bond या Gold ETF, कौन आगे? 2.5% ब्याज, खर्च और टैक्स समेत हिसाब", "description": "SGB के 2.5% ब्याज और maturity टैक्स नियम बनाम Gold ETF के expense ratio और LTCG टैक्स की तुलना करके शुद्ध रिटर्न निकालें।", "keywords": ["sovereign gold bond vs gold etf", "sgb calculator", "gold etf tax 12.5", "sgb 2.5 percent interest", "sgb maturity tax free"], "category": "Investment Calculators", "introduction": "Sovereign Gold Bond (SGB) और Gold ETF दोनों सोने की कीमत का फायदा बिना गहने खरीदे देते हैं, लेकिन उनकी कमाई की बनावट अलग है। SGB सरकार की ओर से RBI जारी करता था, हर यूनिट एक ग्राम सोने के बराबर, आठ साल की अवधि और निर्गम कीमत पर सालाना 2.5% ब्याज हर छह महीने में मिलता है। फरवरी 2024 के बाद कोई नई किश्त जारी नहीं हुई है, इसलिए 28 दिसंबर 2026 की स्थिति में नए खरीदार सिर्फ शेयर बाजार से पुरानी सीरीज खरीद सकते हैं, जहां कीमत सोने के भाव से कुछ नीचे या ऊपर हो सकती है और तरलता भी पतली रहती है। Gold ETF इसके उलट हर ट्रेडिंग दिन खरीदा-बेचा जा सकता है, डीमैट खाता चाहिए, और सालाना expense ratio आमतौर पर 0.35% से 0.81% के बीच रहता है जो NAV में से कटता है।\n\nटैक्स में अप्रैल 2026 से बड़ा बदलाव आया है। पहले SGB को maturity पर भुनाने का गेन हर व्यक्ति के लिए टैक्स-फ्री था; अब यह छूट सिर्फ उसी को मिलती है जिसने बॉन्ड मूल निर्गम में खरीदा हो और आठ साल की maturity तक लगातार रखा हो। बाजार से खरीदे SGB का गेन maturity पर भी टैक्सेबल है, और पांच साल बाद समय-पूर्व भुनाना भी टैक्स के दायरे में आता है। 12 महीने से ज्यादा रखने पर दर 12.5% है। SGB का 2.5% ब्याज हमेशा स्लैब दर से टैक्सेबल रहा है, उस पर TDS नहीं कटता। Gold ETF भी 12 महीने बाद लॉन्ग-टर्म होता है और गेन पर 12.5% टैक्स लगता है; उससे पहले बेचने पर स्लैब दर लगती है।\n\nउदाहरण से अंतर समझिए। ₹5 लाख का निवेश, आठ साल, सोने की कीमत में सालाना 10% वृद्धि मानें। मूल निर्गम वाला SGB maturity पर सोने के मूल्य के रूप में लगभग ₹10,71,794 देगा और गेन टैक्स-फ्री रहेगा; साथ में आठ साल का ब्याज कुल ₹1,00,000 होगा, जिस पर 30% स्लैब और सेस के बाद लगभग ₹68,800 हाथ आएगा — कुल लगभग ₹11,40,594। वही रकम 0.5% expense ratio वाले Gold ETF में लगती तो मूल्य लगभग ₹10,33,435 बनता और गेन पर 13% (सेस सहित) टैक्स घटाकर लगभग ₹9,64,088 मिलता। लेकिन यही SGB अगर बाजार से खरीदा गया होता, तो maturity गेन पर भी टैक्स लगता और बढ़त काफी घट जाती।\n\nयह कैलकुलेटर निवेश राशि, अवधि, सोने की अपेक्षित वृद्धि, ETF expense ratio, आपका स्लैब और SGB खरीद का तरीका डालकर दोनों का टैक्स-पश्चात मूल्य दिखाता है। याद रखें, सोने की वृद्धि दर अनुमान है, गारंटी नहीं; SGB का ब्याज निर्गम कीमत पर मिलता है, इसलिए बाजार से महंगा खरीदा बॉन्ड ब्याज के हिसाब से कमजोर पड़ता है। पोर्टफोलियो में सोना आमतौर पर छोटा हिस्सा ही रखना चाहिए, और तरलता चाहिए तो ETF व्यावहारिक रहता है।", "howToSteps": [{"step": "निवेश राशि और अवधि डालें", "description": "कितनी रकम और कितने साल के लिए सोने में लगानी है, भरें।"}, {"step": "सोने की वृद्धि दर मानें", "description": "सालाना अपेक्षित कीमत-वृद्धि का अपना अनुमान डालें।"}, {"step": "ETF खर्च और स्लैब भरें", "description": "Gold ETF का expense ratio और अपना टैक्स स्लैब डालें।"}, {"step": "SGB खरीद का तरीका चुनें", "description": "मूल निर्गम से लिया था या बाजार से — टैक्स नियम इसी से तय होगा।"}], "faqs": [{"question": "क्या अब नए Sovereign Gold Bond खरीद सकते हैं?", "answer": "नहीं। फरवरी 2024 के बाद कोई नई किश्त जारी नहीं हुई है। अब सिर्फ शेयर बाजार से पुरानी सीरीज खरीदी जा सकती है, जहां तरलता पतली होती है।"}, {"question": "SGB maturity पर टैक्स-फ्री है क्या?", "answer": "1 अप्रैल 2026 से सिर्फ तब, जब बॉन्ड मूल निर्गम में खरीदा गया हो और आठ साल की maturity तक रखा गया हो। बाजार से खरीदे बॉन्ड का गेन maturity पर भी 12.5% से टैक्सेबल है।"}, {"question": "SGB का 2.5% ब्याज टैक्स-फ्री है क्या?", "answer": "नहीं, ब्याज हमेशा आपके स्लैब पर टैक्सेबल है और निर्गम कीमत पर मिलता है, बाजार कीमत पर नहीं। इस पर TDS नहीं कटता, इसलिए ITR में खुद दिखाना होता है।"}, {"question": "Gold ETF पर टैक्स कितना लगता है?", "answer": "12 महीने से ज्यादा रखने पर गेन पर 12.5% (सेस अतिरिक्त), उससे पहले बेचने पर स्लैब दर। साथ में expense ratio हर साल NAV से कटता है।"}, {"question": "तरलता किसमें बेहतर है?", "answer": "Gold ETF में — हर ट्रेडिंग दिन बाजार भाव पर बेच सकते हैं। SGB की बाजार तरलता पतली है और RBI से भुनाना पांच साल बाद ब्याज तिथियों पर ही संभव है।"}], "relatedCalculators": ["gold-etf-vs-physical-calculator", "gold-investment-calculator", "gold-loan-emi-calculator"], "methodology": "SGB मूल्य = राशि × (1+सोना वृद्धि)^वर्ष + 2.5% × राशि × वर्ष × (1 − स्लैब×1.04)। गेन पर टैक्स शून्य केवल मूल-निर्गम खरीद और अवधि 8 वर्ष या अधिक पर, अन्यथा गेन × 13%। Gold ETF मूल्य = राशि × (1 + वृद्धि − expense ratio)^वर्ष, गेन पर 13% टैक्स (12 महीने से अधिक होल्डिंग मानकर)। ब्याज निर्गम कीमत = निवेश राशि माना गया है।", "primaryKeyword": "sovereign gold bond vs gold etf", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
      {"id": "fd-ladder-calculator", "name": "FD Ladder Calculator", "seoTitle": "FD Ladder Calculator 2026 - Har Saal FD Maturity Ka Plan | MoneyCal", "hinglishTitle": "FD ladder कैसे बनाएं? हर साल एक FD mature हो, ब्याज और liquidity दोनों का हिसाब", "description": "एक बड़ी FD की जगह अलग-अलग अवधि की FD ladder बनाने से हर साल कितनी रकम mature होगी और कुल ब्याज कितना मिलेगा, हिसाब लगाएं।", "keywords": ["fd ladder calculator", "fixed deposit laddering", "fd ladder strategy india", "fd maturity every year", "fd ladder hindi"], "category": "Investment Calculators", "introduction": "FD ladder का मतलब है एक बड़ी रकम को एक ही फिक्स्ड डिपॉजिट में लंबे समय के लिए बंद करने के बजाय उसे बराबर हिस्सों में बांटकर अलग-अलग अवधि की FD बनाना — जैसे पांच हिस्से, जो क्रमशः 1, 2, 3, 4 और 5 साल में mature हों। हर साल एक हिस्सा आपके हाथ में आता है: जरूरत हो तो खर्च कर लीजिए, न हो तो उसे फिर सबसे लंबी अवधि की नई FD में डाल दीजिए। कुछ सालों में स्थिति यह बन जाती है कि आपकी सारी FD लंबी अवधि की दर कमा रही होती हैं, फिर भी हर साल एक FD mature होती रहती है। दिसंबर 2026 में रेपो दर बढ़कर 6.00% हुई है और बैंक FD दरें बदल रही हैं, इसलिए ladder का यह लचीलापन खास तौर पर काम का है — दरें बढ़ें तो हर साल mature होने वाला हिस्सा ऊंची दर पर दोबारा लगेगा।\n\nLadder दो जोखिम घटाती है। पहला, तरलता का: अचानक पैसे की जरूरत पड़े तो पूरी बड़ी FD तोड़कर पेनल्टी देने के बजाय सिर्फ सबसे छोटा या निकटतम हिस्सा तोड़ना पड़ता है, या अगली maturity का इंतजार किया जा सकता है। दूसरा, दर का जोखिम: सारा पैसा एक ही दिन की दर पर नहीं बंधता। दरें गिरें तो पुरानी लंबी FD ऊंची दर देती रहती हैं, दरें बढ़ें तो हर साल एक हिस्सा नई ऊंची दर पकड़ लेता है। बदले में शुरुआती सालों में कुछ पैसा छोटी अवधि की आमतौर पर कम दर पर रहता है, इसलिए कुल ब्याज एक ही लंबी FD से थोड़ा कम हो सकता है — यह कैलकुलेटर वही अंतर आंकड़ों में दिखाता है।\n\nउदाहरण लें: ₹5 लाख को पांच हिस्सों में बांटकर हर हिस्सा ₹1 लाख का बनाया और औसत दर 6.5% मानी, तिमाही चक्रवृद्धि के साथ। पहला हिस्सा एक साल में लगभग ₹1,06,660, दूसरा दो साल में ₹1,13,764, तीसरा ₹1,21,341, चौथा ₹1,29,422 और पांचवां पांच साल में ₹1,38,042 देगा। कुल ब्याज लगभग ₹1,09,229 होगा। अगर यही ₹5 लाख एक ही पांच-साल की FD में 6.5% पर रहते, तो ब्याज लगभग ₹1,90,210 बनता — लेकिन पांच साल तक कोई रकम हाथ नहीं आती और बीच में तोड़ने पर पेनल्टी लगती। Ladder का असली फायदा तब दिखता है जब mature हिस्सों को हर बार पांच साल के लिए दोबारा लगाया जाता है।\n\nटैक्स की बात भी समझ लें। FD का ब्याज आपके स्लैब पर हर साल टैक्सेबल होता है, चाहे cumulative FD में पैसा maturity पर ही मिले — बैंक ब्याज को Annual Information Statement में हर साल दिखाता है। Ladder में ब्याज अलग-अलग वर्षों में फैलता है, जिससे किसी एक साल में आय का उछाल कम होता है। अलग-अलग बैंकों में हिस्से रखने से DICGC की प्रति बैंक ₹5 लाख बीमा सीमा का भी बेहतर उपयोग होता है। अपनी बैंक की मौजूदा कार्ड दर डालकर हिसाब लगाएं, क्योंकि दरें बैंक और अवधि के हिसाब से बदलती रहती हैं।", "howToSteps": [{"step": "कुल रकम डालें", "description": "FD में लगाने वाली कुल राशि भरें, यह बराबर हिस्सों में बंटेगी।"}, {"step": "हिस्सों की संख्या चुनें", "description": "कितने साल की ladder चाहिए — आमतौर पर 3 से 5 हिस्से व्यावहारिक रहते हैं।"}, {"step": "औसत FD दर भरें", "description": "अपने बैंक की मौजूदा दरों के आधार पर औसत वार्षिक दर डालें।"}, {"step": "Maturity और ब्याज देखें", "description": "हर साल mature होने वाली रकम, कुल ब्याज और एक बड़ी FD से अंतर जांचें।"}], "faqs": [{"question": "FD ladder एक बड़ी FD से बेहतर क्यों है?", "answer": "क्योंकि हर साल एक हिस्सा mature होता है — जरूरत पर पेनल्टी के बिना पैसा मिलता है और दरें बढ़ने पर दोबारा निवेश ऊंची दर पर होता है। बदले में शुरुआती ब्याज थोड़ा कम रह सकता है।"}, {"question": "Mature हुए हिस्से का क्या करें?", "answer": "जरूरत न हो तो उसे ladder की सबसे लंबी अवधि की नई FD में डाल दें। ऐसे कुछ सालों में सारे हिस्से लंबी अवधि की दर कमाने लगते हैं और हर साल एक maturity आती रहती है।"}, {"question": "FD ब्याज पर टैक्स कब लगता है?", "answer": "हर साल, जिस साल ब्याज अर्जित होता है — cumulative FD में भी। ब्याज स्लैब दर से टैक्सेबल है और बैंक TDS काटकर AIS में दिखाता है।"}, {"question": "Ladder में कितने हिस्से रखें?", "answer": "आमतौर पर 3 से 5 हिस्से संतुलित रहते हैं। बहुत ज्यादा हिस्सों से प्रबंधन मुश्किल होता है और छोटी रकम पर दर भी कम मिल सकती है।"}, {"question": "क्या ladder अलग-अलग बैंकों में बनानी चाहिए?", "answer": "बड़ी रकम हो तो हां — DICGC बीमा प्रति जमाकर्ता प्रति बैंक ₹5 लाख (मूलधन + ब्याज) तक है, इसलिए बैंक बांटने से सुरक्षा बढ़ती है।"}], "relatedCalculators": ["fd-calculator", "rd-calculator", "senior-citizen-tax-saving-80ttb-calculator"], "methodology": "हर हिस्सा = कुल रकम ÷ हिस्सों की संख्या। i-वें हिस्से की maturity = हिस्सा × (1 + दर/400)^(4×i), तिमाही चक्रवृद्धि मानकर। कुल ब्याज = सभी maturity का योग − कुल रकम। तुलना के लिए पूरी रकम सबसे लंबी अवधि की एक FD में रखने का ब्याज भी निकाला जाता है। टैक्स के बाद ब्याज स्लैब दर से घटाकर दिखाया जाता है।", "primaryKeyword": "fd ladder calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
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
      {"id": "da-arrears-tax-slab-asar-calculator", "name": "DA Arrears Tax Slab Asar Calculator", "seoTitle": "DA Arrears Par Tax Kitna Lagega? Slab Hisaab | MoneyCal", "hinglishTitle": "DA arrears पर tax कितना लगेगा?", "description": "एरियर्स की रकम और अपना marginal tax slab डालकर जानें कि DA arrears पर कितना tax कटेगा और हाथ में कितना बचेगा।", "keywords": ["da arrears tax", "arrears tax slab", "mahangai bhatta arrears tax", "salary arrears tax hindi"], "category": "Tax Calculators", "introduction": "DA arrears मिलने की खुशी के साथ एक सवाल चुपचाप जुड़ा होता है — इस रकम पर tax कितना लगेगा? Arrears भी salary की आय है, इसलिए जिस साल में यह मिलता है, उस साल की कुल आय में जुड़कर आपके slab के हिसाब से tax बनता है। यही वजह है कि एक ही arrears पर दो कर्मचारियों का tax अलग-अलग हो सकता है, क्योंकि दोनों का slab अलग होता है। अभी DA 63 प्रतिशत है और जनवरी 2027 से करीब 68 प्रतिशत होने का अनुमान है, घोषणा अभी बाकी है। उदाहरण से समझें: ₹56,100 बेसिक पर 5 प्रतिशत बढ़ोतरी से महीने का फायदा ₹2,805 और तीन महीने का arrears करीब ₹8,415 बनता है। अब अगर आपका marginal slab, यानी आपकी आय के सबसे ऊपरी हिस्से पर लगने वाली दर, 20 प्रतिशत है, तो इस arrears पर करीब ₹1,683 tax बनेगा और हाथ में करीब ₹6,732 बचेंगे। अगर slab 10 प्रतिशत है तो tax करीब ₹842 और slab 30 प्रतिशत है तो करीब ₹2,525 होगा। ये दरें यहां सिर्फ उदाहरण हैं, अपना असली slab अपनी कुल आय और चुने हुए tax regime से तय होगा। यह कैलकुलेटर arrears की रकम और अपना slab डालकर tax और हाथ में बचने वाली रकम तुरंत दिखाता है, ताकि arrears का पैसा खर्च करने से पहले असली अंक साफ रहे। एक बात और: पुराने सालों से जुड़े arrears पर कुछ मामलों में relief का प्रावधान भी होता है, जिसके लिए Form 10E जैसी प्रक्रिया लगती है — अपने मामले में CA या विभाग के वेतन अनुभाग से पुष्टि ज़रूर करें।", "howToSteps": [{"step": "Arrears की रकम डालें", "description": "मिलने वाले कुल arrears भरें, डिफॉल्ट ₹8,415 उदाहरण है।"}, {"step": "अपना tax slab चुनें", "description": "अपनी आय के ऊपरी हिस्से पर लगने वाली दर डालें, cess समेत हो तो वही दर भरें।"}, {"step": "Tax देखें", "description": "Arrears पर बनने वाला tax और हाथ में बचने वाली रकम देखें।"}, {"step": "Slab बदलकर परखें", "description": "अलग slab डालकर देखें कि tax कितना बदलता है।"}], "faqs": [{"question": "DA arrears पर tax लगता है क्या?", "answer": "हां, arrears salary की आय में जुड़ता है और जिस साल मिलता है उस साल आपके slab के हिसाब से tax बनता है।"}, {"question": "₹8,415 arrears पर कितना tax लगेगा?", "answer": "20% slab (उदाहरण) पर करीब ₹1,683 tax और हाथ में करीब ₹6,732 बचेंगे। अपना slab डालकर असल अंक देखें।"}, {"question": "मेरा slab कैसे पता चलेगा?", "answer": "Slab आपकी कुल सालाना आय और चुने हुए regime पर निर्भर है। Payslip, Form 16 या income tax calculator से अपनी दर की पुष्टि करें।"}, {"question": "Arrears पर relief मिल सकता है क्या?", "answer": "पुराने सालों से जुड़े arrears पर कुछ मामलों में relief का प्रावधान है, जिसके लिए Form 10E लगता है। अपने मामले की पुष्टि CA से करें।"}], "relatedCalculators": ["income-tax-calculator", "salary-arrears-tax-relief-89-calculator", "da-arrears-calculator"], "methodology": "Tax = arrears × slab% ÷ 100। हाथ में रकम = arrears − tax। Slab उपयोगकर्ता अपनी आय और regime के हिसाब से डालता है, दरें उदाहरण हैं।", "primaryKeyword": "da arrears par tax kitna lagega", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "salary-arrears-tax-relief-89-calculator", "name": "Salary Arrears Tax Relief Section 89 Calculator", "seoTitle": "Section 89(1) Arrears Relief Calculator 2026 - Form 10E Hisab | MoneyCal", "hinglishTitle": "Salary arrears पर extra टैक्स क्यों? धारा 89(1) relief और Form 10E का हिसाब", "description": "पिछले वर्षों के salary arrears एक साथ मिलने पर धारा 89(1) के तहत कितनी टैक्स राहत मिलेगी, Form 10E भरने से पहले हिसाब लगाएं।", "keywords": ["section 89 relief calculator", "salary arrears tax relief", "form 10e calculator", "arrears tax hindi", "89(1) relief calculation"], "category": "Tax Calculators", "introduction": "Salary arrears — जैसे वेतन संशोधन का बकाया, DA बढ़ोतरी का पिछला हिस्सा या रुका हुआ भुगतान — टैक्स के हिसाब से उस साल की आय माने जाते हैं जिस साल वे मिलते हैं, न कि जिस साल के वे थे। इससे समस्या बनती है: कई वर्षों की रकम एक साल में जुड़कर आपको ऊंचे स्लैब में धकेल देती है और टैक्स उससे ज्यादा लग जाता है जितना समय पर भुगतान मिलने पर लगता। धारा 89(1) इसी अतिरिक्त टैक्स की राहत देती है। राहत का सिद्धांत सरल है — मानो arrears अपने-अपने वर्षों में मिले होते, तो कितना टैक्स लगता; इस साल लगे अतिरिक्त टैक्स से वह घटा दीजिए, बची राशि आपकी राहत है। यह नियम 28 दिसंबर 2026 की स्थिति में लागू है; नए आयकर अधिनियम में यह राहत नए धारा क्रमांक के साथ जारी है।\n\nगणना चार आंकड़ों से होती है। पहला, इस साल की कुल आय arrears समेत रखकर टैक्स; दूसरा, इस साल की आय arrears घटाकर टैक्स — इनका अंतर इस साल arrears की वजह से लगा अतिरिक्त टैक्स है। फिर हर पिछले वर्ष के लिए वही हिसाब: उस वर्ष की आय में उस वर्ष का arrears हिस्सा जोड़कर टैक्स, और बिना जोड़े टैक्स — अंतरों का योग वह टैक्स है जो समय पर मिलने पर लगता। राहत = इस साल का अतिरिक्त टैक्स − पिछले वर्षों का कुल अतिरिक्त टैक्स। अगर पिछला आंकड़ा बड़ा निकले तो राहत शून्य होती है, कोई अतिरिक्त टैक्स नहीं देना पड़ता — राहत एकतरफा है, सिर्फ घटाती है।\n\nउदाहरण लें। किसी कर्मचारी को ₹1,00,000 arrears मिले। इस साल arrears समेत टैक्स ₹1,13,100 और बिना arrears ₹97,500 है, यानी अतिरिक्त टैक्स ₹15,600। पिछले वर्ष में वही रकम जुड़ती तो अतिरिक्त टैक्स ₹10,400 लगता। राहत = ₹15,600 − ₹10,400 = ₹5,200। यानी arrears पर प्रभावी टैक्स ₹15,600 के बजाय ₹10,400 रह जाएगा। यह कैलकुलेटर यही चार टैक्स आंकड़े डालकर राहत और arrears पर प्रभावी टैक्स दर निकाल देता है — आंकड़े आप अपने Form 16, पिछले ITR और मौजूदा टैक्स गणना से ले सकते हैं।\n\nराहत पाने की प्रक्रिया भी उतनी ही जरूरी है। ITR भरने से पहले आयकर ई-फाइलिंग पोर्टल पर Form 10E ऑनलाइन भरना अनिवार्य है — salary arrears के लिए Annexure I, जिसमें वर्षवार आय और arrears का ब्योरा जाता है। Form 10E के बिना ITR में राहत का दावा अस्वीकार हो सकता है। नियोक्ता से arrears का वर्षवार विभाजन लिखित में ले लें, क्योंकि वही इस पूरी गणना की नींव है। पिछले वर्षों के टैक्स आंकड़े उस समय लागू स्लैब, रिबेट और चुनी गई व्यवस्था के अनुसार होने चाहिए — पोर्टल का Form 10E utility यह हिसाब खुद लगाता है, इसलिए अंतिम दावा उसी से मिलान करके करें।", "howToSteps": [{"step": "Arrears की रकम डालें", "description": "इस साल मिले कुल salary arrears की राशि भरें।"}, {"step": "इस साल के दो टैक्स आंकड़े भरें", "description": "कुल आय arrears समेत और arrears घटाकर — दोनों स्थितियों का टैक्स डालें।"}, {"step": "पिछले वर्षों के आंकड़े डालें", "description": "पिछले वर्षों में arrears जुड़ने और न जुड़ने पर बनने वाला कुल टैक्स भरें।"}, {"step": "राहत देखकर Form 10E भरें", "description": "राहत की रकम जांचें और ITR से पहले पोर्टल पर Form 10E जरूर भरें।"}], "faqs": [{"question": "धारा 89(1) राहत किसे मिलती है?", "answer": "जिसे पिछले वर्षों का वेतन, पेंशन या arrears एक साथ मिले और एक साल में जुड़ने से ऊंचा टैक्स लगे। राहत अतिरिक्त टैक्स के बराबर होती है, पूरी arrears रकम टैक्स-फ्री नहीं होती।"}, {"question": "Form 10E भरना जरूरी है क्या?", "answer": "हां। ITR में राहत का दावा करने से पहले ई-फाइलिंग पोर्टल पर Form 10E ऑनलाइन भरना अनिवार्य है, वरना दावा अस्वीकार हो सकता है।"}, {"question": "राहत शून्य भी हो सकती है क्या?", "answer": "हां। अगर arrears अपने वर्षों में मिलने पर भी उतना ही या ज्यादा टैक्स लगता, तो राहत शून्य होगी। इससे कोई अतिरिक्त टैक्स नहीं बनता।"}, {"question": "Arrears का वर्षवार विभाजन कहां से मिलेगा?", "answer": "नियोक्ता के arrears बिल या Form 16 के annexure से। यह विभाजन मांगकर रख लें, Form 10E में यही भरना होता है।"}, {"question": "क्या राहत नई टैक्स व्यवस्था में भी मिलती है?", "answer": "हां, राहत दोनों व्यवस्थाओं में उपलब्ध है। पिछले वर्षों का हिसाब उस वर्ष चुनी गई व्यवस्था और लागू स्लैब के अनुसार होता है।"}], "relatedCalculators": ["salary-calculator", "income-tax-calculator", "da-arrears-calculator"], "methodology": "इस साल का अतिरिक्त टैक्स A = टैक्स(आय + arrears) − टैक्स(आय बिना arrears)। पिछले वर्षों का अतिरिक्त टैक्स B = Σ [टैक्स(उस वर्ष की आय + उस वर्ष का arrears) − टैक्स(उस वर्ष की आय)]। राहत = max(0, A − B)। Arrears पर प्रभावी टैक्स = A − राहत। टैक्स आंकड़े सेस समेत डालें; अंतिम गणना Form 10E utility से सत्यापित करें।", "primaryKeyword": "section 89 relief calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
      {"id": "ltcg-tax-harvesting-125-lakh-calculator", "name": "LTCG Tax Harvesting ₹1.25 Lakh Calculator", "seoTitle": "LTCG Tax Harvesting Calculator 2026 - ₹1.25 Lakh Exemption Ka Fayda | MoneyCal", "hinglishTitle": "हर साल ₹1.25 लाख LTCG टैक्स-फ्री कैसे बुक करें? शेयर-म्यूचुअल फंड टैक्स हार्वेस्टिंग का हिसाब", "description": "इक्विटी शेयर और इक्विटी म्यूचुअल फंड पर हर साल ₹1.25 लाख तक LTCG टैक्स-फ्री बुक करके कितना टैक्स बचेगा और कितनी यूनिट बेचनी होंगी, हिसाब लगाएं।", "keywords": ["ltcg tax harvesting", "1.25 lakh ltcg exemption", "section 112a calculator", "tax gain harvesting india", "mutual fund tax harvesting hindi"], "category": "Tax Calculators", "introduction": "लिस्टेड शेयर और इक्विटी-ओरिएंटेड म्यूचुअल फंड को 12 महीने से ज्यादा रखने पर मिलने वाला लॉन्ग-टर्म कैपिटल गेन (LTCG) धारा 112A के तहत 12.5% की दर से टैक्सेबल होता है, लेकिन हर वित्तीय वर्ष में पहले ₹1,25,000 का ऐसा गेन पूरी तरह टैक्स-फ्री है, जैसा कि 28 दिसंबर 2026 की स्थिति है। यह छूट प्रति व्यक्ति प्रति वर्ष है — आपके सभी शेयरों और इक्विटी फंडों के LTCG को जोड़कर मिलती है, हर फंड पर अलग नहीं। सबसे जरूरी बात यह है कि यह छूट आगे नहीं बढ़ती: अगर आप किसी साल यूनिट नहीं बेचते, तो उस साल की ₹1.25 लाख की छूट हमेशा के लिए खत्म हो जाती है। टैक्स हार्वेस्टिंग इसी छूट को हर साल इस्तेमाल करने की रणनीति है।\n\nतरीका सरल है। वित्तीय वर्ष खत्म होने से पहले आप उतनी यूनिट बेचते हैं जिन पर लगभग ₹1.25 लाख का लॉन्ग-टर्म गेन बनता हो, और फिर चाहें तो अगले ही दिन वही फंड या शेयर वापस खरीद लेते हैं। भारत में अमेरिका जैसा वॉश-सेल नियम नहीं है, इसलिए दोबारा खरीदने पर रोक नहीं है। इससे आपकी खरीद लागत (कॉस्ट बेस) ऊंची हो जाती है, यानी भविष्य में असली बिक्री पर टैक्सेबल गेन उतना ही कम रह जाता है। हर साल पूरी छूट इस्तेमाल करने पर बचत ₹1,25,000 × 12.5% = ₹15,625 होती है, और 4% सेस जोड़कर ₹16,250। दस साल में यही छोटी-सी आदत ₹1.6 लाख से ज्यादा टैक्स बचा सकती है, बिना निवेश बदले।\n\nएक उदाहरण से समझिए। मान लीजिए आपके इक्विटी फंड की मौजूदा वैल्यू ₹20 लाख है और कुल लागत ₹14 लाख, यानी अनरियलाइज्ड गेन ₹6 लाख और गेन का अनुपात वैल्यू का 30% है। ₹1.25 लाख गेन बुक करने के लिए आपको ₹1,25,000 ÷ 30% = लगभग ₹4,16,667 की यूनिट बेचनी होंगी। इस बिक्री पर टैक्स शून्य होगा, और वापस खरीदने पर आपकी नई लागत पुरानी से ₹1.25 लाख ऊंची दर्ज हो जाएगी। अगर आपने इस साल पहले ही कुछ LTCG बुक कर लिया है, तो बची हुई छूट उसी हिसाब से कम हो जाएगी — यह कैलकुलेटर वही बची छूट और बेचने की सही रकम निकालता है।\n\nकुछ सावधानियां जरूरी हैं। बेची जाने वाली यूनिट सच में 12 महीने से पुरानी होनी चाहिए, वरना गेन शॉर्ट-टर्म होकर 20% पर टैक्सेबल होगा; म्यूचुअल फंड में FIFO नियम से सबसे पुरानी यूनिट पहले बिकती हैं। एग्जिट लोड, ब्रोकरेज और STT जैसी लागत बचत से ज्यादा हो तो हार्वेस्टिंग का फायदा घट जाता है। नई व्यवस्था में ₹12 लाख तक की छूट देने वाली धारा 87A की रिबेट इस विशेष दर वाले गेन पर नहीं मिलती, इसलिए यह ₹1.25 लाख की छूट ही आपका मुख्य बचाव है। दिसंबर-जनवरी में हिसाब लगाकर मार्च से पहले बिक्री पूरी करना सबसे सुरक्षित रहता है।", "howToSteps": [{"step": "मौजूदा वैल्यू और लागत डालें", "description": "फंड या शेयरों की आज की कुल वैल्यू और कुल खरीद लागत भरें, ताकि गेन का अनुपात निकल सके।"}, {"step": "इस साल बुक किया LTCG बताएं", "description": "अगर इस वित्तीय वर्ष में पहले से कुछ लॉन्ग-टर्म गेन बुक हो चुका है तो वह रकम डालें।"}, {"step": "बेचने की रकम देखें", "description": "कैलकुलेटर बची हुई ₹1.25 लाख छूट के बराबर गेन बुक करने के लिए बेचने की रकम दिखाएगा।"}, {"step": "बचत जांचकर बिक्री करें", "description": "टैक्स बचत और एग्जिट लोड/ब्रोकरेज की तुलना करके 31 मार्च से पहले बिक्री और पुनः खरीद करें।"}], "faqs": [{"question": "₹1.25 लाख की छूट हर फंड पर अलग मिलती है क्या?", "answer": "नहीं। यह छूट प्रति व्यक्ति प्रति वित्तीय वर्ष है और आपके सभी लिस्टेड शेयरों व इक्विटी फंडों के कुल LTCG पर एक साथ लागू होती है।"}, {"question": "बेचकर तुरंत वापस खरीदना कानूनी है क्या?", "answer": "हां, भारत में वॉश-सेल नियम नहीं है। आप यूनिट बेचकर अगले दिन वही फंड वापस खरीद सकते हैं; नई खरीद की तारीख से होल्डिंग अवधि फिर शुरू होगी।"}, {"question": "हार्वेस्टिंग से हर साल कितना टैक्स बचता है?", "answer": "पूरी ₹1.25 लाख छूट इस्तेमाल करने पर 12.5% की दर से ₹15,625 और 4% सेस समेत ₹16,250 की बचत होती है, बशर्ते भविष्य में वह गेन टैक्सेबल होता।"}, {"question": "कौन-सी यूनिट बेचनी चाहिए?", "answer": "सिर्फ 12 महीने से पुरानी यूनिट, ताकि गेन लॉन्ग-टर्म रहे। म्यूचुअल फंड में FIFO से पुरानी यूनिट पहले बिकती हैं, फिर भी कैपिटल गेन स्टेटमेंट से पुष्टि कर लें।"}, {"question": "क्या 87A रिबेट LTCG टैक्स पर भी मिलती है?", "answer": "नहीं। नई व्यवस्था की धारा 87A रिबेट विशेष दर वाले कैपिटल गेन (धारा 112A) पर लागू नहीं होती, इसलिए ₹1.25 लाख से ऊपर का गेन टैक्सेबल रहता है।"}], "relatedCalculators": ["stcg-ltcg-equity-tax-calculator", "capital-gains-tax-calculator", "mutual-fund-returns-calculator"], "methodology": "गेन अनुपात = (मौजूदा वैल्यू − लागत) ÷ मौजूदा वैल्यू। बची छूट = ₹1,25,000 − इस साल पहले बुक किया LTCG। बेचने की रकम = बची छूट ÷ गेन अनुपात (मौजूदा वैल्यू से अधिक नहीं)। टैक्स बचत = बुक किया गेन × 12.5% × 1.04 (सेस सहित)। पूरा पोर्टफोलियो बेचने पर टैक्स = (कुल गेन − बची छूट) × 13%।", "primaryKeyword": "ltcg tax harvesting", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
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
      {"id": "pm-kisan-5-saal-benefit-vs-kharcha-calculator", "name": "PM Kisan 5 Saal Benefit vs Kharcha Calculator", "seoTitle": "PM Kisan Se 5 Saal Me Kul Kitna Milega? | MoneyCal", "hinglishTitle": "PM Kisan से 5 साल में कुल कितना मिलेगा?", "description": "साल का खेती खर्च डालकर जानें कि PM Kisan से 5 साल में कुल कितनी सहायता मिलती है और वह खर्च का कितना हिस्सा बनती है।", "keywords": ["pm kisan 5 year total", "pm kisan kul labh", "pm kisan 30000", "kheti kharch vs pm kisan"], "category": "Salary & Government Calculators", "introduction": "PM Kisan की किस्त हर बार ₹2,000 की आती है, इसलिए अक्सर किसान को अंदाज़ा नहीं रहता कि लंबे समय में यह सहायता कुल कितनी बनती है और खेती के खर्च के सामने कहां खड़ी है। योजना के तहत पात्र किसानों को साल में तीन किस्तों में कुल ₹6,000 मिलते हैं। इसी हिसाब से 5 साल में कुल ₹30,000 की सहायता बनती है, बशर्ते हर किस्त समय पर और बिना रुके मिलती रहे। 25वीं किस्त की तारीख अभी घोषित नहीं हुई है, इसलिए किस्त की स्थिति आधिकारिक PM-KISAN पोर्टल पर ही जांचें। अब खर्च से तुलना करें। मान लीजिए किसी किसान का साल भर का खेती खर्च — बीज, खाद, कीटनाशक, मजदूरी और सिंचाई मिलाकर — करीब ₹45,000 है, जो यहां सिर्फ उदाहरण है क्योंकि हर फसल, खेत के आकार और इलाके में खर्च अलग होता है। तब 5 साल का कुल खर्च करीब ₹2,25,000 होगा और PM Kisan की ₹30,000 सहायता उसका सिर्फ करीब 13.3 प्रतिशत हिस्सा बनेगी। बाकी करीब ₹1,95,000 का इंतज़ाम फसल की आमदनी या अन्य स्रोतों से करना होगा। यह हिसाब निराश करने के लिए नहीं है, योजना बनाने के लिए है: सहायता एक सहारा है, पूरा खर्च नहीं। यह कैलकुलेटर सालों की संख्या और अपना सालाना खर्च डालकर कुल सहायता, कुल खर्च, coverage प्रतिशत और बाकी अंतर साफ दिखाता है। eKYC और भूमि रिकॉर्ड सही रखने से किस्त रुकने का खतरा घटता है, इसलिए पोर्टल पर अपनी स्थिति समय-समय पर जांचते रहें।", "howToSteps": [{"step": "साल चुनें", "description": "कितने साल का हिसाब देखना है वह डालें, डिफॉल्ट 5 साल है।"}, {"step": "साल का खेती खर्च डालें", "description": "बीज, खाद, मजदूरी समेत साल भर का अनुमानित खर्च भरें, डिफॉल्ट ₹45,000 उदाहरण है।"}, {"step": "कुल सहायता देखें", "description": "₹6,000 साल के हिसाब से कुल सहायता और कुल खर्च एक साथ देखें।"}, {"step": "Coverage समझें", "description": "सहायता खर्च का कितना प्रतिशत है और बाकी कितना इंतज़ाम चाहिए, यह देखें।"}], "faqs": [{"question": "PM Kisan से 5 साल में कुल कितना मिलेगा?", "answer": "साल में ₹6,000 के हिसाब से 5 साल में कुल ₹30,000, बशर्ते हर किस्त मिलती रहे। 25वीं किस्त की तारीख अभी घोषित नहीं है।"}, {"question": "यह सहायता खेती खर्च का कितना हिस्सा है?", "answer": "अगर साल का खर्च ₹45,000 (उदाहरण) है तो 5 साल के ₹2,25,000 खर्च में ₹30,000 सहायता करीब 13.3% हिस्सा बनती है। अपना खर्च डालकर असल अंक देखें।"}, {"question": "किस्त रुक जाए तो कुल रकम घटेगी क्या?", "answer": "हां। eKYC या रिकॉर्ड की गड़बड़ी से किस्त रुके तो कुल सहायता घटेगी, इसलिए पोर्टल पर स्थिति जांचकर कमी समय पर ठीक करें।"}, {"question": "क्या सहायता बढ़ने की घोषणा हुई है?", "answer": "इस कैलकुलेटर में वर्तमान ₹2,000 प्रति किस्त और ₹6,000 साल का हिसाब है। बढ़ोतरी की कोई जानकारी यहां नहीं जोड़ी गई है, आधिकारिक घोषणा पर ही भरोसा करें।"}], "relatedCalculators": ["pm-kisan-benefit-year-tracker-calculator", "pm-kisan-25vi-kist-amount-calculator", "budget-calculator"], "methodology": "कुल सहायता = साल × 6000। कुल खर्च = साल × सालाना खर्च। Coverage% = कुल सहायता ÷ कुल खर्च × 100। बाकी अंतर = कुल खर्च − कुल सहायता।", "primaryKeyword": "pm kisan 5 saal me kul kitna milega", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "da-68-level-wise-monthly-gain-calculator", "name": "DA 68 Level Wise Monthly Gain Calculator", "seoTitle": "DA 68% Se Level Wise Salary Kitni Badhegi? | MoneyCal", "hinglishTitle": "DA 68% होने से level wise salary कितनी बढ़ेगी?", "description": "DA 63% से 68% (अनुमान) होने पर Level 1 से Level 12 तक हर महीने और साल भर में कितना फायदा होगा, एक साथ देखें।", "keywords": ["da 68 level wise", "mahangai bhatta level salary", "da badhne se kitna fayda", "level 1 5 7 10 da gain"], "category": "Salary & Government Calculators", "introduction": "DA बढ़ने की खबर आते ही हर कर्मचारी अपने level का हिसाब लगाना चाहता है, क्योंकि फायदा बेसिक पे से जुड़ा है और हर level पर अलग बैठता है। अभी DA 63 प्रतिशत चल रहा है। नवंबर 2026 के AICPI-IW index 157.5 के आधार पर जनवरी 2027 से DA करीब 68 प्रतिशत होने का अनुमान है, लेकिन साफ रहे कि यह सिर्फ अनुमान है, सरकारी घोषणा अभी नहीं हुई है। अगर बढ़ोतरी 5 प्रतिशत की हुई, तो महीने का फायदा बेसिक पे का 5 प्रतिशत होगा। Level की शुरुआती बेसिक से उदाहरण समझें: Level 1 की ₹18,000 बेसिक पर महीने का फायदा करीब ₹900 और साल का करीब ₹10,800 होगा। Level 5 की ₹29,200 बेसिक पर महीने का करीब ₹1,460, Level 7 की ₹44,900 पर करीब ₹2,245, Level 10 की ₹56,100 पर करीब ₹2,805 और Level 12 की ₹78,800 बेसिक पर करीब ₹3,940 महीना बढ़ेगा। ध्यान दें, यह शुरुआती बेसिक के उदाहरण हैं — आपकी असली बेसिक increment के साथ इससे ज़्यादा हो सकती है, इसलिए कैलकुलेटर में अपना बेसिक डालकर अपना अंक भी निकाल सकते हैं, साथ में level wise तुलना भी दिखेगी। घोषणा आमतौर पर मार्च-अप्रैल में आती है और बढ़ोतरी जनवरी से लागू मानी जाती है, इसलिए बीच के महीनों का एरियर्स भी बनता है। इस अनुमान को पक्का पैसा मानकर खर्च की योजना न बनाएं, घोषणा के बाद असली प्रतिशत डालकर हिसाब ताज़ा कर लें। पेंशनर्स को DR में भी उतनी ही बढ़ोतरी का अनुमान है।", "howToSteps": [{"step": "अपना बेसिक पे डालें", "description": "अपनी महीने की बेसिक सैलरी भरें, डिफॉल्ट ₹56,100 है।"}, {"step": "पुराना और नया DA भरें", "description": "अभी 63% चल रहा है, जनवरी 2027 का अनुमान 68% है, घोषणा बाकी है।"}, {"step": "Level wise फायदा देखें", "description": "Level 1, 5, 7, 10 और 12 की शुरुआती बेसिक पर महीने का फायदा एक साथ देखें।"}, {"step": "साल का फायदा मिलाएं", "description": "अपने बेसिक पर साल भर का कुल फायदा भी देखें।"}], "faqs": [{"question": "DA जनवरी 2027 में 68% होगा क्या?", "answer": "नवंबर 2026 AICPI-IW 157.5 के आधार पर 63% से करीब 68% होने का अनुमान है। यह अनुमान है, पक्की घोषणा अभी बाकी है।"}, {"question": "Level 7 पर महीने का कितना फायदा होगा?", "answer": "₹44,900 शुरुआती बेसिक पर 5% बढ़ोतरी से महीने का करीब ₹2,245 और साल का करीब ₹26,940 फायदा होगा। आपकी बेसिक ज़्यादा है तो फायदा भी ज़्यादा होगा।"}, {"question": "Level 1 और Level 12 के फायदे में इतना अंतर क्यों है?", "answer": "DA बेसिक पे का प्रतिशत होता है। बेसिक जितनी ज़्यादा, उसी प्रतिशत पर रकम उतनी ज़्यादा — Level 1 पर करीब ₹900 महीना और Level 12 पर करीब ₹3,940 महीना।"}, {"question": "क्या यह फायदा जनवरी से मिलेगा?", "answer": "बढ़ोतरी जनवरी से लागू मानी जाती है और घोषणा बाद में होने पर बीच के महीनों का एरियर्स मिलता है, लेकिन असली प्रतिशत घोषणा के बाद ही पक्का होगा।"}], "relatedCalculators": ["da-arrears-calculator", "salary-calculator", "8th-pay-commission-calculator"], "methodology": "महीने का फायदा = बेसिक पे × (नया DA% − पुराना DA%) ÷ 100। साल का फायदा = महीने का फायदा × 12। Level अंक शुरुआती बेसिक के उदाहरण हैं। नया DA 68% अनुमान है।", "primaryKeyword": "da 68 percent level wise salary gain", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "da-merger-basic-pay-scenario-calculator", "name": "DA Merger Basic Pay Scenario Calculator", "seoTitle": "DA Basic Me Merge Hua To Salary Kitni Hogi? Scenario | MoneyCal", "hinglishTitle": "DA basic में merge हुआ तो salary कितनी होगी?", "description": "बेसिक पे और DA प्रतिशत डालकर देखें कि DA बेसिक में merge होने के काल्पनिक scenario में नई बेसिक और HRA पर क्या असर पड़ेगा।", "keywords": ["da merge basic pay", "da merger salary", "mahangai bhatta merge", "basic pay badhega kya"], "category": "Salary & Government Calculators", "introduction": "DA के 50 प्रतिशत से ऊपर जाने के बाद से कर्मचारियों के बीच एक सवाल बार-बार उठता है — क्या DA को बेसिक पे में merge कर दिया जाएगा? सबसे पहले साफ कर दें: DA merger की कोई आधिकारिक घोषणा नहीं हुई है। यह कैलकुलेटर सिर्फ एक काल्पनिक scenario दिखाता है ताकि आप समझ सकें कि अगर कभी ऐसा हुआ, तो अंकड़े कैसे दिखेंगे। अभी DA 63 प्रतिशत चल रहा है और जनवरी 2027 से करीब 68 प्रतिशत होने का अनुमान है, घोषणा बाकी है। Scenario का हिसाब इस प्रकार है: नई बेसिक बराबर पुरानी बेसिक जोड़ DA की रकम, और DA नए सिरे से शुरू माना जाता है। उदाहरण के लिए बेसिक पे ₹44,900 लेते हैं। 63 प्रतिशत DA की रकम करीब ₹28,287 बनती है, इसलिए merge होने पर नई बेसिक करीब ₹73,187 हो जाएगी। इसका सबसे बड़ा असर उन भत्तों पर पड़ता है जो बेसिक के प्रतिशत में मिलते हैं। जैसे 27 प्रतिशत HRA पुरानी बेसिक पर करीब ₹12,123 बनता है, लेकिन नई बेसिक पर वही दर करीब ₹19,760 देगा — बशर्ते नियम वैसे ही रहें, जो असल फैसले में बदल भी सकते हैं। यही वजह है कि merger की चर्चा इतनी होती है: बेसिक बढ़ने से HRA, pension और अन्य गणनाओं का आधार बड़ा हो जाता है। लेकिन दोबारा याद रखें, यह सब काल्पनिक है। असल में क्या होगा, यह सरकार और वेतन आयोग के फैसले पर निर्भर है, और आठवें वेतन आयोग की प्रक्रिया में बेसिक का नया ढांचा वैसे भी तय होगा। इस कैलकुलेटर को सिर्फ समझने के लिए इस्तेमाल करें, किसी अफवाह के आधार पर आर्थिक फैसला न लें।", "howToSteps": [{"step": "बेसिक पे डालें", "description": "अपना वर्तमान बेसिक पे भरें, डिफॉल्ट ₹44,900 है।"}, {"step": "DA प्रतिशत भरें", "description": "अभी DA 63% चल रहा है, वही डिफॉल्ट है।"}, {"step": "HRA दर चुनें", "description": "अपने शहर के हिसाब से HRA प्रतिशत डालें, डिफॉल्ट 27% है।"}, {"step": "Scenario देखें", "description": "Merge के बाद की काल्पनिक नई बेसिक और HRA का अंतर दिखेगा। यह घोषणा नहीं, सिर्फ scenario है।"}], "faqs": [{"question": "क्या DA बेसिक में merge होगा?", "answer": "इस बारे में कोई आधिकारिक घोषणा नहीं हुई है। यह कैलकुलेटर सिर्फ काल्पनिक scenario है, पक्की जानकारी सरकारी आदेश से ही मिलेगी।"}, {"question": "₹44,900 बेसिक पर merge के बाद बेसिक कितनी होगी?", "answer": "63% DA (करीब ₹28,287) जोड़ने पर काल्पनिक नई बेसिक करीब ₹73,187 बनती है। यह सिर्फ scenario का अंक है।"}, {"question": "Merge से HRA क्यों बढ़ेगा?", "answer": "HRA बेसिक के प्रतिशत में मिलता है। बेसिक बड़ा होगा तो उसी दर पर HRA की रकम भी बड़ी होगी, अगर नियम वैसे ही रहें।"}, {"question": "DA अभी कितना है?", "answer": "अभी DA 63% चल रहा है। जनवरी 2027 से करीब 68% होने का अनुमान है, घोषणा मार्च-अप्रैल में आने की उम्मीद है।"}], "relatedCalculators": ["da-arrears-calculator", "8th-pay-commission-calculator", "hra-exemption-calculator"], "methodology": "DA रकम = बेसिक × DA% ÷ 100। काल्पनिक नई बेसिक = बेसिक + DA रकम। HRA अंतर = नई बेसिक × HRA% − पुरानी बेसिक × HRA%। यह पूरी तरह काल्पनिक scenario है, कोई घोषणा नहीं हुई है।", "primaryKeyword": "da merger basic pay scenario", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "pm-kisan-khad-beej-kharcha-coverage-calculator", "name": "PM Kisan Khad Beej Kharcha Coverage Calculator", "seoTitle": "PM Kisan Ke ₹2,000 Se Khad-Beej Ka Kitna Kharcha Niklega? | MoneyCal", "hinglishTitle": "PM Kisan के ₹2,000 से कितना खर्चा निकलेगा?", "description": "बीज, खाद और अन्य खेती खर्च डालकर जानें कि PM Kisan की एक किस्त ₹2,000 से कुल खर्च का कितना हिस्सा cover होता है।", "keywords": ["pm kisan kist kharcha", "khad beej kharcha calculator", "pm kisan 2000 coverage", "kheti kharch hisaab"], "category": "Salary & Government Calculators", "introduction": "बुवाई का मौसम आते ही किसान के सामने खर्च की लंबी list खड़ी हो जाती है — बीज, खाद, कीटनाशक, मजदूरी और सिंचाई। ऐसे में PM Kisan की ₹2,000 की किस्त एक सहारा ज़रूर है, लेकिन असली सवाल यह है कि यह रकम कुल खर्च का कितना हिस्सा cover करती है, ताकि बाकी इंतज़ाम समय पर हो सके। PM Kisan के तहत पात्र किसानों को साल में तीन किस्तों में कुल ₹6,000 मिलते हैं, हर किस्त ₹2,000 की होती है। 25वीं किस्त की तारीख अभी घोषित नहीं हुई है, इसलिए किस्त के भरोसे बुवाई रोकना ठीक नहीं, योजना पहले से बनाना बेहतर है। उदाहरण से समझें: मान लीजिए एक छोटे खेत के लिए बीज पर ₹6,000 और खाद पर ₹4,500 खर्च आता है, जो यहां सिर्फ उदाहरण के अंक हैं क्योंकि हर फसल और हर इलाके में खर्च अलग होता है। कुल खर्च ₹10,500 हुआ। इसमें ₹2,000 की एक किस्त सिर्फ करीब 19 प्रतिशत हिस्सा cover करती है, और करीब ₹8,500 का इंतज़ाम किसान को अपने पास से या अन्य स्रोतों से करना पड़ेगा। दूसरे शब्दों में, इतना खर्च निकालने के लिए करीब सवा पांच किस्तें चाहिए होंगी, जो साल भर की कुल सहायता से भी ज़्यादा है। यह कैलकुलेटर आपको अपना बीज, खाद और अन्य खर्च डालकर यही तस्वीर साफ दिखाता है — कुल खर्च, किस्त से cover होने वाला प्रतिशत, और बाकी बची रकम। इससे बुवाई से पहले बजट बनाना आसान हो जाता है और आखिरी समय पर उधार की नौबत कम आती है। किस्त की स्थिति और eKYC की जानकारी के लिए आधिकारिक PM-KISAN पोर्टल पर ही भरोसा करें, किसी अफवाह पर नहीं।", "howToSteps": [{"step": "बीज का खर्च डालें", "description": "इस मौसम बीज पर अनुमानित खर्च भरें, डिफॉल्ट ₹6,000 उदाहरण है।"}, {"step": "खाद का खर्च भरें", "description": "खाद पर होने वाला खर्च डालें, डिफॉल्ट ₹4,500 उदाहरण है।"}, {"step": "अन्य खर्च जोड़ें", "description": "कीटनाशक, मजदूरी, सिंचाई जैसे खर्च चाहें तो जोड़ें।"}, {"step": "Coverage देखें", "description": "₹2,000 की किस्त कुल खर्च का कितना प्रतिशत cover करती है और कितना बाकी बचा, यह देखें।"}], "faqs": [{"question": "PM Kisan की किस्त कितनी होती है?", "answer": "हर किस्त ₹2,000 की होती है और साल में तीन किस्तें मिलती हैं, कुल ₹6,000। 25वीं किस्त की तारीख अभी घोषित नहीं हुई है।"}, {"question": "₹2,000 से खाद-बीज का कितना खर्चा निकलेगा?", "answer": "अगर कुल खर्च ₹10,500 है तो एक किस्त करीब 19% हिस्सा cover करती है, बाकी करीब ₹8,500 का इंतज़ाम अलग से करना होगा। अपना खर्च डालकर असल अंक देखें।"}, {"question": "किस्त कब आएगी, कैसे पता करें?", "answer": "आधिकारिक PM-KISAN पोर्टल पर beneficiary status check करें। तारीख घोषित होने पर ही पक्की जानकारी मिलेगी, अफवाहों पर भरोसा न करें।"}, {"question": "eKYC pending है तो क्या करें?", "answer": "पोर्टल या नज़दीकी CSC पर eKYC पूरा करें, वरना किस्त रुक सकती है। Status में जो कारण दिखे, वही पहले ठीक करें।"}], "relatedCalculators": ["budget-calculator", "salary-calculator", "loan-calculator"], "methodology": "कुल खर्च = बीज + खाद + अन्य। Coverage% = 2000 ÷ कुल खर्च × 100। बाकी रकम = कुल खर्च − 2000। ज़रूरी किस्तें = कुल खर्च ÷ 2000।", "primaryKeyword": "pm kisan 2000 se khad beej kharcha", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "eighth-pay-level-salary-compare-calculator", "name": "Eighth Pay Level Salary Compare Calculator", "seoTitle": "8th Pay Me Level Ki Salary Kitni Hogi? Fitment Compare | MoneyCal", "hinglishTitle": "8th Pay में आपके level की salary कितनी होगी?", "description": "अपने level का बेसिक पे डालकर अलग-अलग fitment scenario में 8th Pay Commission के बाद की संभावित बेसिक सैलरी की तुलना करें।", "keywords": ["8th pay fitment factor", "level salary compare", "aathva vetan aayog salary", "fitment scenario calculator"], "category": "Salary & Government Calculators", "introduction": "आठवें वेतन आयोग को लेकर कर्मचारियों के बीच सबसे ज़्यादा चर्चा fitment factor की होती है, क्योंकि नई बेसिक सैलरी इसी एक अंक से तय होती है। लेकिन सच यह है कि fitment factor अभी घोषित नहीं हुआ है — आयोग की रिपोर्ट और सरकार के फैसले के बाद ही पक्की तस्वीर साफ होगी। इसीलिए यह कैलकुलेटर कोई दावा नहीं करता, सिर्फ अलग-अलग scenario दिखाता है ताकि आप अंदाज़ा लगा सकें कि किस fitment पर आपके level की सैलरी कहां खड़ी होगी। तरीका सरल है: नई बेसिक सैलरी बराबर पुरानी बेसिक सैलरी गुणा fitment factor। उदाहरण के लिए Level 10 की शुरुआती बेसिक ₹56,100 लेते हैं। अगर fitment 1.92 रहा तो नई बेसिक करीब ₹1,07,712 होगी। अगर fitment 2.28 रहा तो करीब ₹1,27,908 और अगर 2.57 रहा तो करीब ₹1,44,177 तक जा सकती है। ये तीनों अंक सिर्फ scenario हैं, घोषित दर नहीं — इन्हें पक्का मानकर कोई बड़ा खर्च या loan की योजना न बनाएं। ध्यान दें कि DA आमतौर पर नई बेसिक में समाहित करके नई शुरुआत होती है, इसलिए सिर्फ बेसिक के अंक की तुलना पुरानी कुल तनख्वाह से करना गुमराह कर सकता है। असली फायदा तब समझ आएगा जब नए भत्ते, HRA और कटौती की तस्वीर भी सामने होगी। तब तक यह कैलकुलेटर आपको अपने level का बेसिक डालकर तीनों scenario एक साथ देखने की सुविधा देता है, ताकि चर्चाओं और खबरों में आने वाले अंकों को आप अपनी सैलरी पर परख सकें। जैसे ही आधिकारिक fitment घोषित होगा, वही अंक डालकर हिसाब पक्का कर लें।", "howToSteps": [{"step": "Level का बेसिक पे डालें", "description": "अपने level की वर्तमान बेसिक सैलरी भरें, डिफॉल्ट ₹56,100 (Level 10 शुरुआत) है।"}, {"step": "तीन scenario देखें", "description": "Fitment 1.92, 2.28 और 2.57 पर नई बेसिक सैलरी एक साथ दिखेगी।"}, {"step": "अपना fitment भी परखें", "description": "चाहें तो अपना अनुमानित fitment factor डालकर उस पर भी सैलरी देख लें।"}, {"step": "अनुमान समझें", "description": "ये scenario हैं, घोषित दर नहीं — रिपोर्ट के बाद ही पक्का होगा।"}], "faqs": [{"question": "8th Pay का fitment factor कितना होगा?", "answer": "अभी घोषित नहीं हुआ है। इस कैलकुलेटर के 1.92, 2.28 और 2.57 सिर्फ चर्चा में आने वाले scenario हैं, पक्की दर रिपोर्ट के बाद तय होगी।"}, {"question": "Level 10 की सैलरी कितनी हो सकती है?", "answer": "₹56,100 बेसिक पर fitment 2.28 के scenario में नई बेसिक करीब ₹1,27,908 बनती है। यह अनुमान है, घोषणा नहीं।"}, {"question": "DA का क्या होगा नई सैलरी में?", "answer": "आमतौर पर DA नई बेसिक में मिला दिया जाता है और DA नए सिरे से शुरू होता है, इसलिए कुल तनख्वाह की तुलना सावधानी से करें।"}, {"question": "क्या यह कैलकुलेटर पक्की सैलरी बताता है?", "answer": "नहीं। यह सिर्फ scenario तुलना है ताकि आप अलग fitment पर अपनी स्थिति समझ सकें। पक्की सैलरी आधिकारिक घोषणा के बाद ही पता चलेगी।"}], "relatedCalculators": ["8th-pay-commission-calculator", "salary-calculator", "da-arrears-calculator"], "methodology": "नई बेसिक = वर्तमान बेसिक × fitment factor। तीन scenario (1.92, 2.28, 2.57) और एक custom fitment दिखाया जाता है। Fitment अभी घोषित नहीं है।", "primaryKeyword": "8th pay commission level salary kitni hogi", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "da-arrears-january-march-2027-calculator", "name": "DA Arrears January March 2027 Calculator", "seoTitle": "DA Arrears Jan-Mar 2027 Kitna Milega? 63% Se 68% Calculator | MoneyCal", "hinglishTitle": "DA arrears जनवरी से मार्च तक कितना मिलेगा?", "description": "बेसिक पे और एरियर्स के महीने डालकर जानें कि DA 63% से 68% (अनुमान) होने पर जनवरी से घोषणा तक कितना एरियर्स बनता है।", "keywords": ["da arrears calculator 2027", "da 68 percent arrears", "january march da arrears", "mahangai bhatta arrears hindi"], "category": "Salary & Government Calculators", "introduction": "केंद्रीय कर्मचारियों के लिए जनवरी की DA बढ़ोतरी का सबसे बड़ा सवाल यही होता है — घोषणा मार्च या अप्रैल में होगी, तो जनवरी से लेकर घोषणा तक के महीनों का एरियर्स कितना बनता है? अभी DA 63 प्रतिशत चल रहा है। नवंबर 2026 के AICPI-IW index 157.5 के आधार पर जनवरी 2027 से DA करीब 68 प्रतिशत होने का अनुमान है, लेकिन ध्यान रहे यह सिर्फ अनुमान है, सरकारी घोषणा अभी बाकी है और आमतौर पर मार्च-अप्रैल में आती है। घोषणा जब भी हो, बढ़ोतरी जनवरी से लागू मानी जाती है, इसीलिए बीच के महीनों का अंतर एरियर्स के रूप में मिलता है। हिसाब सीधा है: DA में 5 प्रतिशत की बढ़ोतरी का मतलब है हर महीने बेसिक पे का 5 प्रतिशत extra। उदाहरण के लिए अगर बेसिक पे ₹56,100 है, तो महीने का फायदा ₹2,805 बनता है। अगर घोषणा तक तीन महीने का एरियर्स बनता है, तो कुल करीब ₹8,415 एक साथ मिलेगा। बेसिक पे जितना ज़्यादा, एरियर्स उतना ज़्यादा — ₹44,900 बेसिक पर महीने का फायदा ₹2,245 होगा। यह कैलकुलेटर आपको अपना बेसिक पे, पुराना और नया DA प्रतिशत, और एरियर्स के महीने डालकर कुल रकम तुरंत दिखाता है, ताकि घोषणा के दिन अंदाज़ा पहले से साफ रहे। एक बात और: DA बढ़ने से HRA जैसे कुछ भत्ते भी प्रभावित हो सकते हैं और पेंशनर्स को DR में भी उतनी ही बढ़ोतरी मिलती है, लेकिन इस कैलकुलेटर में सिर्फ DA का सीधा अंतर गिना गया है। असली रकम घोषणा के बाद ही पक्की होगी, इसलिए इस अनुमान को तनख्वाह की योजना में पक्का पैसा मानकर खर्च न करें। घोषणा आते ही नया प्रतिशत डालकर हिसाब ताज़ा कर लें।", "howToSteps": [{"step": "बेसिक पे डालें", "description": "अपना महीने का बेसिक पे भरें, डिफॉल्ट ₹56,100 है।"}, {"step": "पुराना और नया DA भरें", "description": "अभी 63% चल रहा है, जनवरी 2027 का अनुमान 68% है — घोषणा के बाद असली प्रतिशत डालें।"}, {"step": "एरियर्स के महीने चुनें", "description": "जनवरी से घोषणा तक जितने महीने का अंतर मिलेगा, वह संख्या डालें।"}, {"step": "कुल एरियर्स देखें", "description": "महीने का फायदा और कुल एरियर्स एक साथ दिखेगा।"}], "faqs": [{"question": "DA जनवरी 2027 में कितना होगा?", "answer": "नवंबर 2026 AICPI-IW 157.5 के आधार पर 63% से बढ़कर करीब 68% होने का अनुमान है। यह अनुमान है, पक्की घोषणा मार्च-अप्रैल 2027 में आने की उम्मीद है।"}, {"question": "एरियर्स जनवरी से क्यों मिलता है?", "answer": "DA बढ़ोतरी जनवरी से लागू मानी जाती है, चाहे घोषणा बाद में हो। इसीलिए बीच के महीनों का अंतर एरियर्स बन जाता है।"}, {"question": "₹56,100 बेसिक पर कितना एरियर्स बनता है?", "answer": "5% बढ़ोतरी पर महीने का फायदा ₹2,805 और तीन महीने का एरियर्स करीब ₹8,415 बनता है।"}, {"question": "पेंशनर्स को भी फायदा मिलेगा?", "answer": "हां, पेंशन पर DR भी उतने ही प्रतिशत बढ़ता है और एरियर्स भी उसी तरह बनता है।"}, {"question": "क्या HRA भी बढ़ेगा?", "answer": "DA के कुछ स्तर पर HRA दरों में बदलाव के नियम हैं, लेकिन इस कैलकुलेटर में सिर्फ DA का सीधा अंतर गिना गया है।"}], "relatedCalculators": ["da-arrears-calculator", "salary-calculator", "8th-pay-commission-calculator"], "methodology": "महीने का फायदा = बेसिक पे × (नया DA% − पुराना DA%) ÷ 100। कुल एरियर्स = महीने का फायदा × एरियर्स के महीने। नया DA 68% अनुमान है, घोषणा बाकी है।", "primaryKeyword": "da arrears january 2027 kitna milega", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "pm-kisan-missed-installments-calculator", "name": "PM Kisan Missed Installments Calculator", "seoTitle": "PM Kisan Missed Installments Calculator 2026 - PM Kisan Ki Chhooti Kiston Ka Kitna Paisa | MoneyCal", "hinglishTitle": "PM Kisan की छूटी किस्तों का कितना पैसा?", "description": "छूटी हुई किस्तों की संख्या और eKYC, land seeding, DBT स्थिति डालकर जानें कि कितनी रकम अटकी है और अगला कदम क्या है।", "keywords": ["pm kisan missed installment", "pm kisan chhooti kist", "pm kisan arrears", "pm kisan ekyc pending", "pm kisan status check"], "category": "Salary & Government Calculators", "introduction": "PM Kisan में किस्त रुकने पर किसानों का पहला सवाल यही होता है कि छूटी हुई किस्तों का कुल कितना पैसा अटका है और वह मिलेगा भी या नहीं। योजना में हर किस्त ₹2,000 की होती है और साल में तीन किस्तों से कुल ₹6,000 मिलते हैं। 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी और 25वीं किस्त की तारीख अभी घोषित नहीं है, इसलिए अगली किस्त की तारीख को लेकर कोई पक्का दावा नहीं किया जा सकता। उदाहरण के लिए यदि आपकी दो किस्तें छूट गई हैं, तो अटकी हुई रकम ₹4,000 बनती है, और तीन किस्तें छूटी हों तो ₹6,000। लेकिन यह रकम अपने आप खाते में आ जाएगी, इसकी गारंटी नहीं है, क्योंकि किस्त रुकने की वजह ठीक करना जरूरी होता है। आमतौर पर वजह eKYC pending होना, land seeding न होना या बैंक खाते का DBT मैपिंग सही न होना होती है। यह कैलकुलेटर छूटी किस्तों की संख्या के साथ आपकी eKYC, land seeding और DBT स्थिति पूछकर बताता है कि रकम कितनी अटकी है और सबसे पहला कदम क्या उठाना है। स्थिति की असली जानकारी pmkisan.gov.in पर beneficiary status में मिलती है, वहां जो कारण दिखे वही ठीक करवाएं। यदि जमीन के अभिलेख में नाम या खसरा संबंधी गड़बड़ी है, तो राज्य के भू-अभिलेख कार्यालय से सुधार करवाना पड़ सकता है। वजह ठीक होने के बाद रुकी किस्तों का भुगतान सरकार के नियम और सत्यापन के अनुसार होता है, इसलिए किसी बिचौलिए को पैसे न दें और स्थिति सिर्फ आधिकारिक पोर्टल पर ही जांचें।", "howToSteps": [{"step": "छूटी किस्तें डालें", "description": "कितनी किस्तें नहीं आईं, वह संख्या भरें, डिफॉल्ट 2 है।"}, {"step": "eKYC स्थिति चुनें", "description": "eKYC पूरा है या pending, यह चुनें।"}, {"step": "Land seeding बताएं", "description": "Land seeding हुई है या नहीं, यह चुनें।"}, {"step": "अटकी रकम और कदम देखें", "description": "कुल अटकी रकम और सबसे पहला सुधार कदम देखें।"}], "faqs": [{"question": "छूटी किस्तों का पैसा मिलेगा क्या?", "answer": "वजह ठीक होने और सत्यापन के बाद भुगतान सरकार के नियमों से होता है, गारंटी नहीं है। पहले beneficiary status में कारण देखें।"}, {"question": "25वीं किस्त कब आएगी?", "answer": "25वीं किस्त की तारीख अभी घोषित नहीं है। 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी।"}, {"question": "किस्त रुकने की आम वजह क्या है?", "answer": "eKYC pending, land seeding न होना और बैंक DBT मैपिंग की गड़बड़ी आम वजहें हैं।"}, {"question": "स्थिति कहां जांचें?", "answer": "pmkisan.gov.in पर beneficiary status में अपनी स्थिति और रुकने का कारण देखें।"}], "relatedCalculators": ["pm-kisan-eligibility-checker-calculator", "salary-calculator", "epf-calculator"], "methodology": "अटकी रकम = छूटी किस्तें × ₹2,000। तैयारी जांच eKYC, land seeding और DBT मैपिंग की स्थिति पर आधारित है। भुगतान की गारंटी नहीं है।", "primaryKeyword": "pm kisan ki chhooti kiston ka kitna paisa", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "eighth-pay-arrears-months-calculator", "name": "Eighth Pay Arrears Months Calculator", "seoTitle": "8th Pay Arrears Calculator 2026 - 8th Pay Arrears Kitne Mahine Ka Banega | MoneyCal", "hinglishTitle": "8th Pay arrears कितने महीने का बनेगा?", "description": "Basic Pay, fitment परिदृश्य और देरी के महीने डालकर 8th Pay Commission लागू होने पर संभावित एरियर का estimate जानें।", "keywords": ["8th pay commission arrears", "eighth pay arrears calculator", "fitment factor arrears", "8th cpc salary arrears", "aathva vetan aayog arrears"], "category": "Salary & Government Calculators", "introduction": "आठवें वेतन आयोग को लेकर कर्मचारियों का सबसे बड़ा सवाल यही है कि जब नई सैलरी लागू होगी तो पीछे के महीनों का एरियर कितना बनेगा। एरियर दो चीजों पर निर्भर करता है, पहला fitment factor से नई Basic कितनी बनेगी और दूसरा लागू होने की तारीख से भुगतान तक कितने महीने की देरी होगी। यहां सबसे जरूरी बात यह है कि fitment factor अभी घोषित नहीं हुआ है, आयोग की रिपोर्ट करीब मई 2027 तक आने की उम्मीद है, इसलिए इस कैलकुलेटर का हर आंकड़ा सिर्फ estimate परिदृश्य है, कोई वादा नहीं। उदाहरण के लिए Basic Pay ₹56,100 हो और मौजूदा DA 63 प्रतिशत हो, जो 1 जुलाई 2026 से लागू है, तो मौजूदा Basic और DA मिलकर ₹91,443 बनता है। यदि fitment 1.83 का परिदृश्य मानें, जो सिर्फ एक चर्चित assumption है, तो नई Basic करीब ₹1,02,663 बनेगी और असली मासिक अंतर करीब ₹11,220 होगा, क्योंकि नई Basic में पुराना DA समा जाता है और DA फिर शून्य से शुरू होता है। यदि भुगतान में 18 महीने की देरी का परिदृश्य हो, तो एरियर करीब ₹2,01,960 बन सकता है। यह कैलकुलेटर आपकी Basic, fitment परिदृश्य और देरी के महीने बदलकर यही हिसाब तुरंत देता है। ध्यान रखें कि HRA, Transport Allowance और NPS कटौती नई Basic पर नए नियमों से तय होंगे, इसलिए असली एरियर इससे ऊपर-नीचे हो सकता है। सरकार लागू तारीख और fitment दोनों घोषित करेगी, तभी पक्का हिसाब बनेगा। तब तक इस आंकड़े को योजना के लिए मोटा अंदाजा ही समझें, खर्च का आधार न बनाएं।", "howToSteps": [{"step": "Basic Pay डालें", "description": "मौजूदा 7th CPC Basic Pay भरें, डिफॉल्ट ₹56,100 है।"}, {"step": "Fitment परिदृश्य चुनें", "description": "Fitment factor डालें, डिफॉल्ट 1.83 सिर्फ assumption है, घोषित नहीं।"}, {"step": "देरी के महीने भरें", "description": "लागू तारीख से भुगतान तक के संभावित महीने डालें।"}, {"step": "एरियर estimate देखें", "description": "मासिक अंतर और कुल एरियर का estimate देखें।"}], "faqs": [{"question": "क्या fitment factor घोषित हो गया है?", "answer": "नहीं, fitment अभी घोषित नहीं है। आयोग की रिपोर्ट करीब मई 2027 तक आने की उम्मीद है, इसलिए हर आंकड़ा estimate है।"}, {"question": "असली बढ़ोतरी Basic+DA से क्यों नापते हैं?", "answer": "नई Basic में मौजूदा DA समा जाता है और DA शून्य से शुरू होता है, इसलिए तुलना मौजूदा Basic+DA से ही सही होती है।"}, {"question": "एरियर के महीने कैसे तय होंगे?", "answer": "सरकार जो लागू तारीख घोषित करेगी और भुगतान जब होगा, उसके बीच के महीने एरियर बनेंगे। यह अभी तय नहीं है।"}, {"question": "क्या HRA और TA भी एरियर में जुड़ेंगे?", "answer": "नई Basic पर भत्तों के नियम सरकार तय करेगी, इसलिए असली एरियर इस estimate से अलग हो सकता है।"}], "relatedCalculators": ["8th-pay-commission-calculator", "da-january-2027-salary-gain-calculator", "da-arrears-calculator"], "methodology": "नई Basic = Basic Pay × fitment परिदृश्य। मासिक अंतर = नई Basic − Basic×(1+63% DA)। एरियर estimate = मासिक अंतर × देरी के महीने। Fitment घोषित नहीं है।", "primaryKeyword": "8th pay arrears kitne mahine ka banega", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "da-january-2027-salary-gain-calculator", "name": "DA January 2027 Salary Gain Calculator", "seoTitle": "DA January 2027 Calculator 2026 - January 2027 Mein DA Se Salary Kitni Badhegi | MoneyCal", "hinglishTitle": "जनवरी 2027 में DA से सैलरी कितनी बढ़ेगी?", "description": "Basic Pay डालकर जानें कि DA 63% से 67% या 68% होने पर मासिक सैलरी कितनी बढ़ेगी और एरियर कितना बनेगा।", "keywords": ["da january 2027", "da hike calculator", "mahangai bhatta january 2027", "da 68 percent salary", "central government da arrears"], "category": "Salary & Government Calculators", "introduction": "केंद्रीय कर्मचारियों के लिए जनवरी 2027 का DA संशोधन सबसे ज्यादा पूछा जाने वाला सवाल है, क्योंकि DA सीधे Basic Pay पर गिना जाता है और हर एक प्रतिशत का अंतर सैलरी में साफ दिखता है। इस समय DA 63 प्रतिशत लागू है, जो 1 जुलाई 2026 से प्रभावी है, और जनवरी 2027 में इसके 67 या 68 प्रतिशत तक जाने की चर्चा है, लेकिन यह अभी सिर्फ estimate है, आधिकारिक घोषणा नहीं हुई है। नवंबर 2026 का CPI-IW आंकड़ा आज 31 दिसंबर 2026 को आना है और दिसंबर का आंकड़ा 29 जनवरी 2027 को आएगा, उसके बाद ही सरकार असली प्रतिशत घोषित करेगी। उदाहरण के लिए यदि आपकी Basic Pay ₹56,100 है, तो 63 प्रतिशत DA पर मासिक DA ₹35,343 बनता है। DA 68 प्रतिशत के परिदृश्य में यह ₹38,148 हो जाएगा, यानी हर महीने ₹2,805 की बढ़ोतरी, और यदि भुगतान तीन महीने देर से हो तो एरियर करीब ₹8,415 बनेगा। यदि DA 67 प्रतिशत ही बने, तो मासिक बढ़ोतरी ₹2,244 रहेगी, इसलिए दोनों परिदृश्य साथ देखना जरूरी है। यह कैलकुलेटर आपकी Basic Pay पर दोनों संभावनाएं और एरियर के महीने डालकर पूरा हिसाब देता है। ध्यान रखें कि DA बढ़ने से Transport Allowance जैसे DA से जुड़े भत्ते भी बढ़ते हैं और NPS कटौती भी बदल सकती है, इसलिए हाथ में आने वाली रकम का अंतिम हिसाब सैलरी स्लिप से ही पक्का होगा। जब तक सरकार का आदेश न आए, 68 प्रतिशत को पक्का मानकर खर्च की योजना न बनाएं। आदेश आते ही यही कैलकुलेटर असली प्रतिशत डालकर सही आंकड़ा दे देगा।", "howToSteps": [{"step": "Basic Pay डालें", "description": "सैलरी स्लिप की Basic Pay भरें, डिफॉल्ट ₹56,100 है।"}, {"step": "मौजूदा DA देखें", "description": "मौजूदा DA 63% है, जो 1 जुलाई 2026 से लागू है।"}, {"step": "संभावित DA चुनें", "description": "67% या 68% का estimate परिदृश्य डालें।"}, {"step": "एरियर महीने भरें", "description": "भुगतान में देरी के महीने डालकर मासिक बढ़ोतरी और एरियर देखें।"}], "faqs": [{"question": "क्या DA 68% पक्का हो गया है?", "answer": "नहीं, 68% अभी सिर्फ estimate है। नवंबर CPI-IW आज 31 दिसंबर 2026 को और दिसंबर का आंकड़ा 29 जनवरी 2027 को आएगा, घोषणा उसके बाद होगी।"}, {"question": "मौजूदा DA कितना है?", "answer": "मौजूदा DA 63% है, जो 1 जुलाई 2026 से लागू है।"}, {"question": "एरियर कैसे बनता है?", "answer": "नई दर पिछली तारीख से लागू होती है और भुगतान बाद में होता है, बीच के महीनों का अंतर एरियर बनता है।"}, {"question": "क्या सिर्फ DA बढ़ेगा?", "answer": "DA से जुड़े भत्ते जैसे Transport Allowance भी बढ़ सकते हैं और NPS कटौती बदल सकती है, अंतिम हिसाब सैलरी स्लिप से पक्का होगा।"}], "relatedCalculators": ["da-arrears-calculator", "salary-calculator", "eighth-pay-arrears-months-calculator"], "methodology": "मासिक बढ़ोतरी = Basic Pay × (नया DA% − 63%)/100। एरियर = मासिक बढ़ोतरी × एरियर के महीने। 67% और 68% दोनों estimate परिदृश्य हैं, घोषित नहीं।", "primaryKeyword": "january 2027 mein da se salary kitni badhegi", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "pm-kisan-eligibility-checker-calculator", "name": "PM Kisan Eligibility Checker Calculator", "seoTitle": "PM Kisan Eligibility Checker 2026 - PM Kisan Ke Liye Patra Hain Ya Nahi | MoneyCal", "hinglishTitle": "PM Kisan के लिए पात्र हैं या नहीं?", "description": "जमीन, बहिष्करण श्रेणी, eKYC और land seeding की स्थिति चुनकर जानें कि आप PM Kisan के लिए पात्र हैं या नहीं और अगला कदम क्या है।", "keywords": ["pm kisan eligibility checker", "pm kisan ke liye patra hain ya nahi", "pm kisan exclusion criteria", "pm kisan ekyc land seeding", "pm kisan eligibility hindi"], "category": "Salary & Government Calculators", "introduction": "PM Kisan सम्मान निधि हर किसान के लिए नहीं है — यह उन भूमिधारी किसान परिवारों के लिए है जिनके नाम खेती योग्य जमीन दर्ज है, और कुछ श्रेणियां स्पष्ट रूप से बाहर रखी गई हैं। संस्थागत भूमिधारक, आयकर देने वाले, सरकारी कर्मचारी, ₹10,000 या उससे अधिक मासिक पेंशन पाने वाले पेंशनभोगी और डॉक्टर-वकील जैसे पेशेवर इस योजना से बाहर हैं। पात्रता के बाद भी किस्त तभी आती है जब eKYC पूरा हो, land seeding हो चुकी हो और बैंक खाता DBT के लिए मैप हो। 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी और 25वीं किस्त की तारीख अभी घोषित नहीं है, इसलिए पात्रता की जांच अभी कर लेना सबसे सही कदम है।\n\nउदाहरण देखिए। मान लीजिए जमीन आपके नाम है, आप किसी बहिष्करण श्रेणी में नहीं आते, लेकिन eKYC pending है। ऐसे में आप पात्र तो हैं, पर किस्त रुकी रहेगी — अगला कदम eKYC पूरा करना है। वहीं अगर परिवार का कोई सदस्य आयकरदाता या सरकारी कर्मचारी है, तो जमीन होने के बावजूद परिवार बहिष्करण में आ सकता है। यह चेकर चार सवालों — जमीन अपने नाम है या नहीं, बहिष्करण श्रेणी, eKYC और land seeding — के जवाब से पात्रता का निष्कर्ष और अगला कदम बताता है।\n\nयाद रखें, यह प्रारंभिक जांच है, अंतिम फैसला नहीं। असली स्थिति pmkisan.gov.in पर beneficiary status और राज्य के भू-अभिलेख सत्यापन से तय होती है। जानकारी गलत देने पर राशि वसूली भी हो सकती है, इसलिए हर सवाल का सही जवाब चुनें और संदेह हो तो स्थानीय कृषि कार्यालय से पुष्टि करें।", "howToSteps": [{"description": "खेती योग्य जमीन परिवार के नाम दर्ज है या नहीं, यह चुनें।", "step": "जमीन की स्थिति चुनें"}, {"description": "सरकारी नौकरी, आयकर, ₹10,000+ पेंशन या पेशेवर श्रेणी लागू है या नहीं, चुनें।", "step": "बहिष्करण श्रेणी जांचें"}, {"description": "eKYC पूरा है या pending, यह बताएं।", "step": "eKYC स्थिति चुनें"}, {"description": "land seeding की स्थिति चुनते ही पात्रता और अगला कदम दिखेगा।", "step": "land seeding चुनकर निष्कर्ष देखें"}], "faqs": [{"answer": "वे भूमिधारी किसान परिवार जिनके नाम खेती योग्य जमीन दर्ज है और जो किसी बहिष्करण श्रेणी में नहीं आते। किस्त के लिए eKYC, land seeding और DBT मैपिंग भी जरूरी है।", "question": "PM Kisan के लिए कौन पात्र है?"}, {"answer": "संस्थागत भूमिधारक, आयकरदाता, सरकारी कर्मचारी, ₹10,000 या अधिक मासिक पेंशन वाले पेंशनभोगी और पंजीकृत पेशेवर बहिष्करण में हैं।", "question": "कौन-सी श्रेणियां योजना से बाहर हैं?"}, {"answer": "आमतौर पर eKYC pending, land seeding अधूरी या बैंक DBT मैपिंग की समस्या कारण होती है। pmkisan.gov.in पर beneficiary status में कारण देखें।", "question": "पात्र हूं फिर भी किस्त क्यों नहीं आई?"}, {"answer": "नहीं, यह प्रारंभिक जांच है। अंतिम पात्रता पोर्टल के सत्यापन और राज्य भू-अभिलेख से तय होती है।", "question": "क्या यह चेकर अंतिम फैसला देता है?"}], "relatedCalculators": ["salary-calculator", "epf-calculator", "pension-calculator"], "methodology": "निष्कर्ष नियम-आधारित है: जमीन न हो या बहिष्करण श्रेणी लागू हो तो अपात्र; पात्र होने पर eKYC या land seeding pending हो तो किस्त रुकी हुई मानी जाती है और वही अगला कदम बताया जाता है। अंतिम सत्यापन pmkisan.gov.in पर होता है।", "primaryKeyword": "pm kisan ke liye patra hain ya nahi", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "da-cpi-threshold-calculator", "name": "DA CPI Threshold Calculator", "seoTitle": "DA CPI Threshold Calculator 2026 - DA 68 Percent Ke Liye CPI Kitna | MoneyCal", "hinglishTitle": "DA 68% के लिए CPI कितना चाहिए?", "description": "अब तक का औसत CPI-IW, बचे महीने और लक्ष्य औसत डालकर जानें कि DA 68% के लिए आगे CPI कितना आना चाहिए।", "keywords": ["da 68 percent cpi threshold", "da ke liye cpi kitna chahiye", "cpi iw november 2026 da", "da calculation 12 month average", "january 2027 da estimate"], "category": "Salary & Government Calculators", "introduction": "DA का प्रतिशत किसी घोषणा से नहीं, CPI-IW के 12 महीनों के औसत से बनता है। हर महीने Labour Bureau औद्योगिक श्रमिकों का उपभोक्ता मूल्य सूचकांक जारी करता है और उसी औसत के आधार पर जनवरी व जुलाई में DA संशोधित होता है। जुलाई 2026 से DA 63% लागू है। जनवरी 2027 के संशोधन के लिए नवंबर 2026 का CPI-IW आंकड़ा निर्णायक है, जो 31 दिसंबर 2026 को आना है। MoneyCal के हिसाब से 68% DA के लिए 12 महीने का औसत सूचकांक (2016 आधार) करीब 155.67 तक पहुंचना चाहिए — यह सीमा-आधारित अनुमान है, आधिकारिक घोषणा नहीं।\n\nउदाहरण से समझिए कि यह कैलकुलेटर क्या करता है। मान लीजिए पहले 11 महीनों का औसत CPI 155.0 रहा और एक महीना बाकी है। लक्ष्य औसत 155.67 पाने के लिए 12 महीनों का कुल योग 1,868.04 चाहिए। पहले 11 महीनों का योग 1,705 बनता है, इसलिए अंतिम महीने का CPI करीब 163.04 आना होगा। अगर असली आंकड़ा इससे कम आया तो औसत लक्ष्य से नीचे रहेगा और DA 68% से कम बन सकता है। यही आवश्यक मासिक CPI यह कैलकुलेटर आपके डाले औसत, बचे महीनों और लक्ष्य औसत से निकालता है।\n\nध्यान रखें, यह सरल सीमा-हिसाब है। असली DA सरकार CPI-IW श्रृंखला और लागू सूत्र से निकालकर आदेश जारी करती है, जिसमें पूर्णांकन के नियम भी होते हैं। 31 दिसंबर 2026 को नवंबर का आंकड़ा आते ही तस्वीर काफी साफ हो जाएगी, लेकिन अंतिम प्रतिशत आदेश से ही पक्का होगा।", "howToSteps": [{"description": "बीते महीनों का औसत CPI-IW (2016 आधार) भरें।", "step": "अब तक का औसत CPI डालें"}, {"description": "12 महीने की अवधि में कितने महीने का आंकड़ा बाकी है, वह डालें।", "step": "बचे महीने भरें"}, {"description": "68% DA के लिए लक्ष्य औसत 155.67 डिफॉल्ट रखा है।", "step": "लक्ष्य औसत जांचें"}, {"description": "बचे महीनों में हर महीने औसतन कितना CPI चाहिए, वह दिखेगा।", "step": "आवश्यक CPI देखें"}], "faqs": [{"answer": "CPI-IW के 12 महीनों के औसत के आधार पर DA गिना जाता है और जनवरी व जुलाई में संशोधित होता है। अंतिम प्रतिशत सरकार के आदेश से घोषित होता है।", "question": "DA का प्रतिशत कैसे तय होता है?"}, {"answer": "नवंबर 2026 का CPI-IW आंकड़ा, जो 31 दिसंबर 2026 को आना है। उसी से 12 महीने का औसत पूरा होगा।", "question": "जनवरी 2027 के DA के लिए कौन-सा आंकड़ा बाकी है?"}, {"answer": "नहीं। 68% के लिए औसत सूचकांक करीब 155.67 चाहिए, जो अनुमानित सीमा है। असली आंकड़ा और आदेश आने पर ही प्रतिशत पक्का होगा।", "question": "क्या DA 68% होना तय है?"}, {"answer": "जुलाई 2026 से DA 63% लागू है। अगला संशोधन जनवरी 2027 से प्रभावी होगा।", "question": "मौजूदा DA कितना है?"}], "relatedCalculators": ["da-arrears-calculator", "inflation-calculator", "salary-calculator"], "methodology": "आवश्यक कुल योग = लक्ष्य औसत × 12। बीते महीनों का योग = अब तक का औसत × (12 − बचे महीने)। आवश्यक मासिक CPI = (आवश्यक कुल योग − बीते महीनों का योग) / बचे महीने। लक्ष्य औसत 155.67 अनुमानित सीमा है।", "primaryKeyword": "da 68 percent ke liye cpi kitna chahiye", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "pm-kisan-25vi-kist-amount-calculator", "name": "PM Kisan 25vi Kist Amount Calculator", "seoTitle": "PM Kisan 25vi Kist Amount Calculator 2026 - 25vi Kist Mein Kitna Paisa | MoneyCal", "hinglishTitle": "25वीं किस्त में कितना पैसा मिलेगा?", "description": "मिली हुई किस्तों की संख्या डालकर जानें कि 25वीं किस्त में कितना मिलेगा, अब तक कुल कितना मिला और सालाना लाभ कितना है।", "keywords": ["pm kisan 25vi kist amount", "25vi kist mein kitna paisa milega", "pm kisan installment 2000", "pm kisan total benefit calculator", "pm kisan 25th installment date"], "category": "Salary & Government Calculators", "introduction": "PM Kisan सम्मान निधि में पात्र किसान परिवार को साल में ₹6,000 मिलते हैं, जो ₹2,000 की तीन किस्तों में सीधे बैंक खाते में आते हैं। 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी। 25वीं किस्त की तारीख अभी घोषित नहीं है — इसकी अवधि दिसंबर 2026 से मार्च 2027 के बीच की है, इसलिए किसी तय तारीख का दावा करने वाली खबरों पर भरोसा न करें। रकम की बात करें तो मौजूदा नियमों में 25वीं किस्त भी ₹2,000 की ही होगी, जब तक सरकार राशि बढ़ाने की आधिकारिक घोषणा न करे। समय-समय पर किस्त ₹3,000 करने की चर्चाएं होती हैं, लेकिन 30 दिसंबर 2026 तक ऐसी कोई घोषणा नहीं हुई है।\n\nउदाहरण से हिसाब समझिए। अगर आपको अब तक 24 किस्तें मिल चुकी हैं तो कुल प्राप्त राशि 24 × ₹2,000 = ₹48,000 हुई। 25वीं किस्त के ₹2,000 जुड़ने पर कुल ₹50,000 हो जाएगा। सालाना लाभ ₹6,000 ही रहता है। अगर कभी किस्त बढ़कर ₹3,000 हो जाए — जो अभी सिर्फ परिदृश्य है — तो सालाना लाभ ₹9,000 होगा। यह कैलकुलेटर आपकी मिली किस्तों, प्रति किस्त रकम और संभावित बढ़ी रकम के आधार पर यही तीनों आंकड़े निकालता है।\n\nकिस्त खाते में आए, इसके लिए eKYC, land seeding और बैंक खाते की DBT मैपिंग सही होना जरूरी है। इनमें से कुछ भी pending हो तो किस्त रुक सकती है। अपनी स्थिति pmkisan.gov.in पर beneficiary status में जांचते रहें और तारीख की आधिकारिक घोषणा का इंतजार करें।", "howToSteps": [{"description": "अब तक कितनी किस्तें खाते में आई हैं, वह संख्या भरें, डिफॉल्ट 24 है।", "step": "मिली किस्तें डालें"}, {"description": "मौजूदा रकम ₹2,000 डिफॉल्ट है, यही 25वीं किस्त की अपेक्षित रकम है।", "step": "प्रति किस्त रकम जांचें"}, {"description": "अगर किस्त बढ़े तो कितनी हो सकती है, वह परिदृश्य रकम भरें, डिफॉल्ट ₹3,000 है।", "step": "परिदृश्य रकम डालें"}, {"description": "अब तक मिला कुल, 25वीं किस्त समेत कुल और सालाना लाभ दिखेगा।", "step": "कुल लाभ देखें"}], "faqs": [{"answer": "मौजूदा नियमों में ₹2,000 मिलेंगे। राशि बढ़ाने की कोई आधिकारिक घोषणा 30 दिसंबर 2026 तक नहीं हुई है।", "question": "25वीं किस्त में कितने रुपये मिलेंगे?"}, {"answer": "तारीख घोषित नहीं है। किस्त की अवधि दिसंबर 2026 से मार्च 2027 है; 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई थी।", "question": "25वीं किस्त कब आएगी?"}, {"answer": "यह सिर्फ चर्चा और परिदृश्य है, आधिकारिक घोषणा नहीं। कैलकुलेटर में यह विकल्प सिर्फ संभावित हिसाब देखने के लिए है।", "question": "क्या किस्त ₹3,000 होने वाली है?"}, {"answer": "pmkisan.gov.in पर beneficiary status में eKYC, land seeding और DBT मैपिंग की स्थिति देखें। जो pending हो, उसे पूरा करें।", "question": "किस्त रुक जाए तो क्या करें?"}], "relatedCalculators": ["salary-calculator", "epf-calculator", "gst-calculator"], "methodology": "अब तक मिला कुल = मिली किस्तें × प्रति किस्त रकम। 25वीं समेत कुल = (मिली किस्तें + 1) × प्रति किस्त रकम। सालाना लाभ = प्रति किस्त रकम × 3। परिदृश्य सालाना = परिदृश्य रकम × 3।", "primaryKeyword": "pm kisan 25vi kist mein kitna paisa milega", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "eighth-pay-fitment-scenario-calculator", "name": "8th Pay Fitment Scenario Calculator", "seoTitle": "8th Pay Fitment Scenario Calculator 2026 - Fitment 1.83 Ya 2.86 Salary | MoneyCal", "hinglishTitle": "Fitment 1.83 या 2.86, सैलरी कितनी?", "description": "अपना Basic Pay डालकर 1.83, 2.28 और 2.86 फिटमेंट परिदृश्यों में नई Basic और असली बढ़ोतरी की तुलना करें।", "keywords": ["8th pay fitment factor 1.83 2.86", "fitment scenario calculator", "8th pay commission salary estimate", "nc jcm fitment demand 3.83", "new basic pay calculator 8th cpc"], "category": "Salary & Government Calculators", "introduction": "8वें वेतन आयोग की चर्चा में सबसे ज्यादा उछलने वाला आंकड़ा फिटमेंट फैक्टर है, लेकिन यहां एक जरूरी बात साफ समझ लें — अभी कोई भी फिटमेंट आधिकारिक नहीं है। 1.83 का आंकड़ा Axis और JPMorgan जैसे विश्लेषकों का अनुमान है, 2.28 और 2.86 MOFSL के परिदृश्य हैं, जबकि कर्मचारी पक्ष NC-JCM की मांग 3.83 तक की रही है। सरकार की तरफ से न फिटमेंट घोषित हुआ है, न आयोग की सिफारिशें आई हैं। इसलिए इन आंकड़ों को वादा नहीं, सिर्फ परिदृश्य समझकर हिसाब लगाना चाहिए। यह कैलकुलेटर ठीक यही करता है — तीनों परिदृश्यों में नई Basic और मौजूदा Basic+DA से असली बढ़ोतरी एक साथ दिखाता है।\n\nउदाहरण देखिए। Basic Pay ₹56,100 और मौजूदा DA 63% हो तो Basic+DA ₹91,443 बनता है। फिटमेंट 1.83 पर नई Basic ₹1,02,663 होगी, यानी Basic+DA से असली बढ़ोतरी करीब ₹11,220 या 12.3%। फिटमेंट 2.28 पर नई Basic ₹1,27,908 और बढ़ोतरी करीब ₹36,465 होगी, जबकि 2.86 पर नई Basic ₹1,60,446 तक जाएगी। ध्यान दें, नई Basic में DA समा जाता है और उसके बाद DA फिर शून्य से शुरू होता है — इसलिए सिर्फ फिटमेंट गुणा देखकर खुश होना भ्रामक है, असली तुलना Basic+DA से ही होती है।\n\nHRA, TA और अन्य भत्ते नई Basic पर अलग नियमों से तय होंगे, और NPS कटौती भी बढ़ेगी। आयोग की रिपोर्ट और सरकार के फैसले के बाद ही असली तस्वीर बनेगी। तब तक इस कैलकुलेटर से अलग-अलग परिदृश्य समझें और किसी एक आंकड़े पर वित्तीय योजना न बनाएं।", "howToSteps": [{"description": "मौजूदा 7th CPC Basic Pay भरें, डिफॉल्ट ₹56,100 है।", "step": "Basic Pay डालें"}, {"description": "अभी लागू DA 63% डिफॉल्ट है, ताकि असली बढ़ोतरी Basic+DA से नापी जा सके।", "step": "मौजूदा DA भरें"}, {"description": "1.83, 2.28 और 2.86 फिटमेंट पर नई Basic एक साथ दिखेगी।", "step": "तीनों परिदृश्य देखें"}, {"description": "हर परिदृश्य में Basic+DA से ऊपर की वास्तविक वृद्धि रुपये और प्रतिशत में देखें।", "step": "असली बढ़ोतरी जांचें"}], "faqs": [{"answer": "नहीं। 1.83 Axis/JPMorgan जैसे विश्लेषकों का अनुमान है, 2.28 और 2.86 MOFSL के परिदृश्य हैं और NC-JCM की मांग 3.83 है। आधिकारिक घोषणा अभी नहीं हुई है।", "question": "क्या फिटमेंट 1.83 तय हो गया है?"}, {"answer": "क्योंकि नई Basic में मौजूदा DA समा जाता है और DA फिर शून्य से शुरू होता है। सिर्फ फिटमेंट से गुणा करने पर बढ़ोतरी जरूरत से ज्यादा दिखती है।", "question": "असली बढ़ोतरी Basic+DA से क्यों नापें?"}, {"answer": "भत्ते नई Basic पर आयोग और सरकार के नए नियमों से तय होंगे। अभी उनके प्रतिशत पक्के नहीं हैं, इसलिए यह कैलकुलेटर सिर्फ Basic की तुलना करता है।", "question": "नई सैलरी में HRA और TA कैसे जुड़ेंगे?"}, {"answer": "आयोग की सिफारिशें और सरकार का फैसला आने के बाद ही तारीख और रकम पक्की होगी। तब तक सभी आंकड़े परिदृश्य हैं।", "question": "8th CPC लागू कब होगा?"}], "relatedCalculators": ["8th-pay-commission-calculator", "da-arrears-calculator", "ctc-calculator"], "methodology": "नई Basic = मौजूदा Basic × फिटमेंट (1.83 / 2.28 / 2.86)। मौजूदा Basic+DA = Basic × (1 + DA%/100), DA डिफॉल्ट 63%। असली बढ़ोतरी = नई Basic − (Basic+DA)। सभी परिदृश्य अनुमान हैं, आधिकारिक नहीं।", "primaryKeyword": "fitment 1.83 ya 2.86 salary kitni", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "transport-allowance-da-calculator", "name": "Transport Allowance DA Calculator", "seoTitle": "Transport Allowance DA Calculator 2026 - DA Badha To TA Kitna | MoneyCal", "hinglishTitle": "DA बढ़ा तो Transport Allowance कितना?", "description": "अपना मूल Transport Allowance और मौजूदा व संभावित DA प्रतिशत डालकर जानें कि DA बढ़ने पर TA कितना बढ़ेगा।", "keywords": ["transport allowance da calculator", "da badha to transport allowance kitna", "tpta da linked", "transport allowance 63 percent da", "central government transport allowance"], "category": "Salary & Government Calculators", "introduction": "केंद्र सरकार के कर्मचारियों की सैलरी स्लिप में Transport Allowance (TPTA) एक ऐसी मद है जो DA से सीधे जुड़ी होती है। नियम यह है कि ट्रांसपोर्ट अलाउंस की मूल दर पर उसी दर से DA मिलता है जो उस समय लागू हो। इसलिए जब भी महंगाई भत्ता बढ़ता है, TA अपने आप बढ़ जाता है — कई कर्मचारी सिर्फ Basic पर DA का हिसाब लगाते हैं और TA वाली बढ़ोतरी छोड़ देते हैं। जुलाई 2026 से DA 63% लागू है और अगला संशोधन जनवरी 2027 से होना है, जिसका प्रतिशत नवंबर 2026 के CPI-IW आंकड़े पर निर्भर है; यह आंकड़ा 31 दिसंबर 2026 को आना है। 68% सिर्फ एक अनुमान है, आधिकारिक घोषणा नहीं।\n\nउदाहरण देखिए। मान लीजिए आपकी मूल TA दर ₹3,600 है। 63% DA पर कुल TA ₹3,600 × 1.63 = ₹5,868 बनता है। अगर DA बढ़कर 68% हो जाए तो TA ₹3,600 × 1.68 = ₹6,048 होगा, यानी हर महीने ₹180 अतिरिक्त और साल भर में ₹2,160। यही हिसाब यह कैलकुलेटर आपकी मूल दर और दोनों DA प्रतिशतों के आधार पर निकालता है। मूल दर शहर की श्रेणी और पे लेवल के हिसाब से तय होती है, इसलिए अपनी स्लिप की दर ही डालें।\n\nदो बातें ध्यान रखें। पहला, यह अनुमानित हिसाब है — असली भुगतान सरकार के DA आदेश और आपके कार्यालय की गणना से तय होगा। दूसरा, DA का प्रतिशत घोषित होने के बाद ही TA का नया आंकड़ा पक्का होगा; तब तक 68% जैसे आंकड़े सिर्फ परिदृश्य समझें। दिव्यांग कर्मचारियों के लिए TA की दर दोगुनी होती है, इसलिए उनकी बढ़ोतरी भी उसी अनुपात में ज्यादा होगी।", "howToSteps": [{"description": "सैलरी स्लिप में दर्ज Transport Allowance की मूल दर भरें, डिफॉल्ट ₹3,600 है।", "step": "मूल TA दर डालें"}, {"description": "अभी लागू DA 63% डिफॉल्ट रखा है, जरूरत हो तो बदलें।", "step": "मौजूदा DA भरें"}, {"description": "जिस प्रतिशत का अनुमान लगाना है वह भरें, डिफॉल्ट 68% परिदृश्य है।", "step": "संभावित नया DA डालें"}, {"description": "मासिक और सालाना TA वृद्धि तुरंत दिखेगी।", "step": "बढ़ोतरी देखें"}], "faqs": [{"answer": "TA की मूल दर पर लागू DA दर से महंगाई भत्ता मिलता है। इसलिए DA बढ़ते ही कुल TA भी उसी अनुपात में बढ़ जाता है।", "question": "Transport Allowance DA से कैसे जुड़ा है?"}, {"answer": "जुलाई 2026 से DA 63% लागू है। अगला संशोधन जनवरी 2027 से होना है और प्रतिशत नवंबर 2026 के CPI-IW आंकड़े (31 दिसंबर 2026 को अपेक्षित) पर निर्भर है।", "question": "मौजूदा DA कितना है और अगला कब बदलेगा?"}, {"answer": "नहीं, 68% सिर्फ अनुमान है। आधिकारिक प्रतिशत CPI-IW आंकड़े और सरकार के आदेश के बाद ही पक्का होगा।", "question": "क्या DA 68% होना तय है?"}, {"answer": "आपकी सैलरी स्लिप में Transport Allowance की मूल दर दर्ज होती है। यह शहर की श्रेणी और पे लेवल के हिसाब से तय होती है।", "question": "मूल TA दर कहां से पता चलेगी?"}], "relatedCalculators": ["da-arrears-calculator", "salary-calculator", "ctc-calculator"], "methodology": "कुल TA = मूल TA दर × (1 + DA%/100)। मासिक वृद्धि = मूल दर × (नया DA% − मौजूदा DA%)/100। सालाना वृद्धि = मासिक वृद्धि × 12। यह अनुमानित हिसाब है।", "primaryKeyword": "da badha to transport allowance kitna hoga", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "da-salary-increment-calculator", "name": "DA Salary Increment Calculator", "seoTitle": "DA Salary Increment Calculator - DA Badhne Se Salary Kitni Badhegi | MoneyCal", "hinglishTitle": "DA बढ़ने से सैलरी कितनी बढ़ेगी? हिसाब", "description": "Basic Pay और DA में संभावित बढ़ोतरी के प्रतिशत से मासिक व सालाना वेतन वृद्धि निकालें — 58% से आगे के परिदृश्य के साथ।", "keywords": ["da badhne se salary kitni badhegi", "da increment calculator hindi", "mahangai bhatta salary increase", "da hike salary calculator", "58 percent da salary"], "category": "Salary & Government Calculators", "introduction": "DA बढ़ने की खबर आते ही हर कर्मचारी यही गिनता है कि सैलरी कितनी बढ़ेगी। गणना Basic Pay पर होती है: जितने प्रतिशत अंक DA बढ़ेगा, मासिक वृद्धि = Basic × बढ़ोतरी%। 29 दिसंबर 2026 की स्थिति में DA 58% है और अगला DA जनवरी 2026 से CPI-IW के नवंबर आंकड़े (31 दिसंबर को जारी) के आधार पर तय होगा — इसलिए यहां प्रतिशत आपका परिदृश्य है, घोषणा नहीं।\n\nउदाहरण: Basic ₹44,900 पर 3 प्रतिशत अंक की बढ़ोतरी से मासिक DA ₹1,347 बढ़ेगा, सालाना ₹16,164। साथ में ध्यान रहे कि DA बढ़ने से HRA कुछ मामलों में और NPS अंशदान भी बदलता है, क्योंकि NPS Basic+DA पर कटता है — यानी gross वृद्धि का एक हिस्सा NPS में जाएगा और भविष्य की पेंशन संपत्ति बढ़ाएगा। ट्रांसपोर्ट अलाउंस पर भी DA जुड़ता है, इसलिए असली वृद्धि सिर्फ Basic के हिसाब से कुछ ज्यादा हो सकती है।\n\nयह कैलकुलेटर शुद्ध DA वृद्धि दिखाता है ताकि आप ऐलान वाले दिन अपने वेतन पर्ची से तुरंत मिलान कर सकें। पेंशनभोगियों के लिए यही हिसाब मूल पेंशन पर DR के रूप में लागू होता है।", "howToSteps": [{"step": "Basic Pay डालें", "description": "पर्ची का मूल वेतन भरें।"}, {"step": "मौजूदा DA जांचें", "description": "अभी 58% है, डिफॉल्ट वही है।"}, {"step": "बढ़ोतरी के अंक डालें", "description": "जितने प्रतिशत अंक बढ़ने की चर्चा है, वह भरें — जैसे 3।"}, {"step": "मासिक-सालाना वृद्धि देखें", "description": "Gross वृद्धि और NPS में जाने वाला हिस्सा अलग दिखेगा।"}], "faqs": [{"question": "DA बढ़ने से HRA भी बढ़ता है क्या?", "answer": "HRA Basic के प्रतिशत से मिलता है; DA के तय सीमा पार करने पर कुछ नियमों में HRA दरें संशोधित होती हैं। हर बढ़ोतरी पर HRA अपने आप नहीं बदलता।"}, {"question": "3% DA बढ़ने से ₹44,900 Basic पर कितना बढ़ेगा?", "answer": "मासिक ₹1,347 और सालाना ₹16,164 की gross वृद्धि होगी, NPS कटौती से पहले।"}, {"question": "क्या DA वृद्धि पर टैक्स लगता है?", "answer": "हां, DA वेतन का हिस्सा है और पूरी तरह टैक्सेबल है, आपके स्लैब के हिसाब से।"}, {"question": "पेंशनर्स को भी यही फायदा मिलता है क्या?", "answer": "हां, पेंशनभोगियों को मूल पेंशन पर महंगाई राहत (DR) उसी प्रतिशत से बढ़ती है।"}], "relatedCalculators": ["da-arrears-estimator-calculator", "salary-hike-calculator", "pension-da-dr-increase-calculator"], "methodology": "मासिक वृद्धि = Basic × बढ़ोतरी प्रतिशत अंक ÷ 100। सालाना = मासिक × 12। NPS में अतिरिक्त अंशदान = मासिक वृद्धि का 10%। नया कुल DA = Basic × नया DA%।", "primaryKeyword": "da badhne se salary kitni badhegi", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "eighth-pay-commission-inhand-salary-calculator", "name": "8th Pay Commission In-Hand Salary Calculator", "seoTitle": "8th Pay Commission In-Hand Salary Calculator - Fitment Ke Baad Haath Mein Kitna | MoneyCal", "hinglishTitle": "8th Pay में इन-हैंड सैलरी कितनी होगी?", "description": "7th CPC Basic, फिटमेंट फैक्टर, DA और HRA डालकर 8th Pay Commission के बाद की अनुमानित gross और NPS कटौती के बाद इन-हैंड सैलरी निकालें।", "keywords": ["8th pay commission in hand salary", "fitment factor 1.83 salary", "8th cpc salary calculator hindi", "in hand salary after 8th pay", "8th pay commission kitni salary badhegi"], "category": "Salary & Government Calculators", "introduction": "8वें वेतन आयोग (8th CPC) को लेकर सबसे बड़ा सवाल यही है कि नया Basic बनने के बाद हाथ में कितना आएगा। ध्यान रहे कि 29 दिसंबर 2026 की स्थिति में आयोग की सिफारिशें घोषित नहीं हुई हैं। फिटमेंट फैक्टर 1.83 JPMorgan और Axis जैसे विश्लेषकों का अनुमान है, आधिकारिक आंकड़ा नहीं — इसलिए यह कैलकुलेटर उसी को परिदृश्य (scenario) के रूप में इस्तेमाल करता है और आप फैक्टर बदलकर दूसरे परिदृश्य भी देख सकते हैं।\n\nतरीका यह है: नया Basic = मौजूदा Basic × फिटमेंट फैक्टर। मान लीजिए Basic ₹56,100 है और फैक्टर 1.83 लगता है, तो नया Basic करीब ₹1,02,663 होगा। लागू होने के समय DA आमतौर पर नए Basic पर फिर से गिना जाता है और शुरुआत में शून्य या कम रह सकता है, जबकि HRA नए Basic के प्रतिशत के रूप में मिलता है। उदाहरण में DA 0% और HRA 27% मानें तो gross करीब ₹1,30,382 होगा, जिसमें से NPS अंशदान (Basic+DA का 10%) करीब ₹10,266 कटेगा।\n\nइन-हैंड का यह अनुमान आयकर से पहले का है, क्योंकि टैक्स आपकी कुल आय और व्यवस्था (नई/पुरानी) पर निर्भर करता है। असली तस्वीर आयोग की रिपोर्ट, सरकार की मंजूरी और लागू तारीख के बाद ही साफ होगी। तब तक किसी भी फैक्टर को पक्का वादा न समझें — परिदृश्य देखकर बजट की तैयारी करना ही समझदारी है।", "howToSteps": [{"step": "मौजूदा Basic डालें", "description": "7th CPC का वर्तमान मूल वेतन भरें।"}, {"step": "फिटमेंट फैक्टर चुनें", "description": "1.83 विश्लेषक अनुमान है; चाहें तो 1.92 या 2.28 जैसे अन्य परिदृश्य डालें।"}, {"step": "DA और HRA प्रतिशत भरें", "description": "नए ढांचे के लिए संभावित DA और अपने शहर का HRA प्रतिशत डालें।"}, {"step": "इन-हैंड देखें", "description": "Gross, NPS कटौती और अनुमानित इन-हैंड एक साथ जांचें।"}], "faqs": [{"question": "फिटमेंट फैक्टर 1.83 पक्का है क्या?", "answer": "नहीं। यह JPMorgan/Axis जैसे विश्लेषकों का अनुमान है। आधिकारिक फैक्टर 8वें वेतन आयोग की सिफारिश और सरकार की मंजूरी के बाद ही तय होगा।"}, {"question": "8th Pay Commission कब लागू होगा?", "answer": "आयोग का गठन हो चुका है, लेकिन लागू तारीख 29 दिसंबर 2026 तक घोषित नहीं है। परंपरागत रूप से सिफारिशें 1 जनवरी 2026 से लागू मानी जा सकती हैं, पर यह सरकार के निर्णय पर है।"}, {"question": "नया Basic बनने पर DA शून्य हो जाएगा क्या?", "answer": "पिछले आयोगों में नया वेतन ढांचा लागू होने पर DA नए Basic पर नए सिरे से गिना गया था। अंतिम नियम सिफारिशों के बाद ही पता चलेगा।"}, {"question": "इन-हैंड में टैक्स क्यों नहीं घटाया?", "answer": "टैक्स कुल वार्षिक आय, छूटों और चुनी व्यवस्था पर निर्भर है, इसलिए यहां NPS के बाद की रकम दिखाई है और टैक्स अलग से गिनने की सलाह दी है।"}], "relatedCalculators": ["8th-pay-commission-calculator", "da-arrears-estimator-calculator", "ctc-calculator"], "methodology": "नया Basic = मौजूदा Basic × फिटमेंट फैक्टर। Gross = नया Basic × (1 + DA% + HRA%)। NPS कटौती = (नया Basic + DA) का 10%। इन-हैंड (अनुमान) = Gross − NPS, आयकर से पहले। सभी मान परिदृश्य हैं, आधिकारिक नहीं।", "primaryKeyword": "8th pay commission in hand salary", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "da-arrears-estimator-calculator", "name": "DA Arrears Estimator Calculator", "seoTitle": "DA Arrears Calculator 2026 - Mahangai Bhatta Arrear Kitna Milega | MoneyCal", "hinglishTitle": "DA बढ़ा तो एरियर कितना मिलेगा? हिसाब", "description": "Basic Pay, मौजूदा DA 58% और संभावित नए DA प्रतिशत से महीनों का महंगाई भत्ता एरियर निकालें — जनवरी 2026 के DA ऐलान से पहले का अनुमान।", "keywords": ["da arrears calculator", "mahangai bhatta arrear kitna", "da increase arrears hindi", "central govt da arrear", "da 58 percent arrears"], "category": "Salary & Government Calculators", "introduction": "महंगाई भत्ता (DA) जब बढ़ता है तो वह आमतौर पर पिछली तारीख से लागू होता है — जनवरी या जुलाई से — जबकि ऐलान और भुगतान कुछ महीने बाद होता है। बीच के महीनों का अंतर ही एरियर कहलाता है। 29 दिसंबर 2026 की स्थिति में केंद्रीय कर्मचारियों का DA 58% है, जो जुलाई 2025 से लागू है। जनवरी 2026 से लागू होने वाला अगला DA CPI-IW के नवंबर आंकड़े पर निर्भर है, जो 31 दिसंबर 2026 को जारी होना है, इसलिए नया प्रतिशत अभी घोषित नहीं है।\n\nहिसाब सरल है। मान लीजिए आपका Basic Pay ₹56,100 है और DA 58% से बढ़कर 61% होता है, यानी 3 प्रतिशत अंक का अंतर। मासिक अंतर ₹56,100 × 3% = ₹1,683 होगा। अगर ऐलान मार्च में होकर भुगतान अप्रैल में होता है और एरियर जनवरी से मार्च तक 3 महीनों का बनता है, तो कुल एरियर ₹5,049 होगा। यही गणना यह कैलकुलेटर आपके Basic और महीनों के हिसाब से करता है।\n\nध्यान रखें कि प्रतिशत यहां अनुमान के लिए है — असली DA वही होगा जो सरकार CPI-IW के 12 महीनों के औसत से घोषित करेगी। एरियर पर आयकर आपके स्लैब से लगता है और NPS अंशदान भी Basic+DA पर कटता है, इसलिए हाथ में आने वाली रकम कुल एरियर से कुछ कम होगी। पेंशनभोगियों के लिए यही हिसाब DR (महंगाई राहत) पर लागू होता है।", "howToSteps": [{"step": "Basic Pay डालें", "description": "वेतन पर्ची पर लिखा मूल वेतन भरें, भत्ते न जोड़ें।"}, {"step": "मौजूदा DA जांचें", "description": "फिलहाल 58% चल रहा है, वही डिफॉल्ट रखा है।"}, {"step": "संभावित नया DA डालें", "description": "जिस प्रतिशत की चर्चा है वह अनुमान के तौर पर भरें।"}, {"step": "महीने गिनें", "description": "लागू तारीख से भुगतान महीने तक के महीने डालकर एरियर देखें।"}], "faqs": [{"question": "DA एरियर पर टैक्स लगता है क्या?", "answer": "हां, एरियर वेतन आय है और आपके स्लैब से टैक्स लगता है। पिछले वर्षों से जुड़ा एरियर हो तो धारा 89 के तहत राहत का दावा Form 10E से किया जा सकता है।"}, {"question": "जनवरी 2026 का DA कब घोषित होगा?", "answer": "यह CPI-IW के नवंबर 2026 आंकड़े पर निर्भर है जो 31 दिसंबर 2026 को आना है। उसके बाद कैबिनेट मंजूरी से ऐलान होता है, आमतौर पर होली के आसपास।"}, {"question": "क्या एरियर पर NPS भी कटेगा?", "answer": "हां, NPS अंशदान Basic+DA के 10% पर कटता है, इसलिए बढ़े DA के एरियर पर भी आनुपातिक कटौती होगी।"}, {"question": "3% DA बढ़ने से ₹56,100 Basic पर कितना एरियर बनेगा?", "answer": "मासिक अंतर ₹1,683 होगा; 3 महीनों का एरियर ₹5,049 और 6 महीनों का ₹10,098 बनेगा, कटौतियों से पहले।"}], "relatedCalculators": ["da-arrears-calculator", "8th-pay-commission-calculator", "ctc-calculator"], "methodology": "मासिक अंतर = Basic Pay × (नया DA% − मौजूदा DA%) ÷ 100। कुल एरियर = मासिक अंतर × महीने। यह अनुमान है; घोषित DA ही अंतिम होगा।", "primaryKeyword": "da arrears calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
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
      {"id": "joint-home-loan-tax-benefit-calculator", "name": "Joint Home Loan Tax Benefit Calculator", "seoTitle": "Joint Home Loan Tax Benefit Calculator 2026 - Dono Ko 80C + 24(b) Chhoot | MoneyCal", "hinglishTitle": "पति-पत्नी दोनों के नाम होम लोन हो तो टैक्स छूट दोगुनी कैसे मिलेगी? 80C और 24(b) का हिसाब", "description": "जॉइंट होम लोन में दोनों सह-मालिकों को अलग-अलग ₹2 लाख ब्याज और ₹1.5 लाख मूलधन की छूट से कुल कितना टैक्स बचेगा, पुरानी व्यवस्था के हिसाब से निकालें।", "keywords": ["joint home loan tax benefit", "co borrower tax deduction", "section 24b 2 lakh each", "home loan 80c husband wife", "joint home loan calculator hindi"], "category": "Real Estate & Tax Calculators", "introduction": "घर पति-पत्नी या माता-पिता के साथ मिलकर खरीदने का सबसे बड़ा टैक्स फायदा यह है कि होम लोन की छूट हर सह-मालिक को अलग-अलग मिलती है। पुरानी टैक्स व्यवस्था में स्वयं-निवास (self-occupied) घर के लोन ब्याज पर धारा 24(b) के तहत हर व्यक्ति को सालाना ₹2 लाख तक की छूट मिलती है, और मूलधन (principal) की अदायगी धारा 80C की ₹1.5 लाख सीमा के अंदर आती है। यानी दो सह-मालिक मिलकर ब्याज पर ₹4 लाख और मूलधन पर ₹3 लाख तक की छूट का दावा कर सकते हैं — कुल ₹7 लाख तक की कटौती, जो अकेले मालिक को मिलने वाली सीमा से दोगुनी है। यह नियम 28 दिसंबर 2026 की स्थिति में भी लागू है; नई व्यवस्था में स्वयं-निवास घर के ब्याज और मूलधन दोनों पर कोई छूट नहीं मिलती।\n\nलेकिन सिर्फ नाम जोड़ने से छूट नहीं मिलती। तीन शर्तें एक साथ पूरी होनी चाहिए: व्यक्ति घर का सह-मालिक हो (सेल डीड में नाम और हिस्सा), लोन में सह-उधारकर्ता हो, और EMI का अपना हिस्सा सच में अपने पैसे से चुकाता हो। छूट उसी अनुपात में मिलती है जिस अनुपात में मालिकी और अदायगी है, इसलिए डीड का हिस्सा, लोन का हिस्सा और EMI भुगतान का अनुपात एक जैसा रखना सबसे सुरक्षित तरीका है। बैंक का ब्याज प्रमाणपत्र (interest certificate) जिसमें मूलधन और ब्याज अलग-अलग दिखें, दावा करने के लिए जरूरी दस्तावेज है।\n\nएक उदाहरण लें। साल भर में लोन का ब्याज ₹4.6 लाख और मूलधन अदायगी ₹1.8 लाख है, हिस्सा 50:50 है, पति 30% स्लैब में और पत्नी 20% स्लैब में हैं, और दोनों के पास अन्य 80C निवेश ₹60,000-₹60,000 हैं। हर एक का ब्याज हिस्सा ₹2.3 लाख बनता है, लेकिन छूट ₹2 लाख पर रुक जाएगी। मूलधन हिस्सा ₹90,000 है और 80C में बची जगह भी ₹1.5 लाख − ₹60,000 = ₹90,000, इसलिए पूरा मूलधन समा जाएगा। दोनों की कटौती ₹2.9-₹2.9 लाख होगी; सेस समेत पति की बचत ₹90,480 और पत्नी की ₹60,320, कुल ₹1,50,800। अकेले पति के नाम होता तो बचत सिर्फ ₹90,480 रहती — जॉइंट रखने से ₹60,320 अतिरिक्त बचे।\n\nकुछ सीमाएं याद रखें। 80C की ₹1.5 लाख सीमा EPF, PPF, ELSS आदि के साथ साझा है, इसलिए मूलधन का पूरा हिस्सा हमेशा नहीं समाता। कब्जा मिलने के पांच साल के अंदर घर बेचने पर मूलधन की ली गई छूट वापस आय में जुड़ जाती है। निर्माण-पूर्व ब्याज कब्जे वाले साल से पांच बराबर किस्तों में मिलता है। किराए पर दिए घर में ब्याज की कोई ऊपरी सीमा नहीं है, लेकिन अन्य आय से घाटा समायोजन ₹2 लाख तक ही होता है। यह कैलकुलेटर आपके हिस्से, स्लैब और अन्य 80C निवेश डालकर दोनों की अलग-अलग और कुल बचत दिखाता है, ताकि पुरानी व्यवस्था चुनना फायदेमंद है या नहीं, यह फैसला आंकड़ों से हो सके।", "howToSteps": [{"step": "साल का ब्याज और मूलधन डालें", "description": "बैंक के ब्याज प्रमाणपत्र से साल भर का कुल ब्याज और मूलधन अदायगी भरें।"}, {"step": "पहले सह-मालिक का हिस्सा बताएं", "description": "सेल डीड के अनुसार पहले व्यक्ति का प्रतिशत हिस्सा डालें; बाकी दूसरे का माना जाएगा।"}, {"step": "दोनों के टैक्स स्लैब चुनें", "description": "हर व्यक्ति का मार्जिनल स्लैब प्रतिशत डालें, सेस कैलकुलेटर खुद जोड़ेगा।"}, {"step": "अन्य 80C निवेश भरें", "description": "EPF, PPF, ELSS आदि में पहले से किया निवेश डालें ताकि मूलधन के लिए बची जगह सही निकले।"}], "faqs": [{"question": "क्या दोनों पति-पत्नी ₹2-₹2 लाख ब्याज छूट ले सकते हैं?", "answer": "हां, पुरानी व्यवस्था में, अगर दोनों सह-मालिक और सह-उधारकर्ता हैं और दोनों EMI में योगदान करते हैं। हर एक की अपनी ₹2 लाख सीमा है।"}, {"question": "सिर्फ सह-उधारकर्ता होने से छूट मिलेगी क्या?", "answer": "नहीं। छूट के लिए सह-मालिक होना भी जरूरी है। सिर्फ लोन में नाम या सिर्फ डीड में नाम काफी नहीं है, अदायगी भी अपने पैसे से होनी चाहिए।"}, {"question": "नई टैक्स व्यवस्था में जॉइंट होम लोन का फायदा है क्या?", "answer": "स्वयं-निवास घर पर नहीं — नई व्यवस्था में ब्याज और मूलधन दोनों की छूट नहीं मिलती। किराए वाले घर में ब्याज सिर्फ किराए की आय के विरुद्ध समायोजित होता है।"}, {"question": "मूलधन की छूट पूरी क्यों नहीं मिलती?", "answer": "क्योंकि मूलधन धारा 80C की ₹1.5 लाख साझा सीमा में आता है। EPF-PPF आदि से सीमा भर चुकी हो तो मूलधन का बचा हिस्सा छूट से बाहर रहता है।"}, {"question": "घर पांच साल से पहले बेच दिया तो क्या होगा?", "answer": "कब्जे के पांच साल के अंदर बिक्री पर मूलधन पर ली गई 80C छूट बिक्री वाले साल की आय में वापस जुड़ जाती है और उस पर टैक्स लगता है।"}], "relatedCalculators": ["home-loan-calculator", "section-80c-calculator", "income-tax-regime-comparison-calculator"], "methodology": "हर व्यक्ति का ब्याज दावा = min(हिस्सा × कुल ब्याज, ₹2,00,000)। मूलधन दावा = min(हिस्सा × कुल मूलधन, ₹1,50,000 − अन्य 80C निवेश)। टैक्स बचत = (ब्याज दावा + मूलधन दावा) × स्लैब × 1.04। तुलना के लिए अकेले पहले व्यक्ति के नाम पर मिलने वाली बचत भी दिखाई जाती है। केवल पुरानी व्यवस्था, स्वयं-निवास घर के लिए।", "primaryKeyword": "joint home loan tax benefit", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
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
      {"id": "eighth-pay-pension-fitment-calculator", "name": "Eighth Pay Pension Fitment Calculator", "seoTitle": "8th Pay Me Pension Kitni Hogi? Fitment Hisaab | MoneyCal", "hinglishTitle": "8th Pay में pension कितनी होगी?", "description": "अपनी मूल pension डालकर अलग-अलग fitment scenario में 8th Pay के बाद की संभावित pension और आज की DR समेत रकम से तुलना करें।", "keywords": ["8th pay pension", "pension fitment factor", "aathva vetan aayog pension", "pension revision scenario"], "category": "Retirement Calculators", "introduction": "आठवें वेतन आयोग की चर्चा में कर्मचारियों के साथ-साथ पेंशनर्स का सवाल भी उतना ही बड़ा है — pension कितनी बढ़ेगी? इसका जवाब fitment factor पर टिका है, और सच यह है कि fitment अभी घोषित नहीं हुआ है। इसलिए यह कैलकुलेटर कोई वादा नहीं करता, सिर्फ scenario दिखाता है ताकि चर्चाओं में आने वाले अंक आप अपनी pension पर परख सकें। तरीका सरल रखा गया है: नई मूल pension बराबर वर्तमान मूल pension गुणा fitment factor। उदाहरण के लिए मूल pension ₹30,000 लेते हैं। आज DR 63 प्रतिशत चल रहा है, इसलिए हाथ में करीब ₹48,900 आते हैं। अब scenario देखें: fitment 1.92 रहा तो नई मूल pension करीब ₹57,600, fitment 2.28 रहा तो करीब ₹68,400 और fitment 2.57 रहा तो करीब ₹77,100 बन सकती है। ये तीनों अंक सिर्फ scenario हैं, घोषित दर नहीं। एक ज़रूरी बात: नई व्यवस्था में DR आमतौर पर नई मूल pension में समाहित होकर नए सिरे से शुरू होता है, इसलिए नई मूल pension की तुलना आज की DR समेत कुल रकम से सावधानी से करें — सिर्फ मूल अंक देखकर बड़ा फायदा मान लेना गुमराह कर सकता है। असली तस्वीर आयोग की रिपोर्ट, सरकार के फैसले और pension revision के नियम आने पर ही साफ होगी। तब तक इस कैलकुलेटर से अपनी मूल pension डालकर तीनों scenario देख लें और किसी अफवाह के अंक को पक्का मानकर आर्थिक फैसला न लें। जनवरी 2027 के DA अनुमान करीब 68 प्रतिशत की घोषणा भी अभी बाकी है।", "howToSteps": [{"step": "मूल pension डालें", "description": "PPO पर दर्ज मूल pension भरें, DR समेत कुल रकम नहीं। डिफॉल्ट ₹30,000 है।"}, {"step": "आज का DR भरें", "description": "अभी DR 63% चल रहा है, इससे आज हाथ में आने वाली रकम दिखेगी।"}, {"step": "Fitment scenario देखें", "description": "1.92, 2.28 और 2.57 scenario पर नई मूल pension एक साथ देखें।"}, {"step": "अपना fitment परखें", "description": "चाहें तो अपना अनुमानित fitment डालकर उस पर भी pension देख लें।"}], "faqs": [{"question": "8th Pay में pension का fitment कितना होगा?", "answer": "अभी घोषित नहीं हुआ है। यहां के 1.92, 2.28 और 2.57 सिर्फ scenario हैं, पक्की दर रिपोर्ट और सरकारी फैसले के बाद तय होगी।"}, {"question": "₹30,000 मूल pension कितनी हो सकती है?", "answer": "Fitment 2.28 के scenario में नई मूल pension करीब ₹68,400 बनती है। आज 63% DR के साथ करीब ₹48,900 मिलते हैं। यह अनुमान है, घोषणा नहीं।"}, {"question": "नई pension में DR का क्या होगा?", "answer": "आमतौर पर DR नई मूल pension में समाहित होकर नए सिरे से शुरू होता है, इसलिए कुल रकम की तुलना सावधानी से करें।"}, {"question": "क्या family pension पर भी यही हिसाब लगेगा?", "answer": "मूल family pension डालकर यही scenario देख सकते हैं, लेकिन असली नियम revision आदेश में ही साफ होंगे।"}], "relatedCalculators": ["pension-calculator", "8th-pay-commission-calculator", "retirement-calculator"], "methodology": "नई मूल pension (scenario) = मूल pension × fitment factor। आज की कुल रकम = मूल pension × (1 + DR%/100)। Fitment अभी घोषित नहीं है, तीन scenario दिखाए जाते हैं।", "primaryKeyword": "8th pay pension kitni hogi fitment", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "family-pension-dr-gain-2027-calculator", "name": "Family Pension DR Gain 2027 Calculator", "seoTitle": "Family Pension Par DR Badhne Se Kitna Fayda 2027? | MoneyCal", "hinglishTitle": "Family pension पर DR बढ़ने से कितना फायदा?", "description": "Family pension की मूल रकम डालकर जानें कि DR 63% से 68% (अनुमान) होने पर महीने और साल भर में कितना फायदा होगा।", "keywords": ["family pension dr", "pension dr 68 percent", "parivarik pension fayda", "dr arrears pensioner hindi"], "category": "Retirement Calculators", "introduction": "सेवा-निवृत्त कर्मचारी के बाद परिवार को मिलने वाली family pension में महंगाई राहत, यानी DR, एक बड़ी भूमिका निभाती है, क्योंकि मूल pension fixed रहती है और बढ़ोतरी DR से ही आती है। अभी DR 63 प्रतिशत चल रहा है। नवंबर 2026 के AICPI-IW index 157.5 के आधार पर जनवरी 2027 से DR करीब 68 प्रतिशत होने का अनुमान है, लेकिन यह सिर्फ अनुमान है — पक्की घोषणा मार्च-अप्रैल 2027 में आने की उम्मीद है और बढ़ोतरी जनवरी से लागू मानी जाएगी। हिसाब सरल है: DR में 5 प्रतिशत की बढ़ोतरी का मतलब है मूल pension का 5 प्रतिशत हर महीने extra। उदाहरण के लिए अगर family pension की मूल रकम ₹18,000 है, तो अभी DR के रूप में ₹11,340 मिलता है और कुल करीब ₹29,340 बनता है। DR 68 प्रतिशत होने पर DR करीब ₹12,240 हो जाएगा, यानी महीने का फायदा ₹900 और साल भर में करीब ₹10,800 extra। घोषणा तक के महीनों का अंतर एरियर्स के रूप में एक साथ मिलेगा — तीन महीने का एरियर्स इस उदाहरण में करीब ₹2,700 बनता है। यह कैलकुलेटर आपको अपनी मूल family pension, पुराना और नया DR प्रतिशत, और एरियर्स के महीने डालकर महीने का फायदा, साल का फायदा और एरियर्स एक साथ दिखाता है। ध्यान रहे कि असली रकम bank की pension slip पर ही पक्की होगी, और कुछ मामलों में कटौती या अन्य नियम भी लागू होते हैं। इस अनुमान को पक्का पैसा मानकर खर्च की योजना न बनाएं, घोषणा के बाद नया प्रतिशत डालकर हिसाब ताज़ा कर लें। Pension से जुड़ी किसी भी समस्या के लिए bank की pension शाखा या संबंधित विभाग से संपर्क करना सबसे सही रास्ता है।", "howToSteps": [{"step": "मूल family pension डालें", "description": "DR से पहले की मूल pension रकम भरें, डिफॉल्ट ₹18,000 उदाहरण है।"}, {"step": "पुराना और नया DR भरें", "description": "अभी 63% चल रहा है, जनवरी 2027 का अनुमान 68% है।"}, {"step": "एरियर्स के महीने चुनें", "description": "जनवरी से घोषणा तक के महीने डालें, डिफॉल्ट 3 है।"}, {"step": "फायदा देखें", "description": "महीने का फायदा, साल का फायदा और एरियर्स एक साथ दिखेगा।"}], "faqs": [{"question": "Family pension पर DR कितना बढ़ेगा?", "answer": "नवंबर 2026 AICPI-IW 157.5 के आधार पर DR 63% से करीब 68% होने का अनुमान है। यह अनुमान है, घोषणा मार्च-अप्रैल 2027 में आने की उम्मीद है।"}, {"question": "₹18,000 family pension पर कितना फायदा होगा?", "answer": "5% बढ़ोतरी पर महीने का फायदा ₹900, साल का करीब ₹10,800 और तीन महीने का एरियर्स करीब ₹2,700 बनता है।"}, {"question": "एरियर्स कब मिलेगा?", "answer": "घोषणा के बाद जनवरी से घोषणा तक का अंतर एरियर्स के रूप में pension के साथ आमतौर पर जोड़ दिया जाता है।"}, {"question": "मूल pension कहां देखें?", "answer": "Bank की pension slip या PPO में मूल pension दर्ज होती है। वही रकम कैलकुलेटर में डालें, कुल मिली रकम नहीं।"}], "relatedCalculators": ["pension-calculator", "da-arrears-calculator", "retirement-calculator"], "methodology": "महीने का फायदा = मूल pension × (नया DR% − पुराना DR%) ÷ 100। साल का फायदा = महीने का फायदा × 12। एरियर्स = महीने का फायदा × महीने। नया DR 68% अनुमान है।", "primaryKeyword": "family pension dr gain 2027", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "pension-dr-january-2027-gain-calculator", "name": "Pension DR January 2027 Gain Calculator", "seoTitle": "Pension DR January 2027 Calculator 2026 - January 2027 Mein Pension DR Kitna Badhega | MoneyCal", "hinglishTitle": "जनवरी 2027 में Pension DR कितना बढ़ेगा?", "description": "मूल पेंशन डालकर जानें कि DR 63% से 68% होने पर मासिक पेंशन कितनी बढ़ेगी और एरियर कितना बनेगा।", "keywords": ["pension dr january 2027", "dr hike pension", "mahangai rahat january 2027", "pension dr arrears", "central pension dr 68 percent"], "category": "Retirement Calculators", "introduction": "पेंशनभोगियों के लिए जनवरी 2027 का DR संशोधन उतना ही महत्वपूर्ण है जितना कर्मचारियों के लिए DA, क्योंकि DR की दर DA के बराबर होती है और यह सीधे मूल पेंशन पर गिना जाता है। इस समय DR 63 प्रतिशत लागू है, जो 1 जुलाई 2026 से प्रभावी है, और जनवरी 2027 में इसके 68 प्रतिशत तक जाने का estimate है, लेकिन यह अभी घोषित नहीं हुआ है। नवंबर 2026 का CPI-IW आंकड़ा आज 31 दिसंबर 2026 को आना है और दिसंबर का आंकड़ा 29 जनवरी 2027 को आएगा, उसके बाद सरकार असली दर घोषित करेगी। उदाहरण के लिए यदि मूल पेंशन ₹40,000 है, तो 63 प्रतिशत DR पर मासिक DR ₹25,200 और कुल पेंशन ₹65,200 बनती है। DR 68 प्रतिशत के परिदृश्य में मासिक DR ₹27,200 और कुल पेंशन ₹67,200 हो जाएगी, यानी हर महीने ₹2,000 की बढ़ोतरी। यदि भुगतान तीन महीने देर से हो, तो एरियर करीब ₹6,000 बनेगा। यह कैलकुलेटर आपकी मूल पेंशन पर यही हिसाब एरियर के महीनों के साथ करके देता है। ध्यान रखें कि DR हमेशा मूल पेंशन पर गिना जाता है, कुल पेंशन पर नहीं, और 80 वर्ष की आयु पर जुड़ने वाली अतिरिक्त राशि भी मूल पेंशन का हिस्सा बनती है, इसलिए PPO में दर्ज basic pension ही डालें। बैंक या CPAO के हिसाब से अंतिम रकम तय होगी, इसलिए आदेश आने तक 68 प्रतिशत को पक्का न मानें। आदेश के बाद असली प्रतिशत डालकर यही कैलकुलेटर सही आंकड़ा दे देगा और एरियर की जांच भी आसान हो जाएगी, ताकि बैंक में आई रकम का मिलान घर बैठे किया जा सके।", "howToSteps": [{"step": "मूल पेंशन डालें", "description": "PPO में दर्ज basic pension भरें, डिफॉल्ट ₹40,000 है।"}, {"step": "मौजूदा DR देखें", "description": "मौजूदा DR 63% है, जो 1 जुलाई 2026 से लागू है।"}, {"step": "संभावित DR भरें", "description": "68% का estimate परिदृश्य डालें, यह घोषित नहीं है।"}, {"step": "एरियर महीने डालें", "description": "देरी के महीने भरकर मासिक बढ़ोतरी और एरियर देखें।"}], "faqs": [{"question": "क्या DR 68% घोषित हो गया है?", "answer": "नहीं, 68% अभी estimate है। CPI-IW आंकड़ों के बाद सरकार असली दर घोषित करेगी।"}, {"question": "DR किस पर गिना जाता है?", "answer": "DR हमेशा मूल पेंशन यानी basic pension पर गिना जाता है, कुल पेंशन पर नहीं।"}, {"question": "80 साल पर अतिरिक्त राशि का क्या होगा?", "answer": "80 वर्ष पर जुड़ने वाली अतिरिक्त राशि मूल पेंशन में शामिल होती है, उसे जोड़कर basic pension डालें।"}, {"question": "एरियर कब मिलेगा?", "answer": "नई दर पिछली तारीख से लागू होती है, बीच के महीनों का अंतर एरियर के रूप में बाद में मिलता है।"}], "relatedCalculators": ["pension-calculator", "da-january-2027-salary-gain-calculator", "retirement-calculator"], "methodology": "मासिक बढ़ोतरी = मूल पेंशन × (नया DR% − 63%)/100। एरियर = मासिक बढ़ोतरी × महीने। 68% estimate है, घोषित नहीं।", "primaryKeyword": "january 2027 mein pension dr kitna badhega", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "pension-dr-arrears-calculator", "name": "Pension DR Arrears Calculator", "seoTitle": "Pension DR Arrears Calculator 2026 - Pension DR Arrears Kitna Banega | MoneyCal", "hinglishTitle": "Pension DR एरियर कितना बनेगा?", "description": "मूल पेंशन, पुराना और संभावित नया DR प्रतिशत और महीनों की संख्या डालकर मासिक अंतर और कुल एरियर जानें।", "keywords": ["pension dr arrears calculator", "pension dr arrears kitna banega", "dearness relief arrears pensioners", "dr 63 percent pension", "pension arrears january 2027"], "category": "Retirement Calculators", "introduction": "पेंशनभोगियों के लिए महंगाई राहत (DR) वही है जो कर्मचारियों के लिए DA है — दर दोनों की एक ही होती है। जुलाई 2026 से यह दर 63% लागू है और अगला संशोधन जनवरी 2027 से होना है, जिसका प्रतिशत नवंबर 2026 के CPI-IW आंकड़े पर निर्भर है; वह आंकड़ा 31 दिसंबर 2026 को आना है। 68% की चर्चा सिर्फ अनुमान है, आधिकारिक घोषणा नहीं। DR हमेशा मूल पेंशन (basic pension) पर गिना जाता है, कुल पेंशन पर नहीं — यही वह जगह है जहां ज्यादातर हिसाब गड़बड़ होता है। जब नई दर पिछली तारीख से लागू होती है और भुगतान बाद में होता है, तो बीच के महीनों का अंतर एरियर बनता है।\n\nउदाहरण देखिए। मूल पेंशन ₹28,500 हो तो 63% DR पर मासिक राहत ₹17,955 मिलती है। अगर DR बढ़कर 68% हो जाए — जो अभी परिदृश्य है — तो मासिक राहत ₹19,380 होगी, यानी हर महीने ₹1,425 अतिरिक्त। अगर आदेश तीन महीने बाद आए और एरियर तीन महीनों का बने, तो एकमुश्त ₹4,275 मिलेगा। यही हिसाब यह कैलकुलेटर आपकी मूल पेंशन, पुराने व संभावित नए DR और एरियर महीनों के आधार पर निकालता है।\n\nदो बातें याद रखें। पहला, 80 वर्ष की आयु पर मूल पेंशन में जुड़ने वाली अतिरिक्त राशि पर भी DR उसी दर से मिलता है, इसलिए वह राशि मूल पेंशन में शामिल करके डालें। दूसरा, असली एरियर बैंक या CPAO के PPO आधारित हिसाब से तय होगा और उस पर टैक्स नियम लागू होंगे। घोषणा के बाद अपना प्रतिशत डालकर सही आंकड़ा निकाल लें।", "howToSteps": [{"description": "PPO में दर्ज basic pension भरें, कुल पेंशन नहीं।", "step": "मूल पेंशन डालें"}, {"description": "अभी लागू दर 63% डिफॉल्ट है।", "step": "पुराना DR भरें"}, {"description": "जिस दर का अनुमान लगाना है वह भरें, डिफॉल्ट 68% परिदृश्य है।", "step": "संभावित नया DR डालें"}, {"description": "एरियर के महीनों की संख्या भरते ही कुल एरियर दिखेगा।", "step": "महीने डालकर एरियर देखें"}], "faqs": [{"answer": "DR हमेशा मूल पेंशन पर गिना जाता है, कुल पेंशन पर नहीं। 80 वर्ष पर जुड़ने वाली अतिरिक्त राशि भी मूल पेंशन का हिस्सा मानी जाती है।", "question": "DR किस राशि पर गिना जाता है?"}, {"answer": "जुलाई 2026 से DR 63% लागू है, जो DA की दर के बराबर है। अगला संशोधन जनवरी 2027 से होना है।", "question": "मौजूदा DR कितना है?"}, {"answer": "नहीं, 68% सिर्फ अनुमान है। असली दर नवंबर 2026 के CPI-IW आंकड़े (31 दिसंबर 2026 को अपेक्षित) और सरकार के आदेश के बाद पक्की होगी।", "question": "क्या DR 68% होना तय है?"}, {"answer": "नई दर पिछली तारीख से लागू होती है, इसलिए घोषणा तक के महीनों का अंतर एरियर के रूप में पेंशन खाते में आता है। असली रकम PPO आधारित हिसाब से तय होती है।", "question": "एरियर कब और कैसे मिलता है?"}], "relatedCalculators": ["pension-calculator", "da-arrears-calculator", "retirement-calculator"], "methodology": "मासिक अंतर = मूल पेंशन × (नया DR% − पुराना DR%)/100। कुल एरियर = मासिक अंतर × महीनों की संख्या। नया मासिक DR = मूल पेंशन × नया DR%/100। नया प्रतिशत अनुमान है।", "primaryKeyword": "pension dr arrears kitna banega", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
      {"id": "pension-da-dr-increase-calculator", "name": "Pension DA DR Increase Calculator", "seoTitle": "Pension DR Calculator - Pension Par Mahangai Rahat Kitni Badhegi | MoneyCal", "hinglishTitle": "पेंशन पर DR बढ़ा तो कितना फायदा होगा?", "description": "मूल पेंशन और DR में संभावित बढ़ोतरी से पेंशनभोगियों की मासिक व सालाना वृद्धि और एरियर का अनुमान निकालें।", "keywords": ["pension dr increase calculator", "mahangai rahat pension hindi", "pension da increase kitna", "dr arrears pension calculator", "pension badhotri hisab"], "category": "Retirement Calculators", "introduction": "पेंशनभोगियों को DA की जगह महंगाई राहत (DR) मिलती है, और प्रतिशत वही होता है जो कर्मचारियों के DA का होता है। 29 दिसंबर 2026 की स्थिति में DR 58% है। जनवरी 2026 से अगला DR CPI-IW के नवंबर आंकड़े के बाद तय होगा, जो 31 दिसंबर 2026 को आना है — तब तक कोई भी नया प्रतिशत सिर्फ अनुमान है।\n\nहिसाब मूल पेंशन (basic pension) पर होता है। उदाहरण: मूल पेंशन ₹28,500 है और DR 3 प्रतिशत अंक बढ़ता है, तो मासिक वृद्धि ₹855 और सालाना ₹10,260 होगी। अगर बढ़ोतरी जनवरी से लागू होकर भुगतान अप्रैल में शुरू होता है, तो 3 महीनों का एरियर ₹2,565 अलग से मिलेगा। पारिवारिक पेंशन पर भी DR उसी दर से मिलता है, हालांकि गणना पारिवारिक मूल पेंशन पर होगी।\n\nयह कैलकुलेटर मासिक वृद्धि, सालाना वृद्धि और एरियर तीनों दिखाता है। ध्यान रखें कि अतिरिक्त पेंशन (80 वर्ष की आयु पर मिलने वाली 20% अतिरिक्त राशि) जैसी सुविधाएं मूल पेंशन में जुड़ी होती हैं और DR उसी बढ़ी मूल राशि पर गिना जाता है — अपनी पेंशन पर्ची की मूल राशि ही यहां डालें।", "howToSteps": [{"step": "मूल पेंशन डालें", "description": "PPO या पेंशन पर्ची में लिखी basic pension भरें।"}, {"step": "मौजूदा DR जांचें", "description": "अभी 58% है।"}, {"step": "बढ़ोतरी के अंक डालें", "description": "संभावित बढ़ोतरी प्रतिशत अंकों में भरें।"}, {"step": "एरियर के महीने डालें", "description": "लागू तारीख से भुगतान तक के महीने भरकर एरियर देखें।"}], "faqs": [{"question": "DR और DA में क्या अंतर है?", "answer": "दर एक ही होती है; कार्यरत कर्मचारियों को DA और पेंशनभोगियों को DR कहा जाता है। दोनों CPI-IW से जुड़े हैं।"}, {"question": "पारिवारिक पेंशन पर DR मिलता है क्या?", "answer": "हां, पारिवारिक मूल पेंशन पर भी DR उसी दर से मिलता है।"}, {"question": "80 साल के बाद पेंशन बढ़ती है क्या?", "answer": "हां, 80 वर्ष की आयु पर मूल पेंशन में 20% अतिरिक्त राशि जुड़ती है और आगे की आयु-सीढ़ियों पर यह प्रतिशत बढ़ता है।"}, {"question": "DR एरियर कब मिलता है?", "answer": "आमतौर पर बढ़ोतरी की घोषणा के बाद वाले भुगतान में पिछले महीनों का एरियर एक साथ आता है।"}], "relatedCalculators": ["pension-calculator", "pension-commutation-calculator", "da-arrears-estimator-calculator"], "methodology": "मासिक वृद्धि = मूल पेंशन × बढ़ोतरी प्रतिशत अंक ÷ 100। सालाना = मासिक × 12। एरियर = मासिक वृद्धि × एरियर महीने। नया कुल DR = मूल पेंशन × नया DR%।", "primaryKeyword": "pension dr increase calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "nps-80ccd-1b-extra-50000-tax-saving-calculator", "name": "NPS 80CCD(1B) Extra ₹50,000 Tax Saving Calculator", "seoTitle": "NPS 80CCD(1B) Calculator 2026 - Extra 50000 Par Tax Bachat | MoneyCal", "hinglishTitle": "NPS में extra ₹50,000 डालने से टैक्स कितना बचेगा? 80CCD(1B) का पूरा हिसाब", "description": "80C की ₹1.5 लाख सीमा के ऊपर NPS Tier 1 में ₹50,000 तक की अतिरिक्त कटौती से आपके स्लैब पर कितना टैक्स बचेगा, पुरानी-नई व्यवस्था समेत निकालें।", "keywords": ["80ccd(1b) calculator", "nps extra 50000 deduction", "nps tax saving old regime", "80ccd 1b hindi", "nps 2 lakh deduction"], "category": "Retirement Calculators", "introduction": "NPS यानी नेशनल पेंशन सिस्टम में अपना पैसा डालने पर टैक्स कटौती दो हिस्सों में मिलती है। पहला हिस्सा धारा 80CCD(1) है, जो 80C की साझा ₹1.5 लाख सीमा के अंदर आता है — EPF, PPF, ELSS के साथ प्रतिस्पर्धा करता हुआ। दूसरा और खास हिस्सा धारा 80CCD(1B) है: NPS Tier 1 में अपने योगदान पर ₹50,000 तक की अतिरिक्त कटौती, जो ₹1.5 लाख सीमा के ऊपर और अलग से मिलती है। इस तरह पुरानी व्यवस्था में अपने NPS योगदान पर कुल ₹2 लाख तक की कटौती संभव है। यह अतिरिक्त ₹50,000 वाली सुविधा किसी और लोकप्रिय टैक्स-बचत साधन में नहीं है, इसलिए जिनकी 80C सीमा EPF से ही भर जाती है, उनके लिए NPS का यह दरवाजा खास मूल्य रखता है। 28 दिसंबर 2026 की स्थिति में यह नियम लागू है; नए आयकर अधिनियम में यह प्रावधान नए धारा क्रमांक के साथ जारी है।\n\nसबसे जरूरी शर्त व्यवस्था की है: 80CCD(1B) की कटौती सिर्फ पुरानी टैक्स व्यवस्था में मिलती है। नई व्यवस्था में अपने योगदान पर कोई कटौती नहीं है — वहां सिर्फ नियोक्ता का NPS योगदान धारा 80CCD(2) के तहत Basic + DA के 14% तक कटौती योग्य है। पुरानी व्यवस्था में निजी क्षेत्र के लिए नियोक्ता योगदान की सीमा 10% है। इसलिए NPS में ₹50,000 डालने से पहले यह तय करना जरूरी है कि आप पुरानी व्यवस्था में रहेंगे या नई में, क्योंकि गलत व्यवस्था में यह पैसा बिना टैक्स लाभ के लंबे समय तक बंद हो जाएगा। NPS का पैसा सामान्यतः 60 वर्ष की आयु या न्यूनतम अवधि की शर्तों से बंधा है, आंशिक निकासी सीमित उद्देश्यों पर ही होती है।\n\nउदाहरण लें। आपकी 80C सीमा EPF और PPF से पूरी ₹1.5 लाख भर चुकी है और आप 30% स्लैब में हैं। NPS Tier 1 में ₹50,000 डालने पर पूरी रकम 80CCD(1B) में कटौती पाएगी और सेस समेत टैक्स बचत ₹50,000 × 31.2% = ₹15,600 होगी। 20% स्लैब में बचत ₹10,400 और 5% स्लैब में सिर्फ ₹2,600 रहेगी — इसलिए ऊंचे स्लैब वालों के लिए यह सुविधा सबसे मूल्यवान है। अगर 80C में जगह बची है, तो NPS योगदान पहले उसमें समाएगा और अतिरिक्त कटौती उसी के बाद गिनी जाएगी; एक ही रकम दो बार नहीं गिनी जाती। यह कैलकुलेटर आपके अन्य 80C निवेश, NPS योगदान, स्लैब और व्यवस्था डालकर असली बचत निकालता है।\n\nकुछ व्यावहारिक बातें: कटौती सिर्फ Tier 1 खाते के योगदान पर है, Tier 2 पर नहीं (केंद्र सरकार कर्मचारियों के सीमित अपवाद को छोड़कर)। योगदान वित्त वर्ष के अंदर खाते में पहुंचना चाहिए, इसलिए मार्च के अंतिम दिनों का भरोसा न करें। और सिर्फ टैक्स बचत के लिए NPS न खोलें — यह रिटायरमेंट का लंबा निवेश है, जिसका एक हिस्सा maturity पर annuity में जाता है और पेंशन टैक्सेबल होती है। अगर पुरानी व्यवस्था आपके लिए पहले से फायदेमंद है और रिटायरमेंट के लिए लंबा निवेश चाहिए, तो यह अतिरिक्त ₹50,000 सबसे साफ टैक्स बचतों में से एक है।", "howToSteps": [{"step": "NPS योगदान डालें", "description": "इस वित्त वर्ष में Tier 1 खाते में डाली या डालने वाली रकम भरें।"}, {"step": "अन्य 80C निवेश बताएं", "description": "EPF, PPF, ELSS आदि में पहले से किया निवेश डालें।"}, {"step": "स्लैब और व्यवस्था चुनें", "description": "अपना टैक्स स्लैब और पुरानी या नई व्यवस्था चुनें।"}, {"step": "बचत जांचें", "description": "80C और 80CCD(1B) में बंटी कटौती और कुल टैक्स बचत देखें।"}], "faqs": [{"question": "80CCD(1B) में कितनी अतिरिक्त कटौती मिलती है?", "answer": "NPS Tier 1 में अपने योगदान पर ₹50,000 तक, 80C की ₹1.5 लाख सीमा के ऊपर। इस तरह कुल कटौती ₹2 लाख तक हो सकती है।"}, {"question": "क्या यह कटौती नई व्यवस्था में मिलती है?", "answer": "नहीं। 80CCD(1B) सिर्फ पुरानी व्यवस्था में है। नई व्यवस्था में सिर्फ नियोक्ता का NPS योगदान Basic + DA के 14% तक कटौती योग्य है।"}, {"question": "30% स्लैब में ₹50,000 डालने से कितना बचेगा?", "answer": "सेस समेत ₹15,600। 20% स्लैब में ₹10,400 और 5% स्लैब में ₹2,600 — बचत आपके मार्जिनल स्लैब पर निर्भर करती है।"}, {"question": "Tier 2 खाते में डालने से कटौती मिलेगी क्या?", "answer": "नहीं, कटौती Tier 1 योगदान पर है। Tier 2 सामान्यतः कटौती के योग्य नहीं है, केंद्र सरकार कर्मचारियों का सीमित अपवाद छोड़कर।"}, {"question": "NPS का पैसा कब निकाल सकते हैं?", "answer": "सामान्य निकासी 60 वर्ष की आयु या न्यूनतम अवधि की शर्तों पर होती है; बीच में आंशिक निकासी सिर्फ तय उद्देश्यों पर सीमित है। इसलिए यह लंबी अवधि का पैसा मानकर डालें।"}], "relatedCalculators": ["nps-calculator", "nps-80-percent-withdrawal-calculator", "section-80c-calculator"], "methodology": "80C में जगह = max(0, ₹1,50,000 − अन्य 80C निवेश)। कुल कटौती योग्य NPS = min(योगदान, जगह + ₹50,000), केवल पुरानी व्यवस्था में; नई व्यवस्था में शून्य। अतिरिक्त 80CCD(1B) हिस्सा = कुल कटौती − 80C में समाया हिस्सा। टैक्स बचत = कटौती × स्लैब × 1.04। नियोक्ता योगदान की कटौती सीमा नई व्यवस्था में Basic+DA का 14%, पुरानी में 10% (निजी क्षेत्र) मानी गई है।", "primaryKeyword": "80ccd(1b) calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
      {"id": "epf-vpf-extra-contribution-calculator", "name": "EPF VPF Extra Contribution Calculator", "seoTitle": "VPF Calculator 2026 - EPF Mein Extra Contribution Par Kitna Milega | MoneyCal", "hinglishTitle": "VPF में हर महीने कितना extra डालें? EPF 8.25% ब्याज और ₹2.5 लाख टैक्स सीमा का हिसाब", "description": "वॉलंटरी प्रॉविडेंट फंड (VPF) में अतिरिक्त योगदान से रिटायरमेंट कॉर्पस कितना बढ़ेगा और ₹2.5 लाख सीमा के बाद ब्याज पर टैक्स कितना लगेगा, हिसाब लगाएं।", "keywords": ["vpf calculator", "voluntary provident fund", "epf extra contribution", "vpf interest rate 8.25", "epf 2.5 lakh tax limit"], "category": "Retirement Calculators", "introduction": "वॉलंटरी प्रॉविडेंट फंड यानी VPF कोई अलग खाता नहीं है — यह आपके उसी EPF खाते में अनिवार्य 12% से ऊपर अपनी मर्जी से डाला गया अतिरिक्त पैसा है। नियोक्ता इस अतिरिक्त हिस्से पर कोई मैचिंग योगदान नहीं देता, लेकिन ब्याज वही मिलता है जो EPF पर घोषित होता है। वित्त वर्ष 2025-26 के लिए EPF ब्याज दर 8.25% घोषित हुई थी और 28 दिसंबर 2026 तक 2026-27 की दर घोषित नहीं हुई है, इसलिए यह कैलकुलेटर 8.25% को डिफॉल्ट मानकर चलता है, जिसे आप बदल सकते हैं। बैंक FD के मुकाबले यह दर आमतौर पर ऊंची होती है और सरकारी गारंटी वाले ढांचे में मिलती है, इसलिए कर्ज-मुक्त नौकरीपेशा लोगों के लिए VPF डेट निवेश का मजबूत विकल्प बनता है।\n\nVPF की सबसे चर्चित सीमा टैक्स से जुड़ी है। अगर किसी वित्त वर्ष में आपका अपना योगदान — अनिवार्य EPF और VPF मिलाकर — ₹2.5 लाख से ऊपर चला जाता है, तो सिर्फ अतिरिक्त हिस्से पर मिलने वाला ब्याज आपके स्लैब पर टैक्सेबल होता है; पूरा ब्याज नहीं, और मूल योगदान पर कोई टैक्स नहीं। नियोक्ता का योगदान इस सीमा में नहीं गिना जाता। पुरानी व्यवस्था में आपका योगदान धारा 80C की ₹1.5 लाख सीमा के अंदर कटौती के योग्य भी है, हालांकि EPF से ही वह सीमा अक्सर भर जाती है। पांच साल की निरंतर सेवा के बाद निकासी टैक्स-फ्री रहती है, यह शर्त VPF पर भी लागू होती है।\n\nउदाहरण से समझिए। अगर आपका मासिक Basic + DA ₹80,000 है, तो अनिवार्य EPF योगदान साल का ₹1,15,200 बनता है। ₹2.5 लाख की सीमा तक आपके पास ₹1,34,800 की जगह बची है, यानी हर महीने लगभग ₹11,233 तक VPF डालने पर पूरा ब्याज टैक्स-फ्री रहेगा। अगर आप हर महीने ₹10,000 VPF डालते हैं, तो साल का अपना योगदान ₹2,35,200 होगा — सीमा के अंदर। 8.25% दर स्थिर मानें तो सिर्फ इस VPF से 15 साल में लगभग ₹33.2 लाख का अतिरिक्त कॉर्पस बनेगा, जिसमें आपका डाला पैसा ₹18 लाख होगा। यह कैलकुलेटर यही हेडरूम, सीमा पार करने पर टैक्सेबल ब्याज और कुल कॉर्पस एक साथ दिखाता है।\n\nफैसला लेते समय तरलता का ध्यान रखें। VPF का पैसा EPF के नियमों से बंधा है — नौकरी के दौरान निकासी उद्देश्य-आधारित सीमाओं में ही होती है, इसलिए आपातकालीन फंड पहले अलग रखें और महंगा कर्ज हो तो उसे पहले चुकाएं। VPF का प्रतिशत आमतौर पर वित्त वर्ष की शुरुआत में तय होता है और बीच में बदलना कंपनी की पॉलिसी पर निर्भर करता है, इसलिए HR से समय-सीमा पूछ लें। ब्याज दर हर साल घोषित होती है और आगे घट-बढ़ सकती है, इसलिए लंबे अनुमान को गारंटी न समझें।", "howToSteps": [{"step": "Basic + DA डालें", "description": "मासिक Basic वेतन और DA का योग भरें, इसी पर 12% अनिवार्य EPF बनता है।"}, {"step": "मासिक VPF रकम चुनें", "description": "हर महीने अतिरिक्त कितना डालना चाहते हैं, वह रकम भरें।"}, {"step": "बैलेंस और अवधि बताएं", "description": "मौजूदा PF बैलेंस और कितने साल योगदान जारी रहेगा, यह डालें।"}, {"step": "हेडरूम और कॉर्पस देखें", "description": "₹2.5 लाख सीमा तक बची जगह, टैक्सेबल ब्याज और अनुमानित कुल कॉर्पस जांचें।"}], "faqs": [{"question": "VPF पर ब्याज दर कितनी मिलती है?", "answer": "वही जो EPF पर घोषित होती है — वित्त वर्ष 2025-26 के लिए 8.25%। 2026-27 की दर 28 दिसंबर 2026 तक घोषित नहीं हुई है, इसलिए अनुमान में दर बदलकर भी देख लें।"}, {"question": "क्या नियोक्ता VPF पर भी पैसा देता है?", "answer": "नहीं। नियोक्ता का योगदान अनिवार्य 12% तक ही रहता है; VPF पूरी तरह कर्मचारी का अतिरिक्त योगदान है।"}, {"question": "₹2.5 लाख सीमा पार हो जाए तो क्या होगा?", "answer": "सिर्फ सीमा से ऊपर के अपने योगदान पर मिलने वाला ब्याज स्लैब दर से टैक्सेबल होगा। मूलधन और सीमा के अंदर के हिस्से का ब्याज टैक्स-फ्री रहता है।"}, {"question": "VPF कितना तक डाल सकते हैं?", "answer": "आमतौर पर Basic + DA के 100% तक, लेकिन व्यावहारिक सीमा कंपनी की पॉलिसी और वेतन से कटौती के नियमों पर निर्भर करती है। HR से पुष्टि करें।"}, {"question": "VPF का पैसा बीच में निकाल सकते हैं क्या?", "answer": "EPF के आंशिक निकासी नियम लागू होते हैं — शादी, इलाज, घर जैसे उद्देश्यों पर सीमित निकासी संभव है। इसलिए आपातकालीन फंड VPF से अलग रखें।"}], "relatedCalculators": ["epf-calculator", "ppf-calculator", "retirement-calculator"], "methodology": "अनिवार्य वार्षिक EPF = मासिक Basic+DA × 12% × 12। टैक्स-फ्री हेडरूम = ₹2,50,000 − अनिवार्य योगदान। सीमा से ऊपर का योगदान × ब्याज दर = अनुमानित टैक्सेबल ब्याज, उस पर टैक्स = स्लैब × 1.04। कॉर्पस = मौजूदा बैलेंस × (1+r)^वर्ष + वार्षिक कुल योगदान (कर्मचारी + नियोक्ता + VPF) की वार्षिक चक्रवृद्धि एन्युटी। दर स्थिर मानी गई है।", "primaryKeyword": "vpf calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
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
      {"id": "rental-yield-property-calculator", "name": "Rental Yield Property Calculator", "seoTitle": "Rental Yield Calculator India 2026 - Flat Se Asli Kamai Kitni | MoneyCal", "hinglishTitle": "फ्लैट किराए पर देने से असली कमाई कितनी? Rental yield का सही हिसाब खर्च समेत", "description": "प्रॉपर्टी की कीमत, किराया, खाली महीने और रखरखाव खर्च डालकर gross और net rental yield निकालें और FD से तुलना करें।", "keywords": ["rental yield calculator india", "rental yield formula", "flat rent yield", "net rental yield", "property investment return hindi"], "category": "Property Calculators", "introduction": "Rental yield वह प्रतिशत है जो बताता है कि प्रॉपर्टी में लगाए पैसे पर किराया सालाना कितना रिटर्न दे रहा है। Gross yield का फॉर्मूला सरल है: साल भर का किराया ÷ प्रॉपर्टी की कीमत × 100। लेकिन असली तस्वीर net yield देती है, जिसमें किराए से सोसाइटी maintenance, प्रॉपर्टी टैक्स, बीमा, मरम्मत और खाली रहने वाले महीनों का नुकसान घटाया जाता है। भारत के बड़े शहरों में आवासीय प्रॉपर्टी की gross yield आमतौर पर 3% से 4% के आसपास रहती है — मुंबई जैसे महंगे बाजार में इससे भी कम, जबकि बेंगलुरु, हैदराबाद और चेन्नई के आईटी इलाकों में कुछ ऊंची — और खर्च घटाने के बाद net yield अक्सर 2.5% से 3% के बीच रह जाती है, जैसा कि दिसंबर 2026 के बाजार अनुमानों में दिखता है। यह FD की दर से भी कम है, इसलिए किराए की प्रॉपर्टी का कुल रिटर्न काफी हद तक कीमत बढ़ने (appreciation) पर निर्भर करता है।\n\nउदाहरण से समझिए। ₹80 लाख के फ्लैट का किराया ₹25,000 महीना है। Gross yield = ₹3,00,000 ÷ ₹80,00,000 = 3.75%, जो सुनने में ठीक लगता है। लेकिन साल में एक महीना फ्लैट खाली रहा तो किराया ₹2,75,000 ही मिला, और maintenance व प्रॉपर्टी टैक्स समेत सालाना खर्च ₹60,000 है। Net आय = ₹2,15,000 और net yield = 2.69%। यानी विज्ञापन वाली संख्या और जेब में आने वाली संख्या में एक प्रतिशत से ज्यादा का अंतर है। इसी net yield पर प्रॉपर्टी की कीमत सिर्फ किराए से वसूल होने में लगभग 37 साल लगेंगे — यह payback अवधि भी कैलकुलेटर दिखाता है।\n\nकीमत में सिर्फ फ्लैट की कीमत नहीं, स्टाम्प ड्यूटी, रजिस्ट्रेशन और इंटीरियर समेत कुल लागत डालनी चाहिए, क्योंकि वही आपका असली निवेश है। अगर होम लोन लिया है तो ब्याज yield को और नीचे ले जाता है — कई मामलों में EMI किराए से दोगुनी होती है और हर महीने जेब से पैसा डालना पड़ता है। टैक्स की बात करें तो किराए की आय पर नगरपालिका टैक्स घटाने के बाद 30% standard deduction मिलता है, फिर बची आय स्लैब पर टैक्सेबल होती है; यह कैलकुलेटर टैक्स-पूर्व yield दिखाता है ताकि तुलना साफ रहे।\n\nफैसला लेते समय net yield में अपेक्षित सालाना कीमत-वृद्धि जोड़कर कुल रिटर्न देखें और उसकी तुलना इक्विटी या REIT जैसे विकल्पों से करें, जहां तरलता भी ज्यादा है। अगर net yield 3% से नीचे है और इलाके में कीमत-वृद्धि की संभावना भी मामूली है, तो वही पैसा वित्तीय निवेश में लगाकर किराए पर रहना अक्सर गणित में आगे निकलता है। यह कैलकुलेटर आपकी प्रॉपर्टी के आंकड़े डालकर gross, net, payback और 4% net yield के लिए जरूरी किराया एक साथ निकाल देता है।", "howToSteps": [{"step": "प्रॉपर्टी की कुल लागत डालें", "description": "कीमत के साथ स्टाम्प ड्यूटी, रजिस्ट्रेशन और जरूरी इंटीरियर खर्च जोड़कर भरें।"}, {"step": "मासिक किराया भरें", "description": "मौजूदा या अपेक्षित मासिक किराया डालें।"}, {"step": "खाली महीने और खर्च बताएं", "description": "साल में औसत खाली महीने और maintenance, टैक्स आदि का सालाना खर्च डालें।"}, {"step": "Net yield जांचें", "description": "Gross बनाम net yield, payback अवधि और कीमत-वृद्धि समेत कुल रिटर्न देखें।"}], "faqs": [{"question": "भारत में अच्छी rental yield कितनी मानी जाती है?", "answer": "आवासीय प्रॉपर्टी में 3.5% से 4.5% gross yield अच्छी मानी जाती है, लेकिन बड़े शहरों में आमतौर पर 3-4% gross और 2.5-3% net ही मिलती है। इलाके के हिसाब से काफी अंतर होता है।"}, {"question": "Gross और net yield में क्या अंतर है?", "answer": "Gross yield सिर्फ किराया ÷ कीमत है। Net yield में खाली महीने, maintenance, प्रॉपर्टी टैक्स और मरम्मत जैसे खर्च घटाए जाते हैं — यही असली कमाई दिखाती है।"}, {"question": "क्या किराए पर टैक्स भी लगता है?", "answer": "हां। नगरपालिका टैक्स घटाने के बाद 30% standard deduction मिलता है, बची किराए की आय आपके स्लैब पर टैक्सेबल होती है। होम लोन ब्याज अलग से घटता है।"}, {"question": "Yield कम हो तो भी प्रॉपर्टी खरीदना ठीक है क्या?", "answer": "तभी जब कीमत-वृद्धि की मजबूत संभावना हो, क्योंकि कुल रिटर्न = net yield + appreciation। दोनों कम हों तो वित्तीय निवेश गणित में बेहतर रहता है।"}, {"question": "Payback अवधि क्या बताती है?", "answer": "सिर्फ net किराए से प्रॉपर्टी की कीमत वसूल होने में लगने वाले साल। 2.7% net yield पर यह लगभग 37 साल होती है, कीमत-वृद्धि इसमें शामिल नहीं है।"}], "relatedCalculators": ["property-investment-calculator", "rent-vs-buy-calculator", "stamp-duty-calculator"], "methodology": "Gross yield = मासिक किराया × 12 ÷ कुल लागत × 100। Net आय = किराया × (12 − खाली महीने) − सालाना खर्च। Net yield = net आय ÷ कुल लागत × 100। Payback = कुल लागत ÷ net आय (वर्ष)। कुल रिटर्न = net yield + अपेक्षित कीमत-वृद्धि। 4% net yield के लिए जरूरी मासिक किराया = (कुल लागत × 4% + सालाना खर्च) ÷ (12 − खाली महीने)। टैक्स शामिल नहीं है।", "primaryKeyword": "rental yield calculator india", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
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
      {"id": "ulip-vs-term-plus-mutual-fund-calculator", "name": "ULIP vs Term Plus Mutual Fund Calculator", "seoTitle": "ULIP vs Term + Mutual Fund Calculator 2026 - Kaun Aage | MoneyCal", "hinglishTitle": "ULIP या term insurance + mutual fund? खर्च, कवर और टैक्स समेत असली तुलना", "description": "एक ही सालाना बजट में ULIP बनाम term insurance और mutual fund का संयोजन खर्च व टैक्स घटाकर कितना देगा, कवर के अंतर समेत हिसाब लगाएं।", "keywords": ["ulip vs term insurance mutual fund", "ulip charges calculator", "ulip tax 2.5 lakh", "term plus mutual fund", "ulip vs mutual fund hindi"], "category": "Insurance Calculators", "introduction": "ULIP यानी यूनिट लिंक्ड इंश्योरेंस प्लान एक ही प्रीमियम में जीवन बीमा और बाजार-आधारित निवेश जोड़ता है, जबकि term insurance + mutual fund का रास्ता दोनों काम अलग-अलग उत्पादों से कराता है। तुलना का पहला आंकड़ा कवर का है: सालाना ₹1 लाख प्रीमियम पर ULIP में आमतौर पर लगभग ₹10 लाख का कवर मिलता है, वहीं उतने ही बजट का एक हिस्सा term plan में लगाने से स्वस्थ युवा व्यक्ति को ₹1 करोड़ तक का कवर मिल सकता है। परिवार की आय-सुरक्षा के हिसाब से यह अंतर सबसे बड़ा है और कोई रिटर्न गणना इसे पाट नहीं सकती। दूसरा आंकड़ा खर्च का है: ULIP में premium allocation, mortality, policy administration और fund management charge (अधिकतम 1.35% सालाना) कटते हैं, जबकि direct index fund का expense ratio अक्सर 0.2% के आसपास रहता है।\n\nटैक्स ULIP के पक्ष में जाता है, शर्तों के साथ। 1 फरवरी 2021 के बाद जारी ULIP में maturity राशि तभी टैक्स-फ्री है जब आपके सभी ULIP का कुल सालाना प्रीमियम ₹2.5 लाख से अधिक न हो और प्रीमियम बीमा राशि के 10% के अंदर हो। सीमा पार होने पर गेन इक्विटी फंड की तरह टैक्सेबल होता है — लॉन्ग-टर्म पर ₹1.25 लाख से ऊपर 12.5%। Mutual fund में यही LTCG नियम लागू होता है, लेकिन हर साल ₹1.25 लाख तक गेन हार्वेस्ट करके टैक्स घटाया जा सकता है। ULIP में पांच साल का lock-in है; बीच में प्रीमियम बंद करने पर पैसा discontinued policy fund में चला जाता है और lock-in खत्म होने पर ही मिलता है।\n\nएक संतुलित उदाहरण लें। सालाना बजट ₹1 लाख, अवधि 15 साल, बाजार रिटर्न खर्च-पूर्व 12%। ULIP का कुल सालाना खर्च-भार 1.85% मानें तो maturity मूल्य लगभग ₹32.15 लाख होगा और प्रीमियम सीमा के अंदर होने से टैक्स-फ्री रहेगा; कवर लगभग ₹10 लाख। दूसरी ओर ₹12,000 term premium घटाकर ₹88,000 सालाना 0.2% खर्च वाले index fund में लगाएं तो मूल्य लगभग ₹32.28 लाख बनेगा, लेकिन अंत में एक साथ बेचने पर LTCG टैक्स घटाकर लगभग ₹29.96 लाख हाथ आएगा — हालांकि कवर ₹1 करोड़ का रहा होगा और हर साल हार्वेस्टिंग से टैक्स और घट सकता था। यानी कम-खर्च ULIP पैसों में आगे निकल सकता है, लेकिन सुरक्षा में बहुत पीछे रहता है।\n\nयह कैलकुलेटर आपका सालाना बजट, अवधि, अपेक्षित रिटर्न, ULIP का कुल खर्च-भार, fund expense और term premium डालकर दोनों रास्तों का टैक्स-पश्चात मूल्य दिखाता है। अपने ULIP के benefit illustration से असली खर्च निकालकर डालें, क्योंकि पुराने या ऑफलाइन ULIP का खर्च इस उदाहरण से काफी ज्यादा हो सकता है और तब गणित पूरी तरह बदल जाता है। फैसला सिर्फ अंतिम रकम से न लें — कवर की जरूरत, lock-in और लचीलापन भी उतने ही जरूरी हैं।", "howToSteps": [{"step": "सालाना बजट डालें", "description": "हर साल बीमा और निवेश मिलाकर कितना दे सकते हैं, भरें।"}, {"step": "अवधि और रिटर्न मानें", "description": "कितने साल और खर्च-पूर्व अपेक्षित बाजार रिटर्न डालें।"}, {"step": "खर्च के आंकड़े भरें", "description": "ULIP का कुल सालाना खर्च-भार, fund expense ratio और term premium डालें।"}, {"step": "रकम और कवर दोनों देखें", "description": "टैक्स-पश्चात मूल्य के साथ कवर का अंतर भी तौलकर फैसला लें।"}], "faqs": [{"question": "ULIP में कवर कितना मिलता है?", "answer": "आमतौर पर सालाना प्रीमियम का लगभग 10 गुना — ₹1 लाख प्रीमियम पर करीब ₹10 लाख। उतने बजट के हिस्से में term plan से ₹1 करोड़ तक कवर संभव है, उम्र और सेहत के अनुसार।"}, {"question": "ULIP maturity टैक्स-फ्री कब होती है?", "answer": "जब सभी ULIP का कुल सालाना प्रीमियम ₹2.5 लाख के अंदर हो और प्रीमियम बीमा राशि के 10% से अधिक न हो। सीमा पार होने पर गेन इक्विटी फंड की तरह टैक्सेबल होता है।"}, {"question": "ULIP का lock-in कितना है?", "answer": "पांच साल। बीच में प्रीमियम बंद करने पर फंड discontinued policy fund में जाता है और रकम lock-in खत्म होने पर ही मिलती है।"}, {"question": "क्या ULIP कभी mutual fund से आगे निकल सकता है?", "answer": "हां, अगर ULIP का खर्च कम हो, प्रीमियम ₹2.5 लाख सीमा के अंदर हो और अवधि लंबी हो — टैक्स-फ्री maturity खर्च का अंतर पाट सकती है। लेकिन कवर का अंतर बना रहता है।"}, {"question": "Mutual fund का टैक्स कैसे घटाएं?", "answer": "हर साल ₹1.25 लाख तक LTCG बुक करके दोबारा निवेश करने से भविष्य का टैक्सेबल गेन घटता है। अंत में एक साथ बेचने के बजाय कई वर्षों में बेचना भी टैक्स घटाता है।"}], "relatedCalculators": ["term-insurance-calculator", "endowment-policy-irr-calculator", "sip-calculator"], "methodology": "ULIP मूल्य = वार्षिक प्रीमियम की एन्युटी, शुद्ध रिटर्न = अपेक्षित रिटर्न − ULIP खर्च-भार। प्रीमियम ₹2.5 लाख से अधिक हो तो गेन पर (गेन − ₹1.25 लाख) × 13% टैक्स। Mutual fund निवेश = बजट − term premium, शुद्ध रिटर्न = रिटर्न − expense ratio, अंत में LTCG टैक्स (गेन − ₹1.25 लाख) × 13%। मृत्यु लाभ दोनों में टैक्स-फ्री माना गया है।", "primaryKeyword": "ulip vs term insurance mutual fund", "authorName": "Harsh Raj", "lastUpdated": "2026-12-28"},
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
      {"id": "chandi-bartan-exchange-melting-loss-calculator", "name": "Chandi Bartan Exchange Melting Loss Calculator", "seoTitle": "Purane Chandi Bartan Exchange Me Kitna Loss Hoga? | MoneyCal", "hinglishTitle": "पुराने चांदी के बर्तन exchange में कितना loss होगा?", "description": "पुराने चांदी के बर्तन का वजन, melting loss और नए बर्तन की मेकिंग डालकर जानें कि exchange में ऊपर से कितना देना पड़ेगा।", "keywords": ["chandi bartan exchange", "silver utensil exchange loss", "melting loss chandi", "purani chandi badalna"], "category": "Banking & Finance Tools", "introduction": "घर के पुराने चांदी के बर्तन बदलकर नए लेने का मन अक्सर होता है, लेकिन exchange के समय दुकान वाला पुराने बर्तन की कीमत भाव से कम आंकता है। इसकी वजह melting loss बताई जाती है — पुरानी चांदी पिघलाने और शुद्ध करने में कुछ धातु घटती है, और पुराने बर्तन की शुद्धता भी नई चांदी से कम हो सकती है। यह कटौती कितनी है, यही exchange का असली खर्च तय करती है। 1 जनवरी 2027 को IBJA के शाम के भाव के अनुसार चांदी ₹1,47,825 प्रति किलो थी, जबकि दिल्ली सराफा में चांदी ₹1,56,000 प्रति किलो पर बंद हुई। 2 जनवरी शनिवार है, नया IBJA भाव नहीं आया। उदाहरण लें: आपके पास 500 ग्राम के पुराने बर्तन हैं, जिनकी धातु कीमत भाव से करीब ₹73,913 बनती है। अगर दुकान वाला 8 प्रतिशत melting loss काटता है, जो यहां सिर्फ assumption है क्योंकि हर दुकान पर कटौती अलग होती है, तो करीब ₹5,913 कटकर आपको करीब ₹68,000 का credit मिलेगा। अब उतने ही 500 ग्राम के नए बर्तन लें तो धातु ₹73,913, उस पर 10 प्रतिशत मेकिंग (assumption) और 3 प्रतिशत GST जोड़कर बिल करीब ₹83,743 बनेगा। यानी exchange में ऊपर से करीब ₹15,743 और देने पड़ेंगे। यह रकम सुनकर कई लोग चौंकते हैं, इसलिए हिसाब पहले लगाना ज़रूरी है। यह कैलकुलेटर पुराना वजन, भाव, melting loss, नया वजन और मेकिंग डालकर credit, नया बिल और ऊपर से देने वाली रकम अलग-अलग दिखाता है। Exchange से पहले दो दुकानों से कटौती पूछें और पुराने बर्तन की शुद्धता की जांच करवाकर ही सौदा करें।", "howToSteps": [{"step": "पुराना वजन डालें", "description": "पुराने बर्तनों का कुल वजन ग्राम में भरें, डिफॉल्ट 500 ग्राम है।"}, {"step": "भाव और melting loss भरें", "description": "चांदी का प्रति किलो भाव और दुकान की कटौती प्रतिशत डालें, डिफॉल्ट loss 8% सिर्फ assumption है।"}, {"step": "नया वजन और मेकिंग डालें", "description": "नए बर्तन का वजन और मेकिंग प्रतिशत भरें, डिफॉल्ट मेकिंग 10% assumption है।"}, {"step": "ऊपर से रकम देखें", "description": "पुराने का credit, नए का बिल और ऊपर से देने वाली रकम देखें।"}], "faqs": [{"question": "पुराने चांदी के बर्तन exchange में कितना loss होता है?", "answer": "उदाहरण में 500 ग्राम पर 8% melting loss (assumption) से करीब ₹5,913 कटते हैं और नए बर्तन के साथ ऊपर से करीब ₹15,743 देने पड़ते हैं। कटौती हर दुकान पर अलग होती है।"}, {"question": "Melting loss क्यों काटा जाता है?", "answer": "पुरानी चांदी पिघलाने और शुद्ध करने में कुछ धातु घटती है और शुद्धता भी कम हो सकती है, इसलिए दुकान वाला कीमत घटाकर आंकता है। कटौती का प्रतिशत पहले पूछना ज़रूरी है।"}, {"question": "दिल्ली भाव पर credit ज़्यादा मिलेगा क्या?", "answer": "दिल्ली सराफा चांदी 1 जनवरी को ₹1,56,000 प्रति किलो थी, IBJA भाव ₹1,47,825 से ऊंची। दुकान जिस भाव पर आंके, वही भाव कैलकुलेटर में डालकर हिसाब देखें।"}, {"question": "Exchange बेहतर है या बेचकर नया लेना?", "answer": "दोनों में कटौती और मेकिंग लगती है। दो दुकानों से exchange और सीधी बिक्री, दोनों के अंक लिखकर तुलना करें, तभी फैसला लें।"}], "relatedCalculators": ["silver-weight-price-calculator", "silver-jewellery-wastage-making-calculator", "gst-calculator"], "methodology": "पुरानी धातु कीमत = पुराना वजन × भाव ÷ 1000। Credit = पुरानी कीमत × (1 − melting loss%)। नया बिल = नया वजन × भाव ÷ 1000 × (1 + मेकिंग%) × 1.03 GST। ऊपर से रकम = नया बिल − credit।", "primaryKeyword": "purane chandi bartan exchange melting loss", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "chandi-payal-jodi-50g-making-calculator", "name": "Chandi Payal Jodi 50g Making Calculator", "seoTitle": "50 Gram Chandi Payal Jodi Kitne Ki Padegi? | MoneyCal", "hinglishTitle": "50 ग्राम चांदी की पायल जोड़ी कितने की पड़ेगी?", "description": "पायल जोड़ी का वजन और प्रति ग्राम मेकिंग डालकर जानें कि 50 ग्राम चांदी की पायल का बिल भाव से कितना ऊपर जाएगा।", "keywords": ["chandi payal 50 gram price", "payal making charge per gram", "silver anklet pair price hindi", "payal jodi bill"], "category": "Banking & Finance Tools", "introduction": "चांदी की पायल खरीदते समय दुकान वाला अक्सर भाव के साथ प्रति ग्राम मेकिंग जोड़कर बिल बनाता है, और ग्राहक को समझ नहीं आता कि पायल भाव से इतनी महंगी क्यों पड़ी। पायल में घुंघरू और डिज़ाइन की कारीगरी ज़्यादा होती है, इसलिए मेकिंग का हिस्सा बिल में साफ दिखता है। 1 जनवरी 2027 को IBJA के शाम के भाव के अनुसार चांदी ₹1,47,825 प्रति किलो थी, यानी एक ग्राम करीब ₹147.83 का। दिल्ली सराफा में उसी दिन चांदी ₹1,56,000 प्रति किलो पर बंद हुई थी। 2 जनवरी शनिवार है, इसलिए नया IBJA भाव नहीं आया और यही ताज़ा बंद भाव है। अब 50 ग्राम की पायल जोड़ी का उदाहरण लें। सिर्फ धातु की कीमत करीब ₹7,391 बनती है। अगर दुकान वाला प्रति ग्राम ₹40 मेकिंग लेता है, जो यहां सिर्फ assumption है क्योंकि हर दुकान और डिज़ाइन पर मेकिंग अलग होता है, तो मेकिंग के ₹2,000 जुड़ेंगे। फिर 3 प्रतिशत GST के बाद कुल बिल करीब ₹9,673 बनेगा। यानी भाव वाली कीमत से करीब ₹2,282 ज़्यादा, और यही रकम बेचते समय वापस नहीं मिलती, क्योंकि बेचने पर कीमत धातु के वजन और उस दिन के भाव पर बनती है। यह कैलकुलेटर जोड़ी का वजन, चांदी का भाव और प्रति ग्राम मेकिंग डालकर धातु कीमत, मेकिंग और GST अलग-अलग दिखाता है। खरीद से पहले प्रति ग्राम मेकिंग लिखित में पूछें और दो दुकानों की तुलना करें, क्योंकि पायल जैसी हल्की चीज़ में मेकिंग का अंतर ही सबसे बड़ी बचत बनता है। बिल पर वजन और शुद्धता ज़रूर दर्ज करवाएं।", "howToSteps": [{"step": "जोड़ी का वजन डालें", "description": "पायल जोड़ी का कुल वजन ग्राम में भरें, डिफॉल्ट 50 ग्राम है।"}, {"step": "चांदी का भाव भरें", "description": "प्रति किलो भाव डालें, डिफॉल्ट IBJA 1 जनवरी 2027 शाम का भाव है।"}, {"step": "प्रति ग्राम मेकिंग डालें", "description": "दुकान वाला प्रति ग्राम जो मेकिंग ले रहा है वह भरें, डिफॉल्ट ₹40 सिर्फ assumption है।"}, {"step": "बिल की परतें देखें", "description": "धातु, मेकिंग और GST अलग-अलग देखकर भाव से ऊपर की रकम समझें।"}], "faqs": [{"question": "50 ग्राम चांदी की पायल जोड़ी कितने की पड़ेगी?", "answer": "1 जनवरी 2027 के IBJA भाव ₹1,47,825 प्रति किलो पर धातु करीब ₹7,391 की है। ₹40 प्रति ग्राम मेकिंग (assumption) और 3% GST के साथ बिल करीब ₹9,673 बनेगा।"}, {"question": "प्रति ग्राम मेकिंग का मतलब क्या है?", "answer": "कारीगरी की मजदूरी वजन के हिसाब से ली जाती है। 50 ग्राम पर ₹40 प्रति ग्राम का मतलब ₹2,000 मेकिंग है। यह हर दुकान पर अलग होता है।"}, {"question": "दिल्ली भाव पर पायल कितनी महंगी पड़ेगी?", "answer": "दिल्ली सराफा चांदी 1 जनवरी को ₹1,56,000 प्रति किलो थी, उस भाव पर 50 ग्राम की धातु ही ₹7,800 की होगी, मेकिंग और GST अलग से जुड़ेगा।"}, {"question": "पायल बेचने पर मेकिंग वापस मिलता है?", "answer": "नहीं। बेचने पर कीमत धातु के वजन और उस दिन के भाव पर बनती है, मेकिंग और GST वापस नहीं मिलता।"}], "relatedCalculators": ["silver-payal-price-calculator", "silver-weight-price-calculator", "gst-calculator"], "methodology": "धातु कीमत = वजन × प्रति किलो भाव ÷ 1000। मेकिंग = वजन × प्रति ग्राम मेकिंग। कुल बिल = (धातु + मेकिंग) × 1.03 GST। भाव से ऊपर = कुल बिल − धातु कीमत।", "primaryKeyword": "50 gram chandi payal jodi price", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "shaadi-sona-weight-budget-calculator", "name": "Shaadi Sona Weight Budget Calculator", "seoTitle": "Shaadi Me 50 Gram Sona Kitne Ka Padega? | MoneyCal", "hinglishTitle": "शादी में 50 ग्राम सोना कितने का पड़ेगा?", "description": "हार, चूड़ी और अंगूठी का वजन अलग-अलग डालकर जानें कि शादी के पूरे सोने का बिल मेकिंग और GST समेत कितना बनेगा।", "keywords": ["shaadi sona budget", "50 gram sona price", "dulhan sona weight budget", "gold wedding budget hindi"], "category": "Banking & Finance Tools", "introduction": "शादी की तैयारी में सोने का बजट अक्सर एक ही अंक से तय होता है — कुल कितने ग्राम लेना है। लेकिन असली बिल वजन से नहीं, वजन के साथ जुड़ने वाले मेकिंग चार्ज और GST से बनता है, और यही बात आखिरी समय पर बजट बिगाड़ती है। इसलिए समझदारी यह है कि हार, चूड़ी, अंगूठी और अन्य गहनों का वजन अलग-अलग लिखकर पूरा हिसाब घर पर ही लगा लिया जाए। 1 जनवरी 2027 को IBJA के शाम के भाव के अनुसार 22 कैरेट सोना ₹1,13,438 प्रति 10 ग्राम था, जबकि दिल्ली सराफा में सोना ₹1,28,200 पर बंद हुआ था। 2 जनवरी शनिवार होने से नया IBJA भाव नहीं आया, इसलिए यही ताज़ा बंद भाव है। अब उदाहरण लें: हार 20 ग्राम, चूड़ियां 20 ग्राम और अंगूठी व अन्य गहने 10 ग्राम, कुल 50 ग्राम 22 कैरेट सोना। सिर्फ धातु की कीमत करीब ₹5,67,190 बनती है। इस पर 12 प्रतिशत मेकिंग चार्ज जोड़ें, जो यहां सिर्फ assumption है क्योंकि हर डिज़ाइन और हर दुकान पर मेकिंग अलग होता है, और फिर 3 प्रतिशत GST लगाएं, तो बिल करीब ₹6,54,310 तक पहुंच जाता है। यानी धातु से करीब ₹87,000 ऊपर। अगर परिवार का बजट ₹6 लाख तय है, तो यह हिसाब पहले ही बता देता है कि या वजन घटाना होगा, या हल्का डिज़ाइन चुनना होगा, या मेकिंग पर मोलभाव करना होगा। यह कैलकुलेटर तीनों हिस्सों का वजन, भाव और मेकिंग डालकर कुल बिल और प्रति ग्राम असली लागत तुरंत दिखाता है। दुकान पर बिल में वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाएं, क्योंकि बेचते समय कीमत सिर्फ धातु के वजन पर बनती है और मेकिंग व GST वापस नहीं मिलता।", "howToSteps": [{"step": "वजन हिस्सों में डालें", "description": "हार, चूड़ी और अंगूठी-अन्य का वजन ग्राम में अलग-अलग भरें, डिफॉल्ट कुल 50 ग्राम है।"}, {"step": "भाव भरें", "description": "22K भाव प्रति 10 ग्राम डालें, डिफॉल्ट IBJA 1 जनवरी 2027 शाम का भाव है।"}, {"step": "मेकिंग प्रतिशत चुनें", "description": "दुकान वाला जो मेकिंग बता रहा है वह डालें, डिफॉल्ट 12% सिर्फ assumption है।"}, {"step": "कुल बिल देखें", "description": "GST समेत कुल बिल और प्रति ग्राम असली लागत देखें, फिर बजट से मिलाएं।"}], "faqs": [{"question": "शादी में 50 ग्राम सोना कितने का पड़ेगा?", "answer": "1 जनवरी 2027 के IBJA 22K भाव ₹1,13,438 प्रति 10 ग्राम पर धातु करीब ₹5,67,190 की है। 12% मेकिंग (assumption) और 3% GST के साथ बिल करीब ₹6,54,310 बनेगा।"}, {"question": "बजट कम है तो वजन कैसे घटाएं?", "answer": "पहले हार और चूड़ी जैसे भारी गहनों का वजन घटाकर देखें, क्योंकि बिल वजन से सीधा जुड़ा है। कैलकुलेटर में वजन बदलते ही नया बिल दिखेगा।"}, {"question": "दिल्ली सराफा भाव IBJA से अलग क्यों है?", "answer": "1 जनवरी को दिल्ली सराफा सोना ₹1,28,200 पर बंद हुआ, जबकि IBJA 24K भाव ₹1,23,841 प्रति 10 ग्राम था। शहर का बोर्ड भाव स्थानीय मांग और लागत से अलग हो सकता है, खरीद वाले दिन का भाव डालें।"}, {"question": "मेकिंग चार्ज कितना होना चाहिए?", "answer": "इसका कोई तय अंक नहीं है, डिज़ाइन और दुकान से बदलता है। 12% यहां सिर्फ assumption है, दो-तीन दुकानों से मेकिंग पूछकर तुलना करें।"}], "relatedCalculators": ["gold-jewellery-bill-calculator", "gold-making-charges-calculator", "gold-budget-grams-2027-calculator"], "methodology": "कुल वजन = हार + चूड़ी + अंगूठी-अन्य। धातु कीमत = कुल वजन × भाव ÷ 10। कुल बिल = धातु × (1 + मेकिंग%/100) × 1.03 GST। प्रति ग्राम लागत = कुल बिल ÷ कुल वजन।", "primaryKeyword": "shaadi me 50 gram sona kitne ka padega", "authorName": "Harsh Raj", "lastUpdated": "2027-01-02"},
      {"id": "silver-jewellery-wastage-making-calculator", "name": "Silver Jewellery Wastage Making Calculator", "seoTitle": "Chandi Ke Gehne Me Wastage Kitna Lagta Hai? Bill Calculator | MoneyCal", "hinglishTitle": "चांदी के गहने में wastage कितना लगता है?", "description": "चांदी के गहने का वजन, भाव, wastage और मेकिंग डालकर जानें कि बिल भाव से कितना ऊपर जाता है और क्यों।", "keywords": ["silver jewellery wastage", "chandi gehna making charge", "payal wastage calculator", "silver bill calculator hindi"], "category": "Banking & Finance Tools", "introduction": "चांदी के गहने खरीदते समय बिल देखकर अक्सर लोग हैरान होते हैं कि भाव के हिसाब से कीमत कुछ और बनती थी और बिल कुछ और आया। इस अंतर की दो बड़ी वजह हैं — wastage और मेकिंग चार्ज। Wastage का मतलब है गहना बनाते समय घिसने और कटने में जाने वाली धातु, जिसका खर्च दुकान वाला ग्राहक से लेता है। मेकिंग चार्ज कारीगरी की मजदूरी है। दोनों प्रतिशत में जुड़ते हैं, इसलिए बिल तेज़ी से बढ़ता है। 31 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार चांदी ₹1,46,462 प्रति किलो थी। मान लीजिए आप 200 ग्राम का चांदी का गहना लेते हैं, तो धातु की कीमत करीब ₹29,292 बनती है। अब 10 प्रतिशत wastage जोड़ें, जो यहां सिर्फ assumption है क्योंकि हर दुकान पर यह अलग होता है, तो रकम करीब ₹32,222 हो जाती है। उस पर 15 प्रतिशत मेकिंग (assumption) लगने से करीब ₹37,055 और फिर 3 प्रतिशत GST के बाद कुल बिल करीब ₹38,167 बनेगा। यानी भाव वाली कीमत से करीब ₹8,875 ज़्यादा, लगभग 30 प्रतिशत ऊपर। यही वजह है कि चांदी का गहना बेचते समय कीमत सिर्फ धातु के वजन पर मिलती है और wastage, मेकिंग, GST सब डूब जाता है। यह कैलकुलेटर आपको वजन, भाव, wastage और मेकिंग डालकर बिल की हर परत अलग-अलग दिखाता है, ताकि दुकान पर आप सवाल पूछ सकें कि wastage इतना क्यों है। खरीद से पहले wastage और मेकिंग लिखित में पूछना, और दो दुकानों की तुलना करना, सीधा पैसा बचाता है। बिल पर वजन, शुद्धता, wastage, मेकिंग और GST अलग-अलग दर्ज करवाना भी न भूलें।", "howToSteps": [{"step": "गहने का वजन डालें", "description": "चांदी के गहने का कुल वजन ग्राम में भरें, डिफॉल्ट 200 ग्राम है।"}, {"step": "चांदी का भाव भरें", "description": "प्रति किलो भाव डालें, डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का बंद भाव है।"}, {"step": "Wastage और मेकिंग डालें", "description": "दुकान वाला जो प्रतिशत बता रहा है वह भरें, डिफॉल्ट सिर्फ assumption हैं।"}, {"step": "बिल की परतें देखें", "description": "धातु, wastage, मेकिंग और GST अलग-अलग और कुल बिल एक साथ दिखेगा।"}], "faqs": [{"question": "Wastage क्या होता है?", "answer": "गहना बनाते समय कटने-घिसने में जाने वाली धातु का खर्च wastage के नाम पर ग्राहक से लिया जाता है। प्रतिशत हर दुकान पर अलग होता है।"}, {"question": "200 ग्राम चांदी का गहना कितने का पड़ेगा?", "answer": "31 दिसंबर 2026 के भाव पर धातु करीब ₹29,292 की है। 10% wastage और 15% मेकिंग (दोनों assumption) और 3% GST के साथ बिल करीब ₹38,167 बनेगा।"}, {"question": "बेचने पर wastage वापस मिलता है?", "answer": "नहीं। बेचने पर कीमत धातु के वजन और उस दिन के भाव पर बनती है, wastage, मेकिंग और GST वापस नहीं मिलता।"}, {"question": "Wastage कम कैसे करवाएं?", "answer": "खरीद से पहले wastage और मेकिंग लिखित में पूछें और दो-तीन दुकानों की तुलना करें। सादे डिज़ाइन पर आमतौर पर मेकिंग कम होती है।"}], "relatedCalculators": ["gst-calculator", "gold-investment-calculator", "budget-calculator"], "methodology": "धातु = वजन × भाव ÷ 1000। Wastage के बाद = धातु × (1 + wastage%)। मेकिंग के बाद = उस पर (1 + मेकिंग%)। कुल बिल = × 1.03 GST।", "primaryKeyword": "chandi gehne wastage making charge", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "gold-budget-grams-2027-calculator", "name": "Gold Budget Grams 2027 Calculator", "seoTitle": "₹1 Lakh Me Kitna Sona Aayega 2027? Budget Grams Calculator | MoneyCal", "hinglishTitle": "₹1 लाख में कितना सोना आएगा?", "description": "अपना बजट, सोने का भाव, मेकिंग चार्ज और GST डालकर जानें कि उस बजट में असल में कितने ग्राम सोना घर आएगा।", "keywords": ["gold budget calculator", "budget me kitna sona", "sona kitne gram aayega", "gold grams calculator hindi"], "category": "Banking & Finance Tools", "introduction": "शादी या त्योहार के लिए सोना खरीदने जाते समय सबसे पहला सवाल बजट का होता है — जेब में एक लाख हैं, तो घर कितने ग्राम सोना आएगा? अक्सर लोग सिर्फ भाव से भाग देकर अंदाज़ा लगा लेते हैं, लेकिन दुकान पर मेकिंग चार्ज और GST जुड़ते ही ग्राम कम हो जाते हैं, और वही परिवार को चौंका देता है। 31 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार 22 कैरेट सोना ₹1,12,917 प्रति 10 ग्राम और 24 कैरेट सोना ₹1,23,272 प्रति 10 ग्राम था, यानी 22 कैरेट का एक ग्राम लगभग ₹11,292 का पड़ा। अगर सिर्फ धातु की कीमत देखें तो ₹1,00,000 में करीब 8.86 ग्राम सोना बनता है। लेकिन असल खरीद में ऐसा नहीं होता। मान लीजिए मेकिंग चार्ज 12 प्रतिशत है, जो यहां सिर्फ एक assumption है क्योंकि हर डिज़ाइन और हर दुकान पर यह अलग होता है, और उसके ऊपर 3 प्रतिशत GST भी लगता है। तब एक ग्राम की असली लागत करीब ₹13,026 हो जाती है और वही एक लाख का बजट सिर्फ करीब 7.68 ग्राम सोना दिलाता है — यानी एक ग्राम से ज़्यादा का अंतर सिर्फ मेकिंग और GST की वजह से। यही हिसाब यह कैलकुलेटर आपके बजट के साथ तुरंत करके देता है: बजट बदलें, भाव बदलें, मेकिंग घटा-बढ़ाकर देखें कि ग्राम कितने बनते हैं। अगर बजट ₹50,000 है तो इन्हीं शर्तों पर करीब 3.84 ग्राम आएगा। समझदारी यही है कि दुकान जाने से पहले मेकिंग चार्ज पूछकर ग्राम का अंदाज़ा घर से ही लगा लें, ताकि डिज़ाइन पसंद आने के बाद बजट की वजह से मन न मारे। बिल पर वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाना भी ज़रूर याद रखें, क्योंकि बेचते समय कीमत सिर्फ धातु के वजन पर बनती है, मेकिंग और GST वापस नहीं मिलता।", "howToSteps": [{"step": "बजट डालें", "description": "सोना खरीदने के लिए कुल बजट रुपये में भरें, डिफॉल्ट ₹1,00,000 है।"}, {"step": "भाव भरें", "description": "22 कैरेट का प्रति 10 ग्राम भाव डालें, डिफॉल्ट IBJA 31 दिसंबर 2026 शाम का बंद भाव है।"}, {"step": "मेकिंग चार्ज चुनें", "description": "दुकान वाला जो मेकिंग बता रहा है वह प्रतिशत डालें, डिफॉल्ट 12% सिर्फ assumption है।"}, {"step": "ग्राम देखें", "description": "GST समेत असल में कितने ग्राम सोना आएगा, यह तुरंत दिखेगा।"}], "faqs": [{"question": "₹1 लाख में कितना सोना आएगा?", "answer": "31 दिसंबर 2026 के IBJA 22K भाव ₹1,12,917 प्रति 10 ग्राम, 12% मेकिंग (assumption) और 3% GST पर करीब 7.68 ग्राम। मेकिंग कम होगा तो ग्राम बढ़ेंगे।"}, {"question": "मेकिंग चार्ज ग्राम क्यों कम कर देता है?", "answer": "बजट fixed होता है। मेकिंग और GST बजट का हिस्सा खा जाते हैं, इसलिए धातु के लिए पैसा कम बचता है और ग्राम घट जाते हैं।"}, {"question": "24 कैरेट और 22 कैरेट में बजट का अंतर?", "answer": "24K भाव ज़्यादा होता है (31 दिसंबर 2026 को ₹1,23,272/10 ग्राम), इसलिए उसी बजट में ग्राम कम आएंगे। गहने आमतौर पर 22K के बनते हैं।"}, {"question": "GST कितना लगता है?", "answer": "सोने के गहने के बिल पर 3% GST लगता है। बिल पर GST की गणना लिखित में समझकर ही भुगतान करें।"}, {"question": "भाव रोज़ बदलता है, कैलकुलेटर पुराना तो नहीं?", "answer": "डिफॉल्ट भाव 31 दिसंबर 2026 शाम का IBJA बंद भाव है। खरीद वाले दिन का भाव डालकर हिसाब ताज़ा कर लें।"}], "relatedCalculators": ["gold-investment-calculator", "gst-calculator", "budget-calculator"], "methodology": "ग्राम = बजट ÷ [(प्रति 10 ग्राम भाव ÷ 10) × (1 + मेकिंग%/100) × 1.03 GST]। बिना मेकिंग/GST के ग्राम भी तुलना के लिए दिखाए जाते हैं।", "primaryKeyword": "1 lakh me kitna sona aayega", "authorName": "Harsh Raj", "lastUpdated": "2027-01-01"},
      {"id": "silver-payal-price-calculator", "name": "Silver Payal Price Calculator", "seoTitle": "Silver Payal Price Calculator 2026 - Chandi Ki Payal Kitne Mein Banegi | MoneyCal", "hinglishTitle": "चांदी की पायल कितने में बनेगी?", "description": "पायल का वजन, चांदी का भाव और मेकिंग चार्ज डालकर GST समेत कुल कीमत और प्रति ग्राम असली लागत जानें।", "keywords": ["silver payal price", "chandi payal rate", "payal price calculator", "silver anklet price india", "chandi ki payal ka bhav"], "category": "Banking & Finance Tools", "introduction": "चांदी की पायल खरीदते समय दुकान पर सिर्फ प्रति किलो भाव सुनकर कीमत का अंदाजा लगाना मुश्किल होता है, क्योंकि असली बिल वजन, मेकिंग चार्ज और GST तीनों से मिलकर बनता है। पायल का डिज़ाइन जितना भारी और बारीक होगा, मेकिंग चार्ज उतना ही ज्यादा लग सकता है, और यही हिस्सा दो दुकानों के बिल में सबसे बड़ा अंतर पैदा करता है। 30 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार चांदी ₹1,44,230 प्रति किलो थी, यानी करीब ₹144.23 प्रति ग्राम, जबकि 31 दिसंबर की सुबह का भाव इस हिसाब के समय तक नहीं आया था। उदाहरण के लिए 50 ग्राम की पायल लें तो सिर्फ धातु की कीमत करीब ₹7,212 बनेगी। यदि मेकिंग चार्ज 12 प्रतिशत हो, जो यहां सिर्फ एक assumption है और डिज़ाइन व दुकान के हिसाब से बदल सकता है, तो मेकिंग करीब ₹865 जुड़ेगी। इसके बाद धातु और मेकिंग के कुल पर 3 प्रतिशत GST करीब ₹242 लगेगा और कुल बिल करीब ₹8,319 बनेगा, यानी प्रति ग्राम असली लागत करीब ₹166 पड़ेगी। यह कैलकुलेटर यही क्रम आपके वजन और मेकिंग के साथ करके देता है, ताकि दुकान पर जाने से पहले आपको सही बजट पता हो। खरीदते समय बिल पर वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाना जरूरी है, क्योंकि बेचते समय मेकिंग और GST वापस नहीं मिलते। यदि पायल रोज पहनने के लिए है तो मजबूती और कुंडी की गुणवत्ता भी देखें, सिर्फ वजन कम करके कीमत घटाने से पायल जल्दी टूट सकती है। दो-तीन दुकानों पर एक ही वजन की पायल का मेकिंग प्रतिशत पूछकर तुलना करें, अक्सर वहीं से असली बचत निकलती है।", "howToSteps": [{"step": "पायल का वजन डालें", "description": "जोड़ी का कुल वजन ग्राम में भरें, डिफॉल्ट 50 ग्राम है।"}, {"step": "चांदी का भाव भरें", "description": "प्रति किलो भाव डालें, डिफॉल्ट IBJA 30 दिसंबर 2026 शाम का ₹1,44,230 है।"}, {"step": "मेकिंग चार्ज डालें", "description": "दुकान का मेकिंग प्रतिशत भरें, डिफॉल्ट 12% सिर्फ assumption है।"}, {"step": "कुल बिल देखें", "description": "GST समेत कुल कीमत और प्रति ग्राम असली लागत देखें।"}], "faqs": [{"question": "पायल पर GST कितना लगता है?", "answer": "धातु कीमत और मेकिंग के कुल पर 3% GST लगता है। बिल पर GST अलग से दिखना चाहिए।"}, {"question": "मेकिंग चार्ज कितना होना चाहिए?", "answer": "यह डिज़ाइन और दुकान पर निर्भर करता है, कोई तय दर नहीं है। इस कैलकुलेटर में 12% सिर्फ assumption है, असली दर दुकान से पूछकर डालें।"}, {"question": "पायल बेचने पर कितना मिलेगा?", "answer": "बेचते समय आमतौर पर सिर्फ धातु मूल्य मिलता है, मेकिंग और GST वापस नहीं मिलते। इसलिए खरीदते समय मेकिंग कम रखना फायदेमंद है।"}, {"question": "चांदी का भाव रोज बदलता है क्या?", "answer": "हां, भाव रोज बदलता है। 30 दिसंबर 2026 शाम को IBJA भाव ₹1,44,230 प्रति किलो था, खरीद वाले दिन का भाव डालकर हिसाब करें।"}], "relatedCalculators": ["silver-bar-breakeven-rise-calculator", "gst-calculator", "gram-to-tola-converter"], "methodology": "धातु कीमत = वजन × भाव/1000। मेकिंग = धातु कीमत × मेकिंग%। GST = (धातु + मेकिंग) × 3%। कुल बिल = धातु + मेकिंग + GST।", "primaryKeyword": "chandi ki payal kitne mein banegi", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "gold-old-exchange-net-payable-calculator", "name": "Gold Old Exchange Net Payable Calculator", "seoTitle": "Gold Old Exchange Calculator 2026 - Purana Sona Exchange Mein Kitna Katega | MoneyCal", "hinglishTitle": "पुराना सोना exchange में कितना कटेगा?", "description": "पुराने सोने का वजन, कटौती प्रतिशत और नए गहने का वजन व मेकिंग डालकर जानें कि exchange के बाद जेब से कितना देना पड़ेगा।", "keywords": ["gold exchange calculator", "purana sona exchange", "old gold exchange value", "sona badalne mein katauti", "gold exchange net payable"], "category": "Banking & Finance Tools", "introduction": "पुराना गहना देकर नया गहना लेना सबसे आम तरीका है, लेकिन बिल पर असली सवाल यही होता है कि पुराने सोने की कीमत कितनी गिनी जाएगी और ऊपर से कितना देना पड़ेगा। ज्वेलर पुराने सोने का मूल्य आमतौर पर उस दिन के भाव पर निकालता है और फिर शुद्धता या वजन के नाम पर कुछ प्रतिशत कटौती करता है, इसलिए सिर्फ भाव देखकर अंदाजा नहीं लगता। 30 दिसंबर 2026 को IBJA के शाम के बंद भाव के अनुसार 22 कैरेट सोना ₹1,12,527 प्रति 10 ग्राम और 24 कैरेट सोना ₹1,22,846 प्रति 10 ग्राम था, जबकि 31 दिसंबर की सुबह का भाव इस हिसाब के समय तक नहीं आया था और दोपहर करीब 12:30 बजे आने की उम्मीद थी। उदाहरण के लिए मान लीजिए आपके पास 10 ग्राम का पुराना 22 कैरेट गहना है और ज्वेलर 2 प्रतिशत कटौती करता है, जो यहां सिर्फ एक assumption है, हर दुकान पर अलग हो सकती है। तब पुराने सोने का मूल्य करीब ₹1,10,276 गिना जाएगा। अब यदि आप 15 ग्राम का नया 22 कैरेट गहना लेते हैं, तो धातु कीमत ₹1,68,791, 12 प्रतिशत assumption मेकिंग चार्ज ₹20,255 और उस पर 3 प्रतिशत GST ₹5,671 जोड़कर कुल बिल करीब ₹1,94,717 बनेगा। पुराने सोने का मूल्य घटाने पर जेब से करीब ₹84,440 देने पड़ेंगे। यही हिसाब यह कैलकुलेटर आपके वजन, कटौती और मेकिंग के साथ तुरंत करके देता है। ध्यान रखें कि कटौती प्रतिशत और मेकिंग चार्ज पहले से पूछकर लिखित में लेना सबसे सुरक्षित तरीका है, क्योंकि यही दो आंकड़े पूरे सौदे को सस्ता या महंगा बनाते हैं। बिल पर पुराने सोने का वजन, शुद्धता, कटौती, नए गहने का वजन, मेकिंग और GST अलग-अलग दर्ज करवाएं, ताकि बाद में कोई भ्रम न रहे। अगर कोई ज्वेलर कटौती बहुत ज्यादा बताए, तो दूसरे ज्वेलर से भी वही हिसाब करवाकर तुलना करना समझदारी है।", "howToSteps": [{"step": "पुराने सोने का वजन डालें", "description": "पुराने गहने का वजन ग्राम में भरें, डिफॉल्ट 10 ग्राम है।"}, {"step": "कटौती प्रतिशत भरें", "description": "ज्वेलर जो कटौती बता रहा है वह प्रतिशत डालें, डिफॉल्ट 2% सिर्फ assumption है।"}, {"step": "नए गहने का विवरण डालें", "description": "नए गहने का वजन और मेकिंग चार्ज प्रतिशत भरें।"}, {"step": "शुद्ध देय राशि देखें", "description": "कुल बिल से पुराने सोने का मूल्य घटाकर जेब से देने वाली रकम देखें।"}], "faqs": [{"question": "पुराने सोने पर कटौती क्यों होती है?", "answer": "ज्वेलर शुद्धता की जांच, पिघलाने की प्रक्रिया और वजन में संभावित कमी के नाम पर कटौती करता है। प्रतिशत हर दुकान पर अलग होता है, इसलिए पहले पूछकर तुलना करें।"}, {"question": "Exchange में भाव किस दिन का लगता है?", "answer": "आमतौर पर उसी दिन का बोर्ड भाव लगता है जिस दिन सौदा होता है। 30 दिसंबर 2026 शाम को IBJA 22K भाव ₹1,12,527 प्रति 10 ग्राम था।"}, {"question": "मेकिंग चार्ज वापस मिलता है क्या?", "answer": "नहीं, पुराने गहने का मेकिंग चार्ज वापस नहीं मिलता। मूल्य सिर्फ धातु के वजन और शुद्धता पर बनता है, नए गहने पर मेकिंग फिर से लगती है।"}, {"question": "GST किस पर लगेगा?", "answer": "नए गहने के बिल पर GST लगता है। बिल पर GST की गणना कैसे की गई है, यह ज्वेलर से लिखित में समझकर ही भुगतान करें।"}], "relatedCalculators": ["gold-purity-weight-converter-calculator", "gold-investment-calculator", "gst-calculator"], "methodology": "पुराने सोने का मूल्य = वजन × प्रति ग्राम भाव × (1 − कटौती%/100)। नया बिल = (नया वजन × भाव + मेकिंग) × 1.03 GST। शुद्ध देय = नया बिल − पुराने सोने का मूल्य।", "primaryKeyword": "purana sona exchange mein kitna katega", "authorName": "Harsh Raj", "lastUpdated": "2026-12-31"},
      {"id": "silver-gst-making-charges-calculator", "name": "Silver GST Making Charges Calculator", "seoTitle": "Silver GST Making Charges Calculator 2026 - Chandi Bill GST Making | MoneyCal", "hinglishTitle": "चांदी के बिल में GST+making कितना?", "description": "चांदी का वजन, प्रति किलो भाव और मेकिंग प्रतिशत डालकर बिल का पूरा ब्रेकअप — धातु, मेकिंग और 3% GST — जानें।", "keywords": ["silver gst making charges", "chandi ke bill mein gst making kitna", "silver jewellery bill calculator", "chandi making charges percent", "silver price with gst"], "category": "Banking & Finance Tools", "introduction": "चांदी के गहने या बर्तन खरीदते समय बिल तीन हिस्सों में बनता है — धातु की कीमत, मेकिंग चार्ज और GST। ज्यादातर खरीदार सिर्फ प्रति किलो भाव पूछते हैं, लेकिन असली अंतर मेकिंग चार्ज से आता है, जो डिज़ाइन और कारीगरी के हिसाब से हर ज्वेलर पर अलग होता है। 29 दिसंबर 2026 की शाम IBJA के हिसाब से 999 चांदी ₹1,48,028 प्रति किलो थी। इस भाव पर मेकिंग का हर प्रतिशत बड़ी रकम बनता है, और अंत में कुल पर 3% GST लगता है। बिल का क्रम समझ लें तो ज्वेलर की हर मद आप खुद जांच सकते हैं।\n\nउदाहरण देखिए। 500 ग्राम चांदी लें तो धातु कीमत ₹74,014 होगी। मेकिंग 10% लगाएं तो ₹7,401 और जुड़ेंगे, उप-योग ₹81,415 बनेगा। इस पर 3% GST यानी ₹2,442 लगकर कुल बिल करीब ₹83,858 होगा। अगर दूसरा ज्वेलर मेकिंग 15% मांगे तो बिल करीब ₹87,671 तक जाएगा — एक ही वजन पर करीब ₹3,813 का अंतर सिर्फ मेकिंग से आ गया। यही ब्रेकअप यह कैलकुलेटर आपके वजन, भाव और मेकिंग प्रतिशत से निकालता है, ताकि दुकान पर जाने से पहले आप सही रकम जान लें।\n\nतीन सावधानियां रखें। पहला, मेकिंग प्रतिशत में है या प्रति ग्राम फ्लैट, यह पहले पूछें। दूसरा, बिल पर वजन, शुद्धता, मेकिंग और GST अलग-अलग लिखवाएं। तीसरा, बेचते समय मेकिंग और GST वापस नहीं मिलते, इसलिए निवेश के उद्देश्य से खरीद रहे हैं तो कम मेकिंग वाला विकल्प चुनें।", "howToSteps": [{"description": "चांदी का कुल वजन ग्राम में भरें, डिफॉल्ट 500 ग्राम है।", "step": "वजन डालें"}, {"description": "प्रति किलो भाव डालें, डिफॉल्ट IBJA का ₹1,48,028 है।", "step": "भाव भरें"}, {"description": "ज्वेलर जितना मेकिंग चार्ज मांग रहा है, वह प्रतिशत भरें।", "step": "मेकिंग प्रतिशत डालें"}, {"description": "धातु, मेकिंग, GST और कुल बिल अलग-अलग दिखेगा।", "step": "बिल ब्रेकअप देखें"}], "faqs": [{"answer": "GST 3% है और धातु कीमत व मेकिंग चार्ज के कुल पर लगता है। बिल में यह अलग मद के रूप में दिखना चाहिए।", "question": "चांदी पर GST कितना और किस पर लगता है?"}, {"answer": "यह डिज़ाइन और कारीगरी पर निर्भर है — साधारण वस्तुओं पर कम और भारी डिज़ाइन पर ज्यादा। दो-तीन ज्वेलर्स से प्रतिशत पूछकर तुलना करें।", "question": "मेकिंग चार्ज कितना होना चाहिए?"}, {"answer": "नहीं। बायबैक धातु मूल्य पर होता है, इसलिए मेकिंग और GST खरीद की लागत बनकर रह जाते हैं।", "question": "बेचते समय मेकिंग और GST वापस मिलते हैं?"}, {"answer": "कुल मेकिंग रकम को धातु कीमत से भाग देकर प्रतिशत निकाल लें और वही प्रतिशत कैलकुलेटर में डालें, या ज्वेलर से प्रतिशत में दर पूछें।", "question": "मेकिंग फ्लैट प्रति ग्राम हो तो क्या करें?"}], "relatedCalculators": ["gst-calculator", "gold-investment-calculator", "gram-to-tola-converter"], "methodology": "धातु कीमत = वजन (ग्राम) × भाव प्रति किलो/1000। मेकिंग = धातु कीमत × मेकिंग%। GST = (धातु + मेकिंग) × 3%। कुल बिल = धातु + मेकिंग + GST।", "primaryKeyword": "chandi ke bill mein gst making kitna", "authorName": "Harsh Raj", "lastUpdated": "2026-12-30"},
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
      { id: 'gold-etf-vs-physical-calculator', name: 'Gold ETF vs Physical Gold ROI Calculator', seoTitle: 'Gold ETF vs Physical Gold Calculator 2027 — Return, Tax Hisab', hinglishTitle: 'Gold ETF या असली सोना — किसमें रिटर्न ज़्यादा?', description: 'Gold ETF calculator 2027: ETF expense ratio aur tax banam physical gold ke GST-making kharch ke baad shudh return compare karein. ₹1 lakh se hisaab free, bina login.', keywords: ['gold etf calculator', 'gold etf vs physical gold calculator', 'gold vs etf calculator', 'gold investment calculator india', 'physical gold return calculator'], category: 'FinTech & Payments', primaryKeyword: 'gold etf vs physical gold calculator', introduction: 'Gold ETF vs physical gold calculator ek hi rakam aur sone ki ek hi badhat par dono ka shudh return compare karta hai. Physical gold me kharid par 3% GST aur gehno me making charge pehle din se lagat badha deta hai, jabki Gold ETF me salana expense ratio (aam taur par 0.35–0.81%) NAV se katta hai aur demat khata chahiye. Tax dono par 12 mahine se zyada rakhne par 12.5% LTCG (cess alag) hai. Udaharan: ₹2 lakh, 5 saal, sone ki badhat salana 9% — ETF ka shudh mulya aam taur par gehno wale sone se aage rehta hai kyunki making charge wapas nahi milta; lekin shaadi-upyog ke liye gehno ki zaroorat alag baat hai. Apni rakam, avadhi aur badhat ka anumaan daalkar antar khud dekhein — badhat anumaan hai, guarantee nahi.', faqs: [{ question: 'Gold ETF behtar hai ya physical gold?', answer: 'Sirf nivesh ke nazariye se Gold ETF aam taur par sasta padta hai — na making charge, na rakhne ki chinta. Gehne upyog ke liye hain, shudh return ke liye nahi.' }, { question: 'Gold ETF par tax kitna lagta hai?', answer: '12 mahine se zyada rakhne par gain par 12.5% LTCG (cess alag); usse pehle bechne par slab dar lagti hai.' }, { question: 'Physical gold me return kam kyun padta hai?', answer: 'Kharid par 3% GST aur making charge lagat badhate hain, aur bechte samay making wapas nahi milti.' }], relatedCalculators: ['gold-investment-calculator', 'sovereign-gold-bond-vs-gold-etf-calculator', 'capital-gains-tax-advanced-calculator'] },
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
      {"id": "gold-jewellery-bill-calculator", "name": "Gold Jewellery Bill Calculator", "seoTitle": "Gold Jewellery Bill Calculator - Making Charge GST Ke Saath Bill | MoneyCal", "hinglishTitle": "सोने के गहने का बिल कितना बनेगा? हिसाब", "description": "गहने का वजन, कैरेट भाव, मेकिंग चार्ज और वैस्टेज डालकर GST समेत पूरा बिल निकालें — ज्वैलर के बिल से मिलान करने के लिए।", "keywords": ["gold jewellery bill calculator", "sona gahna bill hisab", "making charge gst bill hindi", "jewellery bill check calculator", "gold bill calculator india"], "category": "Personal Finance", "introduction": "गहने का बिल सिर्फ सोने के भाव से नहीं बनता — उसमें मेकिंग चार्ज, कभी-कभी वैस्टेज और फिर 3% GST जुड़ता है। 28 दिसंबर 2026 के हिसाब से दिल्ली में 24 कैरेट बोर्ड भाव करीब ₹12,610 प्रति ग्राम और 22 कैरेट का करीब ₹11,559 प्रति ग्राम (24K × 22/24) रहा। गहने ज्यादातर 22 कैरेट के बनते हैं, इसलिए बिल की जांच हमेशा 22K भाव से करें।\n\nउदाहरण लें: 10 ग्राम का 22 कैरेट हार। सोने की कीमत ₹1,15,592, मेकिंग 14% यानी ₹16,183, वैस्टेज 2% यानी ₹2,312 — GST से पहले कुल ₹1,34,087 और 3% GST ₹4,023 जोड़कर बिल करीब ₹1,38,110 बनेगा। अगर ज्वैलर मेकिंग की जगह फ्लैट प्रति ग्राम चार्ज लगाता है तो तरीका बदल जाता है — यह कैलकुलेटर प्रतिशत वाला तरीका इस्तेमाल करता है, जो सबसे आम है।\n\nबिल लेते समय तीन चीजें लिखित में जरूर देखें: शुद्ध वजन (पत्थर घटाकर), उस दिन का प्रति ग्राम भाव, और मेकिंग व GST की अलग-अलग रकम। BIS हॉलमार्क वाला गहना ही लें, ताकि शुद्धता पर विवाद न हो। पुराना सोना एक्सचेंज कर रहे हों तो उसकी कटौती अलग पंक्ति में दिखनी चाहिए।", "howToSteps": [{"step": "शुद्ध वजन डालें", "description": "पत्थर और मीनाकारी घटाकर सोने का वजन ग्राम में भरें।"}, {"step": "कैरेट भाव भरें", "description": "22 कैरेट के लिए प्रति ग्राम भाव डालें, डिफॉल्ट ₹11,559 है।"}, {"step": "मेकिंग व वैस्टेज डालें", "description": "ज्वैलर जितना प्रतिशत कहे, वही भरें।"}, {"step": "GST समेत बिल जांचें", "description": "कुल बिल की तुलना ज्वैलर के बिल से पंक्ति-दर-पंक्ति करें।"}], "faqs": [{"question": "गहनों पर GST कितना लगता है?", "answer": "सोने के मूल्य और मेकिंग समेत कुल मूल्य पर 3% GST लगता है। बिल में GST अलग दिखना चाहिए।"}, {"question": "मेकिंग चार्ज कितना होना चाहिए?", "answer": "कोई तय दर नहीं है; साधारण गहनों में 8-15% और डिजाइनर गहनों में इससे ज्यादा आम है। खरीद से पहले प्रतिशत लिखित में तय करें।"}, {"question": "वैस्टेज चार्ज क्या होता है?", "answer": "बनावट में सोने की छीजन के नाम पर लिया जाने वाला प्रतिशत। आधुनिक मशीन-मेड गहनों में यह कम या शून्य भी हो सकता है — पहले पूछें।"}, {"question": "22 कैरेट का भाव 24 कैरेट से कैसे निकालें?", "answer": "24K भाव × 22/24। ₹12,610 × 22/24 = करीब ₹11,559 प्रति ग्राम।"}], "relatedCalculators": ["gold-making-charges-calculator", "gold-loan-per-gram-value-calculator", "gold-investment-calculator"], "methodology": "सोने की कीमत = शुद्ध वजन × प्रति ग्राम कैरेट भाव। मेकिंग = सोने की कीमत × मेकिंग%। वैस्टेज = सोने की कीमत × वैस्टेज%। GST = (सोना + मेकिंग + वैस्टेज) का 3%। कुल बिल = योग + GST।", "primaryKeyword": "gold jewellery bill calculator", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
      {"id": "pm-kisan-benefit-year-tracker-calculator", "name": "PM Kisan Benefit Year Tracker Calculator", "seoTitle": "PM Kisan Benefit Tracker - Ab Tak Kul Kitni Kist Mili Hisab | MoneyCal", "hinglishTitle": "PM Kisan में अब तक कुल कितना पैसा मिला?", "description": "कितनी किस्तें मिल चुकी हैं और कितनी छूट गईं, डालकर PM Kisan में अब तक मिला कुल लाभ, सालाना ₹6,000 का हिसाब और छूटी रकम निकालें।", "keywords": ["pm kisan total benefit", "pm kisan kitni kist mili", "pm kisan 6000 per year calculator", "pm kisan missed installment hindi", "pm kisan paisa hisab"], "category": "Personal Finance", "introduction": "PM Kisan सम्मान निधि में पात्र किसान परिवार को साल में ₹6,000 मिलते हैं — तीन किस्तों में ₹2,000-₹2,000 करके, सीधे बैंक खाते में DBT से। योजना फरवरी 2019 से चल रही है और 29 दिसंबर 2026 की स्थिति में 24वीं किस्त 30 अक्टूबर 2026 को जारी हो चुकी है, जिसमें ₹18,690 करोड़ से अधिक राशि 9.34 करोड़ से अधिक किसानों को मिली। 25वीं किस्त की तारीख अभी घोषित नहीं हुई है; उसकी अवधि दिसंबर 2026 से मार्च 2027 है।\n\nकई किसानों को बीच में eKYC, भूमि अभिलेख (land seeding) या बैंक खाते की NPCI मैपिंग अटकने से कुछ किस्तें नहीं मिलीं। यह कैलकुलेटर वही हिसाब साफ करता है: आपको कुल कितनी किस्तें मिलनी चाहिए थीं, कितनी मिलीं, कितनी छूटीं और छूटी किस्तों की रकम कितनी बनती है। उदाहरण के लिए, अगर आप 2021 से जुड़े हैं और 15 किस्तों की अवधि में 12 मिली हैं, तो मिला लाभ ₹24,000 और छूटी रकम ₹6,000 होगी।\n\nछूटी किस्त हमेशा के लिए गई नहीं होती — कई मामलों में कारण ठीक करने पर रुकी किस्तें बाद में एक साथ जारी होती हैं, पर यह राज्य और केंद्र के सत्यापन पर निर्भर है, गारंटी नहीं। इसलिए पहले pmkisan.gov.in पर beneficiary status देखकर कारण जानें, फिर eKYC, land seeding या DBT मैपिंग जो भी pending दिखे उसे पूरा करें।", "howToSteps": [{"step": "कुल किस्त अवधि डालें", "description": "जब से आप योजना से जुड़े, तब से जारी कुल किस्तों की संख्या भरें।"}, {"step": "मिली किस्तें बताएं", "description": "बैंक खाते या status के हिसाब से मिली किस्तें डालें।"}, {"step": "छूटी रकम देखें", "description": "कैलकुलेटर मिला लाभ, सालाना औसत और छूटी रकम दिखाएगा।"}, {"step": "कारण जांचें", "description": "Status में eKYC/land seeding/DBT जो pending हो, उसे पूरा करें।"}], "faqs": [{"question": "PM Kisan में साल में कुल कितना मिलता है?", "answer": "₹6,000 प्रति वर्ष, तीन किस्तों में ₹2,000 करके। यह राशि पात्र किसान परिवार को मिलती है, प्रति व्यक्ति नहीं।"}, {"question": "25वीं किस्त कब आएगी?", "answer": "तारीख अभी घोषित नहीं हुई है। 25वीं किस्त की अवधि दिसंबर 2026 से मार्च 2027 है; आधिकारिक ऐलान pmkisan.gov.in और PIB से ही मानें।"}, {"question": "छूटी हुई किस्त बाद में मिल सकती है क्या?", "answer": "कई मामलों में कारण (eKYC, land seeding, DBT) ठीक होने पर रुकी किस्तें बाद में जारी हुई हैं, लेकिन यह सत्यापन पर निर्भर है — इसे गारंटी न समझें।"}, {"question": "24वीं किस्त कब और कितनी जारी हुई?", "answer": "24वीं किस्त 30 अक्टूबर 2026 को जारी हुई, जिसमें ₹18,690 करोड़ से अधिक राशि 9.34 करोड़ से अधिक किसान परिवारों को भेजी गई।"}], "relatedCalculators": ["kisan-credit-card-interest-subvention-calculator", "da-salary-increment-calculator", "pm-surya-ghar-subsidy-calculator"], "methodology": "मिला लाभ = मिली किस्तें × ₹2,000। अपेक्षित लाभ = कुल किस्त अवधि × ₹2,000। छूटी रकम = अपेक्षित − मिला। सालाना लाभ योजना नियम से ₹6,000 (3 × ₹2,000)।", "primaryKeyword": "pm kisan total benefit", "authorName": "Harsh Raj", "lastUpdated": "2026-12-29"},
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


// Tool SEO upgrades 2027-01-01 batch 1: top-10 priority tools (worked example, formula, FAQ).
const TOOL_SEO_OVERRIDES_2027: Record<string, Partial<Calculator>> = {
  "income-tax-calculator": {
    "seoUpgraded2027": true,
    "seoTitle": "Income Tax Calculator FY 2026-27 | Salary Tax Kitna? MoneyCal",
    "hinglishTitle": "₹15 लाख salary par income tax kitna lagega?",
    "description": "FY 2026-27 new regime mein ₹15,00,000 salary par tax ₹97,500 banta hai. Apni salary daalkar bina login slab-wise tax aur rebate turant jaanein, bilkul free.",
    "keywords": [
      "income tax calculator FY 2026-27",
      "salary par tax kitna lagega",
      "new regime tax calculator",
      "income tax slab 2027",
      "12 lakh tax free rebate",
      "standard deduction 75000",
      "tax calculator hindi"
    ],
    "primaryKeyword": "income tax calculator FY 2026-27",
    "introduction": "सैलरी बढ़ते ही सबसे बड़ा सवाल होता है कि हाथ में असल में कितना आएगा और टैक्स कितना कटेगा। यह कैलकुलेटर बिना लॉगिन के वही हिसाब स्लैब के हिसाब से करके देता है, ताकि आपको अंदाज़े पर नहीं, नंबर पर भरोसा हो। फॉर्मूला सरल है: टैक्सेबल इनकम = ग्रॉस सैलरी घटा स्टैंडर्ड डिडक्शन, फिर हर स्लैब पर उसी स्लैब की दर से टैक्स, उसके बाद रिबेट यदि लागू हो, और आखिर में 4% हेल्थ एंड एजुकेशन सेस। एक उदाहरण लेते हैं। मान्यता है कि आप नई व्यवस्था में हैं, FY 2026-27 के लिए वही स्लैब ढांचा लागू है जो FY 2025-26 में था, और सैलरी के अलावा कोई अन्य आय नहीं है। ग्रॉस सैलरी ₹15,00,000 हो तो ₹75,000 स्टैंडर्ड डिडक्शन के बाद टैक्सेबल इनकम ₹14,25,000 बनती है। स्लैब टैक्स इस प्रकार है: ₹4,00,000 तक शून्य, अगले ₹4,00,000 पर 5% यानी ₹20,000, अगले ₹4,00,000 पर 10% यानी ₹40,000, और बचे ₹2,25,000 पर 15% यानी ₹33,750। कुल स्लैब टैक्स ₹93,750 हुआ, इस पर 4% सेस ₹3,750 जोड़कर कुल टैक्स ₹97,500 बनता है। जेब पर असर यह है कि साल भर में लगभग ₹8,125 महीना टैक्स के रूप में कटेगा। ध्यान दें, यदि टैक्सेबल इनकम ₹12,00,000 तक हो तो धारा 87A रिबेट से टैक्स शून्य हो सकता है, इसलिए अपनी असली सैलरी डालकर ही अंतिम नंबर देखें।",
    "howToSteps": [
      {
        "step": "सैलरी डालें",
        "description": "साल भर की ग्रॉस सैलरी रुपये में भरें, जैसे ₹15,00,000।"
      },
      {
        "step": "व्यवस्था चुनें",
        "description": "नई व्यवस्था या पुरानी व्यवस्था चुनें। उदाहरण नई व्यवस्था पर आधारित है।"
      },
      {
        "step": "कटौती भरें",
        "description": "स्टैंडर्ड डिडक्शन और लागू कटौतियां भरें, नई व्यवस्था में स्टैंडर्ड डिडक्शन ₹75,000 मान्यता है।"
      },
      {
        "step": "टैक्स देखें",
        "description": "स्लैब के हिसाब से टैक्स, रिबेट, 4% सेस और कुल टैक्स तुरंत दिखेगा, बिना लॉगिन के।"
      }
    ],
    "faqs": [
      {
        "question": "₹15,00,000 सैलरी पर नई व्यवस्था में टैक्स कितना लगेगा?",
        "answer": "ऊपर वाली मान्यता पर टैक्सेबल इनकम ₹14,25,000, स्लैब टैक्स ₹93,750 और 4% सेस ₹3,750 मिलाकर कुल टैक्स ₹97,500 होगा।"
      },
      {
        "question": "क्या ₹12,75,000 सैलरी पर टैक्स शून्य हो सकता है?",
        "answer": "हां, मान्यता के हिसाब से ₹75,000 स्टैंडर्ड डिडक्शन के बाद टैक्सेबल इनकम ₹12,00,000 होगी, स्लैब टैक्स ₹60,000 बनेगा और धारा 87A रिबेट ₹60,000 तक मिलने से टैक्स शून्य हो सकता है। विशेष दर वाली आय पर रिबेट के नियम अलग हो सकते हैं।"
      },
      {
        "question": "स्टैंडर्ड डिडक्शन कितना मिलता है?",
        "answer": "उदाहरण में नई व्यवस्था के लिए ₹75,000 और पुरानी व्यवस्था के लिए आमतौर पर ₹50,000 माना गया है। अपने वित्त वर्ष के नियम जांचकर भरें।"
      },
      {
        "question": "4% सेस किस पर लगता है?",
        "answer": "सेस स्लैब टैक्स पर लगता है, पूरी सैलरी पर नहीं। उदाहरण में ₹93,750 का 4% यानी ₹3,750 सेस लगा है।"
      },
      {
        "question": "क्या यह कैलकुलेटर लॉगिन मांगता है?",
        "answer": "नहीं। सैलरी और व्यवस्था डालते ही परिणाम मिलता है। यह अनुमान है, अंतिम टैक्स आपकी असली आय, कटौतियों और उस साल के नियमों पर निर्भर करेगा।"
      }
    ],
    "methodology": "टैक्सेबल इनकम = ग्रॉस सैलरी - स्टैंडर्ड डिडक्शन - लागू कटौतियां। फिर स्लैब के हिसाब से टैक्स, धारा 87A रिबेट यदि लागू हो, और उसके बाद 4% सेस। उदाहरण में नई व्यवस्था, ₹75,000 स्टैंडर्ड डिडक्शन और FY 2025-26 वाला स्लैब ढांचा FY 2026-27 के लिए मान्यता के रूप में लिया गया है।",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "gst-calculator": {
    "seoUpgraded2027": true,
    "seoTitle": "GST Calculator 2027 | ₹10,000 Par GST Kitna? MoneyCal",
    "hinglishTitle": "₹10,000 par 18% GST kitna lagega?",
    "description": "₹10,000 ki keemat par 18% GST ₹1,800 aur kul bill ₹11,800 banta hai. GST jodna ho ya bill se nikalna ho, bina login rate daalkar turant hisaab jaanein.",
    "keywords": [
      "gst calculator",
      "10000 par gst kitna",
      "gst jodna kaise hai",
      "bill se gst kaise nikale",
      "18 percent gst calculator",
      "cgst sgst calculator hindi",
      "gst inclusive price calculator"
    ],
    "primaryKeyword": "gst calculator",
    "introduction": "दुकान या ऑनलाइन बिल देखते समय अक्सर उलझन होती है कि कीमत में GST कितना है और कुल देना कितना है। यह कैलकुलेटर बिना लॉगिन के दोनों हिसाब करता है: कीमत पर GST जोड़ना और GST समेत बिल से असली कीमत निकालना। फॉर्मूला याद रखना आसान है। GST जोड़ना हो तो GST राशि = कीमत गुणा GST दर भाग 100, और कुल बिल = कीमत जमा GST राशि। GST निकालना हो तो असली कीमत = कुल बिल गुणा 100 भाग (100 जमा GST दर)। एक उदाहरण लेते हैं। मान्यता है कि वस्तु पर GST दर 18% है, लेकिन असली दर वस्तु और सेवा के हिसाब से अलग हो सकती है, इसलिए बिल पर लिखा दर ही भरें। यदि कीमत ₹10,000 है तो 18% GST ₹1,800 बनेगा और कुल बिल ₹11,800 होगा। उल्टा हिसाब भी वैसा ही है: ₹11,800 के बिल को 1.18 से भाग दें तो असली कीमत ₹10,000 और GST ₹1,800 निकलता है। राज्य के अंदर की बिक्री में यह ₹1,800 आमतौर पर ₹900 CGST और ₹900 SGST में बंटता है। जेब पर असर सीधा है: दर गलत समझा तो बिल पर ₹1,800 तक का अंतर पड़ सकता है, इसलिए खरीद से पहले दर पक्का करना पैसा बचाता है।",
    "howToSteps": [
      {
        "step": "कीमत डालें",
        "description": "वस्तु की कीमत या GST समेत कुल बिल रुपये में भरें, जैसे ₹10,000।"
      },
      {
        "step": "GST दर चुनें",
        "description": "बिल पर लागू दर भरें। उदाहरण में 18% सिर्फ मान्यता है।"
      },
      {
        "step": "जोड़ना या निकालना चुनें",
        "description": "GST जोड़ना है या बिल में से GST अलग करना है, यह विकल्प चुनें।"
      },
      {
        "step": "बिल देखें",
        "description": "GST राशि, CGST-SGST बंटवारा और कुल बिल तुरंत दिखेगा।"
      }
    ],
    "faqs": [
      {
        "question": "₹10,000 पर 18% GST कितना होगा?",
        "answer": "₹10,000 का 18% यानी ₹1,800 GST लगेगा और कुल बिल ₹11,800 बनेगा। यह 18% दर सिर्फ उदाहरण की मान्यता है।"
      },
      {
        "question": "₹11,800 के बिल में GST कितना छिपा है?",
        "answer": "18% दर की मान्यता पर असली कीमत ₹11,800 भाग 1.18 = ₹10,000 है, इसलिए GST ₹1,800 है। बिल से सीधा 18% घटाना गलत तरीका है।"
      },
      {
        "question": "CGST और SGST कितना-कितना होगा?",
        "answer": "राज्य के अंदर की बिक्री में ₹1,800 GST आमतौर पर ₹900 CGST और ₹900 SGST में बंटता है। दूसरे राज्य की बिक्री में IGST लग सकता है।"
      },
      {
        "question": "₹2,000 पर 5% GST कितना बनेगा?",
        "answer": "₹2,000 का 5% यानी ₹100 GST लगेगा और कुल बिल ₹2,100 होगा, यदि उस वस्तु पर 5% दर लागू हो।"
      },
      {
        "question": "GST दर कैसे पता करें?",
        "answer": "दर वस्तु या सेवा पर निर्भर करती है। बिल, दुकान या सेवा देने वाले से दर पक्का करके वही दर कैलकुलेटर में भरें, अंदाज़े वाली दर न भरें।"
      }
    ],
    "methodology": "GST जोड़ना: GST = कीमत x दर/100, कुल = कीमत + GST। GST निकालना: असली कीमत = कुल बिल x 100/(100+दर)। उदाहरण में 18% दर सिर्फ मान्यता है, असली दर वस्तु के हिसाब से बदलती है।",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "emi-calculator": {
    "seoUpgraded2027": true,
    "seoTitle": "EMI Calculator 2027 | ₹10 Lakh Loan EMI Kitni? MoneyCal",
    "hinglishTitle": "₹10 lakh loan ki EMI kitni banegi?",
    "description": "₹10,00,000 loan, 10% byaj assumption aur 5 saal par EMI ₹21,247 banti hai. Loan, byaj aur samay daalkar bina login kul byaj turant jaanein, bilkul free.",
    "keywords": [
      "emi calculator",
      "10 lakh loan emi kitni",
      "loan emi calculator hindi",
      "home loan emi",
      "personal loan emi calculator",
      "kul byaj kitna lagega",
      "emi formula hindi"
    ],
    "primaryKeyword": "emi calculator",
    "introduction": "ऋण लेने से पहले सिर्फ EMI नहीं, कुल ब्याज जानना भी उतना ही ज़रूरी है, क्योंकि वही असली कीमत होती है। यह कैलकुलेटर बिना लॉगिन के ऋण राशि, ब्याज दर और समय डालते ही महीने की EMI और कुल ब्याज दोनों बता देता है। फॉर्मूला है: EMI = P गुणा r गुणा (1 जमा r) की घात n, भाग ((1 जमा r) की घात n घटा 1)। यहां P ऋण राशि है, r महीने की ब्याज दर है यानी साल की दर भाग 12 भाग 100, और n कुल किस्तों की संख्या है। एक उदाहरण लेते हैं। मान्यता है कि ऋण ₹10,00,000 है, ब्याज दर 10% सालाना है और समय 5 साल यानी 60 महीने है। असली दर बैंक, क्रेडिट स्कोर और ऋण के प्रकार पर निर्भर करेगी। इन नंबरों पर EMI लगभग ₹21,247 महीना बनती है। 60 किस्तों में कुल भुगतान लगभग ₹12,74,823 होगा, यानी ऋण के ऊपर लगभग ₹2,74,823 ब्याज जाएगा। जेब पर असर यह है कि हर महीने ₹21,247 का पक्का खर्च जुड़ जाएगा, इसलिए EMI सैलरी के हिसाब से आरामदायक होनी चाहिए। समय बढ़ाने से EMI घटेगी लेकिन कुल ब्याज बढ़ जाएगा, यह संतुलन कैलकुलेटर में बदल-बदलकर देखें।",
    "howToSteps": [
      {
        "step": "ऋण राशि डालें",
        "description": "कितना ऋण लेना है वह भरें, जैसे ₹10,00,000।"
      },
      {
        "step": "ब्याज दर भरें",
        "description": "बैंक की दी हुई सालाना ब्याज दर भरें। उदाहरण में 10% सिर्फ मान्यता है।"
      },
      {
        "step": "समय चुनें",
        "description": "ऋण कितने साल के लिए है वह चुनें, जैसे 5 साल यानी 60 किस्तें।"
      },
      {
        "step": "EMI और ब्याज देखें",
        "description": "महीने की EMI, कुल भुगतान और कुल ब्याज तुरंत दिखेगा।"
      }
    ],
    "faqs": [
      {
        "question": "₹10,00,000 ऋण की 5 साल में EMI कितनी होगी?",
        "answer": "10% सालाना ब्याज की मान्यता पर EMI लगभग ₹21,247 महीना होगी और 60 किस्तों में कुल भुगतान लगभग ₹12,74,823 होगा।"
      },
      {
        "question": "इस ऋण पर कुल ब्याज कितना जाएगा?",
        "answer": "कुल भुगतान ₹12,74,823 में से ऋण ₹10,00,000 घटा दें तो कुल ब्याज लगभग ₹2,74,823 बनता है।"
      },
      {
        "question": "EMI का फॉर्मूला क्या है?",
        "answer": "EMI = P x r x (1+r)^n / ((1+r)^n - 1), जहां P ऋण है, r महीने की ब्याज दर है और n कुल किस्तें हैं।"
      },
      {
        "question": "समय बढ़ाने से क्या होता है?",
        "answer": "समय बढ़ाने से महीने की EMI कम होती है, लेकिन ब्याज ज़्यादा समय तक लगता है इसलिए कुल ब्याज बढ़ जाता है। दोनों नंबर साथ देखकर फैसला लें।"
      },
      {
        "question": "क्या प्रोसेसिंग फीस भी EMI में शामिल है?",
        "answer": "नहीं। प्रोसेसिंग फीस, बीमा और अन्य खर्च अलग होते हैं। बैंक से कुल खर्च लिखित में लेकर कैलकुलेटर के ब्याज के साथ जोड़कर देखें।"
      }
    ],
    "methodology": "EMI = P x r x (1+r)^n / ((1+r)^n - 1), जहां r = सालाना दर/12/100 और n = साल x 12। उदाहरण में ₹10,00,000 ऋण, 10% दर की मान्यता और 60 महीने लिए गए हैं। प्रोसेसिंग फीस और अन्य खर्च शामिल नहीं हैं।",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "sip-calculator": {
    "seoUpgraded2027": true,
    "seoTitle": "SIP Calculator 2027 | ₹5,000 SIP Se Kitna Banega? MoneyCal",
    "hinglishTitle": "₹5,000 ki SIP se 10 saal mein kitna banega?",
    "description": "₹5,000 mahina SIP, 10 saal aur 12% return assumption par lagbhag ₹11,61,695 ban sakta hai. Bina login apni SIP ka andaza turant jaanein, bilkul free mein.",
    "keywords": [
      "sip calculator",
      "5000 sip 10 saal kitna banega",
      "mutual fund sip calculator hindi",
      "sip return calculator",
      "mahina sip kitni karein",
      "sip formula hindi",
      "sip se crore kaise bane"
    ],
    "primaryKeyword": "sip calculator",
    "introduction": "हर महीने थोड़ा-थोड़ा निवेश करके बड़ा लक्ष्य बनाना ही SIP का असली फायदा है, लेकिन सवाल हमेशा यह रहता है कि आखिर में कितना बनेगा। यह कैलकुलेटर बिना लॉगिन के महीने की SIP, समय और उम्मीद वाला रिटर्न डालते ही अंदाज़ा बता देता है। फॉर्मूला है: भविष्य मूल्य = P गुणा (((1 जमा i) की घात n घटा 1) भाग i) गुणा (1 जमा i)। यहां P महीने की SIP है, i महीने का रिटर्न है यानी साल का रिटर्न भाग 12 भाग 100, और n कुल किस्तों की संख्या है। एक उदाहरण लेते हैं। मान्यता है कि आप हर महीने ₹5,000 की SIP 10 साल यानी 120 महीने करते हैं और रिटर्न 12% सालाना रहता है। यह रिटर्न पक्का नहीं है, बाज़ार के हिसाब से कम या ज़्यादा हो सकता है। इन नंबरों पर कुल निवेश ₹6,00,000 होगा और अंदाज़ा मूल्य लगभग ₹11,61,695 बनेगा, यानी लगभग ₹5,61,695 का मुनाफा। जेब पर असर यह है कि हर महीने सिर्फ ₹5,000 अलग रखने से 10 साल में लगभग दुगनी राशि का अंदाज़ा बनता है। समय जितना लंबा होगा, कंपाउंडिंग का असर उतना बड़ा होगा, इसलिए जल्दी शुरू करना राशि बढ़ाने जितना ही काम करता है।",
    "howToSteps": [
      {
        "step": "महीने की SIP डालें",
        "description": "हर महीने कितना निवेश करेंगे वह भरें, जैसे ₹5,000।"
      },
      {
        "step": "समय चुनें",
        "description": "कितने साल SIP चलेगी वह चुनें, जैसे 10 साल यानी 120 किस्तें।"
      },
      {
        "step": "रिटर्न की मान्यता भरें",
        "description": "उम्मीद वाला सालाना रिटर्न भरें। उदाहरण में 12% सिर्फ मान्यता है, गारंटी नहीं।"
      },
      {
        "step": "अंदाज़ा मूल्य देखें",
        "description": "कुल निवेश, अंदाज़ा मुनाफा और कुल मूल्य तुरंत दिखेगा।"
      }
    ],
    "faqs": [
      {
        "question": "₹5,000 की SIP 10 साल में कितना बन सकती है?",
        "answer": "12% सालाना रिटर्न की मान्यता पर कुल निवेश ₹6,00,000 और अंदाज़ा मूल्य लगभग ₹11,61,695 होगा, यानी लगभग ₹5,61,695 मुनाफा। रिटर्न पक्का नहीं है।"
      },
      {
        "question": "यदि रिटर्न 10% ही रहा तो क्या होगा?",
        "answer": "उसी ₹5,000 SIP और 10 साल पर 10% रिटर्न की मान्यता से अंदाज़ा मूल्य लगभग ₹10,32,760 होगा। इसलिए रिटर्न की मान्यता बदलकर भी हिसाब देखें।"
      },
      {
        "question": "SIP का फॉर्मूला क्या है?",
        "answer": "भविष्य मूल्य = P x (((1+i)^n - 1)/i) x (1+i), जहां P महीने की SIP, i महीने का रिटर्न और n कुल किस्तें हैं।"
      },
      {
        "question": "क्या SIP में रिटर्न पक्का मिलता है?",
        "answer": "नहीं। म्यूचुअल फंड बाज़ार से जुड़ा होता है, रिटर्न कम या ज़्यादा हो सकता है और निवेश पर जोखिम रहता है। कैलकुलेटर सिर्फ अंदाज़ा देता है।"
      },
      {
        "question": "SIP जल्दी शुरू करना क्यों फायदेमंद है?",
        "answer": "ज़्यादा समय मिलने पर कंपाउंडिंग ज़्यादा काम करती है, इसलिए छोटी SIP भी लंबे समय में बड़ी राशि का अंदाज़ा दे सकती है।"
      }
    ],
    "methodology": "भविष्य मूल्य = P x (((1+i)^n - 1)/i) x (1+i), जहां i = सालाना रिटर्न/12/100 और n = साल x 12। उदाहरण में ₹5,000 महीना, 10 साल और 12% रिटर्न की मान्यता है। टैक्स, एग्ज़िट लोड और खर्च अनुपात शामिल नहीं हैं, रिटर्न की कोई गारंटी नहीं है।",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "fd-calculator": {
    "seoUpgraded2027": true,
    "seoTitle": "FD Calculator 2027 | ₹1 Lakh FD Par Kitna Milega? MoneyCal",
    "hinglishTitle": "₹1 lakh ki FD par 5 saal mein kitna milega?",
    "description": "₹1,00,000 ki FD, 7% byaj assumption aur 5 saal par lagbhag ₹1,41,478 mil sakta hai. Bina login apni FD ki maturity aur byaj turant jaanein, bilkul free.",
    "keywords": [
      "fd calculator",
      "1 lakh fd 5 saal kitna milega",
      "fixed deposit calculator hindi",
      "fd maturity calculator",
      "fd byaj calculator",
      "bank fd return",
      "fd par tax kitna"
    ],
    "primaryKeyword": "fd calculator",
    "introduction": "FD में पैसा रखने से पहले हर कोई जानना चाहता है कि मैच्योरिटी पर हाथ में कितना आएगा। यह कैलकुलेटर बिना लॉगिन के राशि, ब्याज दर और समय डालते ही मैच्योरिटी मूल्य और कुल ब्याज बता देता है। फॉर्मूला है: मैच्योरिटी = P गुणा (1 जमा r भाग n) की घात (n गुणा t)। यहां P जमा राशि है, r सालाना ब्याज दर है, n साल में कितनी बार ब्याज जुड़ता है, और t समय सालों में है। भारत में आमतौर पर FD ब्याज हर तीन महीने यानी साल में 4 बार जुड़ता है। एक उदाहरण लेते हैं। मान्यता है कि आप ₹1,00,000 की FD 7% सालाना ब्याज पर 5 साल के लिए करते हैं और ब्याज हर तीन महीने जुड़ता है। असली दर बैंक, समय और उम्र के हिसाब से अलग होगी, इसलिए बैंक की असली दर ही भरें। इन नंबरों पर मैच्योरिटी लगभग ₹1,41,478 होगी, यानी लगभग ₹41,478 ब्याज मिलेगा। जेब पर असर यह है कि बिना बाज़ार जोखिम के राशि धीरे-धीरे बढ़ती है, लेकिन ब्याज पर आपके टैक्स स्लैब के हिसाब से टैक्स लगेगा। इसलिए मैच्योरिटी के साथ टैक्स के बाद बची राशि भी समझकर FD चुनें।",
    "howToSteps": [
      {
        "step": "FD राशि डालें",
        "description": "कितनी राशि जमा करनी है वह भरें, जैसे ₹1,00,000।"
      },
      {
        "step": "ब्याज दर भरें",
        "description": "बैंक की असली सालाना दर भरें। उदाहरण में 7% सिर्फ मान्यता है।"
      },
      {
        "step": "समय चुनें",
        "description": "FD कितने साल के लिए है वह चुनें, जैसे 5 साल।"
      },
      {
        "step": "मैच्योरिटी देखें",
        "description": "मैच्योरिटी मूल्य और कुल ब्याज तुरंत दिखेगा, टैक्स अलग से लगेगा।"
      }
    ],
    "faqs": [
      {
        "question": "₹1,00,000 की FD 5 साल में कितना देगी?",
        "answer": "7% सालाना ब्याज की मान्यता और हर तीन महीने कंपाउंडिंग पर मैच्योरिटी लगभग ₹1,41,478 होगी, यानी लगभग ₹41,478 ब्याज मिलेगा।"
      },
      {
        "question": "FD का फॉर्मूला क्या है?",
        "answer": "मैच्योरिटी = P x (1 + r/n)^(n x t), जहां P राशि, r सालाना दर, n साल में कंपाउंडिंग की संख्या और t साल हैं।"
      },
      {
        "question": "क्या FD ब्याज पर टैक्स लगता है?",
        "answer": "हां। FD ब्याज आपकी आय में जुड़ता है और आपके टैक्स स्लैब के हिसाब से टैक्स लगता है। बैंक नियमों के हिसाब से TDS भी काट सकता है।"
      },
      {
        "question": "समय से पहले FD तोड़ने पर क्या होगा?",
        "answer": "आमतौर पर बैंक जुर्माना लगाता है और ब्याज कम मिल सकता है। FD करने से पहले बैंक के समय से पहले निकासी के नियम ज़रूर पढ़ें।"
      },
      {
        "question": "वरिष्ठ नागरिक को ज़्यादा ब्याज मिलता है क्या?",
        "answer": "कई बैंक वरिष्ठ नागरिक को आम दर से कुछ ज़्यादा दर देते हैं, लेकिन यह बैंक पर निर्भर है। कैलकुलेटर में वही दर भरें जो बैंक आपको दे रहा है।"
      }
    ],
    "methodology": "मैच्योरिटी = P x (1 + r/n)^(n x t), जहां n=4 यानी हर तीन महीने कंपाउंडिंग। उदाहरण में ₹1,00,000, 7% दर की मान्यता और 5 साल लिए गए हैं। यह टैक्स से पहले का अंदाज़ा है, असली दर बैंक के हिसाब से अलग होगी।",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "ppf-calculator": {
    "seoUpgraded2027": true,
    "id": "ppf-calculator",
    "seoTitle": "PPF Calculator 2027: 7.1% पर ₹1.5 लाख से ₹40.68 लाख",
    "hinglishTitle": "PPF me har saal 1.5 lakh jama karne par 15 saal me kitna milega?",
    "description": "PPF Calculator 2027: 7.1% ब्याज पर हर साल ₹1,50,000 जमा करें तो 15 साल में करीब ₹40,68,209 बन सकते हैं। मैच्योरिटी, ब्याज और टैक्स-फ्री रिटर्न तुरंत जानें।",
    "keywords": [
      "PPF calculator",
      "PPF calculator 2027",
      "PPF maturity calculator",
      "PPF interest rate 7.1%",
      "public provident fund calculator",
      "PPF me kitna milega",
      "PPF tax free return"
    ],
    "introduction": "PPF यानी Public Provident Fund उन लोगों के लिए है जो बिना शेयर बाजार के उतार-चढ़ाव के, सरकार समर्थित योजना में लंबी अवधि के लिए पैसा रखना चाहते हैं। जनवरी से मार्च 2027 के लिए PPF ब्याज दर 7.1% सालाना ज्ञात है, लेकिन यह दर हर तिमाही सरकार बदल सकती है, इसलिए आगे की गणना में यही दर पूरे समय स्थिर मानना केवल एक अनुमान है। खाता सामान्यतः 15 साल के लिए होता है और बाद में पांच-पांच साल के लिए बढ़ाया जा सकता है। एक साल में न्यूनतम ₹500 और अधिकतम ₹1,50,000 जमा किया जा सकता है। उदाहरण मानिए कि आप हर साल 5 अप्रैल तक ₹1,50,000 जमा करते हैं और ब्याज दर पूरे 15 साल 7.1% रहती है। तब कुल जमा ₹22,50,000 होगा और मैच्योरिटी करीब ₹40,68,209 होगी, यानी करीब ₹18,18,209 ब्याज मिलेगा। Formula है: Maturity = P × [((1 + r)^n − 1) ÷ r] × (1 + r), जहां P सालाना जमा, r दशमलव में ब्याज दर और n साल हैं। PPF में ब्याज हर महीने की 5 तारीख के बाद के सबसे कम बैलेंस पर गिना जाता है और साल के अंत में जुड़ता है, इसलिए महीने की शुरुआत में जमा करना फायदेमंद रहता है। जमा, ब्याज और मैच्योरिटी पर मौजूदा नियमों में टैक्स लाभ मिलता है, फिर भी अपना टैक्स regime और ताजा नियम जरूर जांचें।",
    "howToSteps": [
      "हर साल PPF में जमा करने वाली रकम डालें, जो ₹500 से ₹1,50,000 के बीच हो।",
      "ब्याज दर जांचें; जनवरी-मार्च 2027 के लिए ज्ञात दर 7.1% सालाना है।",
      "अवधि चुनें, सामान्यतः 15 साल या extension सहित 20 और 25 साल।",
      "कुल जमा, अनुमानित ब्याज और मैच्योरिटी रकम देखकर जमा का समय तय करें।"
    ],
    "faqs": [
      {
        "question": "PPF की ब्याज दर 2027 में कितनी है?",
        "answer": "जनवरी से मार्च 2027 के लिए ज्ञात दर 7.1% सालाना है। सरकार हर तिमाही दर तय करती है, इसलिए आगे की दर बदल सकती है।"
      },
      {
        "question": "हर साल ₹1.5 लाख जमा करने पर 15 साल में कितना मिलेगा?",
        "answer": "अगर हर साल 5 अप्रैल तक ₹1,50,000 जमा हो और दर पूरे समय 7.1% रहे, तो मैच्योरिटी करीब ₹40,68,209 होगी। यह अनुमान है, गारंटी नहीं।"
      },
      {
        "question": "PPF में पैसा कब जमा करना सबसे अच्छा है?",
        "answer": "महीने की 5 तारीख तक जमा करना बेहतर है, क्योंकि ब्याज 5 तारीख के बाद के सबसे कम मासिक बैलेंस पर गिना जाता है।"
      },
      {
        "question": "क्या PPF का ब्याज टैक्स-फ्री होता है?",
        "answer": "मौजूदा नियमों में PPF जमा, ब्याज और मैच्योरिटी को टैक्स लाभ मिलता है। अपना regime और उस साल के नियम जांचकर ही दावा करें।"
      },
      {
        "question": "15 साल बाद PPF खाता बंद करना जरूरी है?",
        "answer": "नहीं, खाते को पांच-पांच साल के block में बढ़ाया जा सकता है। Extension के साथ या बिना जमा के विकल्प और निकासी नियम पहले समझ लें।"
      }
    ],
    "methodology": "गणना annuity-due formula से की गई है, जिसमें सालाना जमा साल की शुरुआत में माना गया है। जनवरी-मार्च 2027 की 7.1% दर को उदाहरण में पूरे समय स्थिर माना गया है; वास्तविक दर तिमाही समीक्षा से बदल सकती है। मासिक जमा पर परिणाम जमा की तारीख के अनुसार अलग होगा।",
    "primaryKeyword": "PPF calculator",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "hra-exemption-calculator": {
    "seoUpgraded2027": true,
    "id": "hra-exemption-calculator",
    "seoTitle": "HRA Exemption Calculator 2027: Tax-Free HRA जानें",
    "hinglishTitle": "Mere HRA ka kitna hissa tax-free hoga aur kitna taxable rahega?",
    "description": "HRA Calculator 2027: Basic ₹50,000, HRA ₹20,000 और किराया ₹18,000 हो तो metro में ₹13,000 महीना tax-free हो सकता है। तीनों limits के साथ पूरा हिसाब देखें।",
    "keywords": [
      "HRA exemption calculator",
      "HRA calculator 2027",
      "house rent allowance calculator",
      "HRA tax exemption",
      "metro non metro HRA",
      "HRA kitna tax free",
      "old tax regime HRA"
    ],
    "introduction": "अगर आपकी salary में HRA मिलता है और आप किराए के घर में रहते हैं, तो पुराने tax regime में HRA का एक हिस्सा tax-free हो सकता है। यह छूट पूरे HRA पर अपने आप नहीं मिलती। नियम कहता है कि तीन रकमों में से सबसे छोटी रकम ही exempt होगी। पहली रकम असली मिला हुआ HRA है। दूसरी रकम दिया गया किराया घटा Basic Salary और DA का 10% है। तीसरी रकम metro शहर में Basic और DA का 50%, जबकि non-metro शहर में 40% है। यहां salary का मतलब केवल Basic और लागू DA है, पूरा CTC नहीं। उदाहरण मानिए कि Basic ₹50,000 महीना, HRA ₹20,000 महीना और किराया ₹18,000 महीना है और शहर metro श्रेणी में आता है। तीनों limits होंगी ₹20,000, ₹18,000 − ₹5,000 = ₹13,000 और ₹50,000 का 50% = ₹25,000। सबसे छोटी रकम ₹13,000 है, इसलिए हर महीने ₹13,000 HRA tax-free और बाकी ₹7,000 taxable होगा। साल भर में exempt HRA ₹1,56,000 बनेगा। Formula है: Exempt HRA = तीनों limits में सबसे छोटी रकम। ध्यान रखें, नए tax regime में सामान्यतः HRA exemption नहीं मिलती, इसलिए regime चुनने से पहले दोनों विकल्पों का कुल tax तुलना करके देखें। किराया सच में दिया गया हो और उसके प्रमाण संभालकर रखें।",
    "howToSteps": [
      "Payslip से monthly Basic Salary और लागू DA डालें, पूरा CTC नहीं।",
      "हर महीने मिलने वाला असली HRA और दिया जाने वाला किराया डालें।",
      "अपने शहर के अनुसार metro या non-metro विकल्प चुनें और ताजा city list जांचें।",
      "तीनों limits में सबसे छोटी रकम को tax-free HRA मानकर taxable हिस्सा देखें।"
    ],
    "faqs": [
      {
        "question": "HRA exemption किस tax regime में मिलती है?",
        "answer": "HRA exemption सामान्यतः पुराने tax regime में मिलती है। नए regime में यह छूट उपलब्ध नहीं होती, इसलिए कुल tax की तुलना जरूरी है।"
      },
      {
        "question": "HRA की गणना में salary किसे कहते हैं?",
        "answer": "यहां salary का मतलब Basic Salary और लागू DA है। पूरा CTC, bonus या special allowance इस गणना में नहीं जोड़ा जाता।"
      },
      {
        "question": "Metro और non-metro में क्या अंतर है?",
        "answer": "तीसरी limit metro शहर में Basic और DA की 50% और non-metro शहर में 40% होती है। लागू शहर सूची ताजा नियमों से जांचें।"
      },
      {
        "question": "अगर किराया Basic के 10% से कम हो तो क्या होगा?",
        "answer": "तब किराया घटा Basic का 10% वाली limit बहुत कम या शून्य हो सकती है, इसलिए tax-free HRA भी उतना ही सीमित रहेगा।"
      },
      {
        "question": "क्या माता-पिता को किराया देकर HRA claim कर सकते हैं?",
        "answer": "अगर आप सच में उनके घर में रहते हैं और किराया देते हैं तो claim संभव हो सकता है, लेकिन भुगतान और दस्तावेज साफ रखें और tax सलाह लें।"
      }
    ],
    "methodology": "Exempt HRA तीन limits का minimum है: असली HRA, किराया घटा Basic और DA का 10%, तथा metro में 50% या non-metro में 40% Basic और DA। उदाहरण monthly आंकड़ों पर है और सालाना रकम के लिए 12 से गुणा किया गया है।",
    "primaryKeyword": "HRA exemption calculator",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "salary-calculator": {
    "seoUpgraded2027": true,
    "id": "salary-calculator",
    "seoTitle": "Salary Calculator 2027: ₹12 LPA CTC से In-Hand जानें",
    "hinglishTitle": "12 lakh CTC par har mahine bank account me kitni salary aayegi?",
    "description": "Salary Calculator 2027: ₹12,00,000 CTC, 50% Basic और PF कटौती के बाद in-hand करीब ₹85,396 महीना हो सकता है। CTC से take-home का पूरा breakup आसानी से देखें।",
    "keywords": [
      "salary calculator",
      "CTC to in hand salary calculator",
      "salary calculator 2027",
      "12 LPA in hand salary",
      "take home salary calculator India",
      "CTC breakup calculator",
      "monthly salary kitni hogi"
    ],
    "introduction": "Offer letter में लिखा CTC और हर महीने bank में आने वाली salary एक जैसी नहीं होती। CTC में employer का PF, gratuity जैसी रकम और कभी-कभी variable pay भी शामिल होता है, जो हर महीने हाथ में नहीं आता। इसलिए सही तुलना के लिए CTC से gross salary और फिर in-hand salary निकालना जरूरी है। उदाहरण मानिए कि CTC ₹12,00,000 सालाना है, Basic उसका 50% यानी ₹6,00,000 है, employer और employee दोनों का PF पूरे Basic पर 12% यानी ₹72,000-₹72,000 है, gratuity provision Basic का करीब 4.81% यानी ₹28,846 है और professional tax ₹2,400 सालाना माना गया है। पहले CTC से employer PF ₹72,000 और gratuity ₹28,846 घटाने पर gross salary करीब ₹10,99,154 बनेगी। फिर employee PF ₹72,000 और professional tax ₹2,400 घटाएं। इस उदाहरण में नए tax regime में ₹75,000 standard deduction के बाद taxable income करीब ₹10,24,154 रहती है और लागू rebate के कारण income tax शून्य माना गया है। तब सालाना in-hand करीब ₹10,24,754 और monthly in-hand करीब ₹85,396 होगा। Formula है: In-hand = CTC − employer PF − gratuity − employee PF − professional tax − income tax। असली रकम आपकी salary structure, PF ceiling, variable pay, राज्य के professional tax और चुने हुए tax regime पर निर्भर करेगी, इसलिए offer letter का breakup जरूर मिलाएं।",
    "howToSteps": [
      "Offer letter से सालाना CTC और variable pay अलग-अलग डालें।",
      "Basic Salary का प्रतिशत और PF पूरे Basic पर है या ceiling पर, यह चुनें।",
      "Gratuity, professional tax और अपना tax regime डालकर deductions जांचें।",
      "Gross salary, कुल कटौती और monthly in-hand रकम का breakup देखें।"
    ],
    "faqs": [
      {
        "question": "CTC और in-hand salary में अंतर क्यों होता है?",
        "answer": "CTC में employer PF, gratuity और अन्य लाभ शामिल होते हैं। In-hand वह रकम है जो employee PF, tax और अन्य कटौती के बाद bank में आती है।"
      },
      {
        "question": "₹12 लाख CTC पर monthly salary कितनी होगी?",
        "answer": "50% Basic, पूरे Basic पर PF और इस पेज के उदाहरण वाली मान्यताओं पर in-hand करीब ₹85,396 महीना होगा। Structure बदलते ही रकम बदलेगी।"
      },
      {
        "question": "PF salary से कितना कटता है?",
        "answer": "सामान्यतः employee PF Basic और लागू DA का 12% होता है, लेकिन कुछ कंपनियां wage ceiling पर PF काटती हैं। Payslip या offer breakup जांचें।"
      },
      {
        "question": "Gratuity हर महीने क्यों नहीं मिलती?",
        "answer": "Gratuity CTC में provision के रूप में दिखाई जा सकती है, लेकिन भुगतान eligibility पूरी होने पर नौकरी छोड़ते समय होता है, हर महीने नहीं।"
      },
      {
        "question": "Variable pay को monthly salary में जोड़ना चाहिए?",
        "answer": "नहीं, variable pay प्रदर्शन और कंपनी नीति पर निर्भर करता है और अक्सर बाद में मिलता है। Monthly खर्च की योजना fixed in-hand पर बनाएं।"
      }
    ],
    "methodology": "उदाहरण में Basic CTC का 50%, employer और employee PF पूरे Basic का 12% प्रत्येक, gratuity Basic का 15/26/12 हिस्सा और professional tax ₹2,400 सालाना माना गया है। Income tax नए regime की मान्यताओं पर शून्य लिया गया है; असली TDS structure और नियमों से बदलेगा।",
    "primaryKeyword": "salary calculator",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "credit-card-emi-calculator": {
    "seoUpgraded2027": true,
    "id": "credit-card-emi-calculator",
    "seoTitle": "Credit Card EMI Calculator 2027: GST सहित असली लागत",
    "hinglishTitle": "Credit card ki kharid EMI par karne se kul kitna extra dena padega?",
    "description": "Credit Card EMI Calculator 2027: ₹60,000 की खरीद 16% ब्याज पर 12 EMI में ₹5,444 महीना पड़ेगी और GST व fee सहित करीब ₹6,993 extra लगेगा। पूरा हिसाब देखें।",
    "keywords": [
      "credit card EMI calculator",
      "credit card EMI calculator India",
      "EMI calculator with GST",
      "no cost EMI calculator",
      "credit card interest calculator",
      "EMI par kitna extra lagega",
      "processing fee GST EMI"
    ],
    "introduction": "Credit card की बड़ी खरीद को EMI में बदलने से हर महीने का बोझ घटता है, लेकिन कुल कीमत बढ़ जाती है। केवल EMI देखकर फैसला करना गलती हो सकती है, क्योंकि ब्याज के साथ उस ब्याज पर 18% GST और processing fee पर भी GST लगता है। उदाहरण मानिए कि आप ₹60,000 की खरीद को 16% सालाना ब्याज पर 12 महीने की EMI में बदलते हैं और processing fee 1% यानी ₹600 है। Reducing balance formula से monthly EMI करीब ₹5,444 बनेगी। बारह EMI में कुल ब्याज करीब ₹5,326 होगा। इस ब्याज पर 18% GST करीब ₹959 लगेगा। Processing fee ₹600 और उस पर GST ₹108 अलग से जुड़ेगा। इस तरह खरीद की कीमत के ऊपर कुल extra लागत करीब ₹6,993 होगी और कुल भुगतान करीब ₹66,993 होगा। Formula है: EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), जहां P खरीद की रकम, r monthly ब्याज दर और n EMI की संख्या है। No-cost EMI में भी GST और fee बच सकते हैं, इसलिए offer की शर्तें पढ़ें। अगर आप पूरी रकम समय पर चुका सकते हैं, तो EMI में बदलना आमतौर पर महंगा पड़ेगा। Foreclosure charge और देर से भुगतान के charge भी पहले पूछ लें।",
    "howToSteps": [
      "EMI में बदलने वाली खरीद या बकाया रकम डालें।",
      "Bank के offer से सालाना ब्याज दर और EMI की अवधि डालें।",
      "Processing fee डालें और GST दर 18% मानकर कुल extra लागत देखें।",
      "No-cost EMI हो तो discount, GST और fee अलग-अलग जांचकर तुलना करें।"
    ],
    "faqs": [
      {
        "question": "Credit card EMI पर GST क्यों लगता है?",
        "answer": "Credit card सेवा से जुड़े ब्याज और fee पर GST लगता है। उदाहरण में ब्याज और processing fee दोनों पर 18% GST माना गया है, principal पर नहीं।"
      },
      {
        "question": "No-cost EMI सच में बिल्कुल free होती है?",
        "answer": "हमेशा नहीं। ब्याज के बराबर discount मिल सकता है, फिर भी ब्याज पर GST और processing fee पर GST देना पड़ सकता है। Offer की शर्तें पढ़ें।"
      },
      {
        "question": "₹60,000 की EMI 16% पर कितनी बनेगी?",
        "answer": "12 महीने की अवधि में EMI करीब ₹5,444 महीना बनेगी। GST और 1% processing fee सहित extra लागत करीब ₹6,993 होगी।"
      },
      {
        "question": "EMI पहले बंद करने पर charge लगेगा क्या?",
        "answer": "कई bank foreclosure या prepayment charge लेते हैं और बचा ब्याज भी मांग सकते हैं। EMI शुरू करने से पहले issuer की शर्तें जरूर पढ़ें।"
      },
      {
        "question": "Credit card EMI और personal loan में कौन सस्ता है?",
        "answer": "केवल ब्याज दर नहीं, processing fee, GST और कुल भुगतान तुलना करें। छोटी अवधि और कम कुल लागत वाला विकल्प आमतौर पर बेहतर रहता है।"
      }
    ],
    "methodology": "EMI reducing balance formula से निकाली गई है। हर महीने के ब्याज पर 18% GST और processing fee पर 18% GST जोड़ा गया है। उदाहरण में ₹60,000, 16% सालाना दर, 12 महीने और 1% fee मानी गई है; bank की असली दर और charge अलग हो सकते हैं।",
    "primaryKeyword": "credit card EMI calculator",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  "gold-loan-emi-calculator": {
    "seoUpgraded2027": true,
    "id": "gold-loan-emi-calculator",
    "seoTitle": "Gold Loan EMI Calculator 2027: LTV 85/80/75% हिसाब",
    "hinglishTitle": "Mere sone par kitna gold loan milega aur EMI kitni banegi?",
    "description": "Gold Loan EMI Calculator 2027: 20 gram 22K सोने की कीमत ₹2,38,333 मानी जाए तो 85% LTV पर करीब ₹2,02,583 तक loan संभव है। EMI और कुल ब्याज तुरंत आसानी से जानें।",
    "keywords": [
      "gold loan EMI calculator",
      "gold loan calculator India",
      "gold loan LTV 85 80 75",
      "sone par loan kitna milega",
      "gold loan per gram calculator",
      "RBI gold loan rules",
      "gold loan interest calculator"
    ],
    "introduction": "Gold loan में bank या NBFC आपके सोने की कीमत के एक हिस्से तक ही loan देता है। इस हिस्से को LTV यानी loan-to-value कहते हैं। RBI के tiered नियमों में व्यक्तिगत उपयोग के loan पर सीमा loan की रकम के अनुसार बदलती है: ₹2.5 लाख तक के loan पर अधिकतम 85%, ₹2.5 लाख से ऊपर और ₹5 लाख तक 80%, और ₹5 लाख से ऊपर 75% LTV लागू होता है। Lender इससे कम LTV भी दे सकता है। सोने की कीमत net weight, purity और lender द्वारा इस्तेमाल किए गए 24K भाव से निकलती है; पत्थर और making charge नहीं जुड़ते। उदाहरण केवल समझने के लिए मानिए कि 24K सोना ₹13,000 प्रति gram है और आपके पास 20 gram 22K सोना है। कीमत होगी 20 × ₹13,000 × 22 ÷ 24 = करीब ₹2,38,333। Loan ₹2.5 लाख से कम रहेगा, इसलिए 85% LTV पर अधिकतम करीब ₹2,02,583 मिल सकता है। अगर आप ₹2,00,000 का loan 11% सालाना ब्याज पर 12 महीने के लिए लेते हैं, तो EMI करीब ₹17,676 महीना और कुल ब्याज करीब ₹12,116 होगा। Formula है: EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)। Bullet repayment में ब्याज अंत में जुड़ता है, इसलिए lender की LTV गणना अलग हो सकती है। Loan लेने से पहले ब्याज, fee, नीलामी की शर्त और समय पर भुगतान की योजना साफ समझें।",
    "howToSteps": [
      "पत्थर हटाकर सोने का net weight और purity जैसे 22K या 24K डालें।",
      "Lender का इस्तेमाल किया गया 24K प्रति gram भाव डालकर सोने की कीमत देखें।",
      "Loan रकम के अनुसार 85%, 80% या 75% LTV tier से अधिकतम loan जांचें।",
      "ब्याज दर और अवधि डालकर EMI, कुल ब्याज और कुल भुगतान की तुलना करें।"
    ],
    "faqs": [
      {
        "question": "Gold loan पर LTV 85/80/75% का क्या मतलब है?",
        "answer": "₹2.5 लाख तक के व्यक्तिगत loan पर अधिकतम 85%, ₹2.5 से ₹5 लाख तक 80% और ₹5 लाख से ऊपर 75% LTV सीमा है। Lender कम भी दे सकता है।"
      },
      {
        "question": "20 gram 22K सोने पर कितना loan मिल सकता है?",
        "answer": "अगर 24K भाव उदाहरण के तौर पर ₹13,000 प्रति gram मानें, तो कीमत करीब ₹2,38,333 और 85% LTV पर अधिकतम loan करीब ₹2,02,583 होगा।"
      },
      {
        "question": "Gold loan की EMI कैसे निकलती है?",
        "answer": "EMI reducing balance formula से निकलती है, जिसमें loan रकम, monthly ब्याज दर और महीनों की संख्या इस्तेमाल होती है।"
      },
      {
        "question": "Bullet repayment और EMI में क्या अंतर है?",
        "answer": "EMI में हर महीने principal और ब्याज घटता है। Bullet में रकम अंत में देनी होती है और कुल ब्याज तथा LTV गणना अलग हो सकती है।"
      },
      {
        "question": "Loan न चुका पाएं तो सोने का क्या होगा?",
        "answer": "नियमों और loan agreement के अनुसार lender नोटिस के बाद सोने की नीलामी कर सकता है। इसलिए उतना ही loan लें जितना समय पर चुका सकें।"
      }
    ],
    "methodology": "सोने की कीमत net weight × 24K भाव × carat ÷ 24 से निकाली गई है। RBI LTV tier loan रकम पर लगाया गया है: ₹2.5 लाख तक 85%, ₹5 लाख तक 80% और उससे ऊपर 75%। EMI reducing balance formula से है; भाव और दर उदाहरण की मान्यताएं हैं।",
    "primaryKeyword": "gold loan EMI calculator",
    "authorName": "Harsh Raj",
    "lastUpdated": "2027-01-01"
  },
  // Tool SEO upgrades 2027-01-02 batch 2: next 10 priority tools.
  "home-loan-calculator": {
      "seoTitle": "Home Loan EMI Calculator 2027 | ₹50 Lakh EMI Kitni? Hindi",
      "hinglishTitle": "₹50 लाख home loan ki EMI kitni banegi?",
      "description": "₹50,00,000 home loan, 8.5% byaj assumption aur 20 saal par EMI ₹43,391 banti hai. Apna loan daalkar kul byaj aur tenure ka asar Hindi mein jaanein.",
      "keywords": [
          "home loan emi calculator",
          "50 lakh home loan emi",
          "home loan calculator hindi",
          "housing loan emi 2027",
          "home loan kul byaj"
      ],
      "primaryKeyword": "home loan emi calculator",
      "introduction": "घर का loan लेते समय सबसे पहला सवाल EMI का होता है, लेकिन असली फैसला कुल ब्याज देखकर होना चाहिए। उदाहरण लें: loan ₹50,00,000, ब्याज दर 8.5% सालाना (यह सिर्फ मान्यता है, असली दर बैंक और credit score से तय होगी) और समय 20 साल यानी 240 किस्तें। Formula है EMI = P x r x (1+r)^n / ((1+r)^n - 1), जहां P loan रकम, r महीने की दर यानी 8.5/12/100 और n कुल किस्तें हैं। इस हिसाब से EMI करीब ₹43,391 महीना बनती है। 240 किस्तों में कुल भुगतान करीब ₹1,04,13,879 होगा, यानी मूलधन के ऊपर करीब ₹54,13,879 ब्याज जाएगा — loan से भी ज़्यादा।\n\nसमय बदलने का असर साफ दिखता है। वही loan 15 साल में चुकाएं तो EMI बढ़कर करीब ₹49,237 होगी, लेकिन कुल ब्याज घटकर करीब ₹38,62,656 रह जाएगा, यानी करीब ₹15.5 लाख की बचत। 25 साल खींचने पर EMI करीब ₹40,261 तक गिरेगी, पर कुल ब्याज करीब ₹70,78,406 हो जाएगा। इसलिए EMI budget में आराम से आए, उतना ही छोटा tenure चुनें। Stamp duty, registration, processing fee और insurance EMI में शामिल नहीं होते, ये खर्च अलग से जोड़कर घर का पूरा budget बनाएं। Floating rate पर दर बदलने से EMI या tenure भी बदल सकता है, इसलिए sanction letter की दर और reset शर्तें ज़रूर पढ़ें।",
      "howToSteps": [
          {
              "step": "Loan रकम डालें",
              "description": "मकान की कीमत नहीं, बैंक से मिलने वाली loan रकम भरें, जैसे ₹50,00,000।"
          },
          {
              "step": "ब्याज दर भरें",
              "description": "Bank की दी हुई सालाना दर डालें। उदाहरण में 8.5% सिर्फ मान्यता है।"
          },
          {
              "step": "समय चुनें",
              "description": "15, 20 और 25 साल तीनों पर EMI और कुल ब्याज तुलना करें।"
          },
          {
              "step": "कुल ब्याज देखें",
              "description": "सिर्फ EMI नहीं, कुल भुगतान देखकर tenure तय करें।"
          }
      ],
      "faqs": [
          {
              "question": "₹50 लाख home loan की 20 साल में EMI कितनी होगी?",
              "answer": "8.5% सालाना ब्याज की मान्यता पर EMI करीब ₹43,391 महीना होगी और कुल ब्याज करीब ₹54,13,879 जाएगा।"
          },
          {
              "question": "Home loan 15 साल में चुकाने से कितनी बचत होगी?",
              "answer": "EMI करीब ₹49,237 होगी, लेकिन कुल ब्याज करीब ₹38,62,656 रह जाएगा — 20 साल के मुकाबले करीब ₹15.5 लाख कम।"
          },
          {
              "question": "Home loan EMI का formula क्या है?",
              "answer": "EMI = P x r x (1+r)^n / ((1+r)^n - 1), जहां P loan, r महीने की ब्याज दर और n कुल किस्तें हैं।"
          },
          {
              "question": "क्या stamp duty EMI में शामिल होती है?",
              "answer": "नहीं। Stamp duty, registration, processing fee और insurance अलग खर्च हैं, इन्हें down payment के साथ जोड़कर budget बनाएं।"
          },
          {
              "question": "Floating rate बदलने पर EMI बढ़ेगी क्या?",
              "answer": "दर बढ़ने पर बैंक EMI बढ़ा सकता है या tenure लंबा कर सकता है। चुनाव और सूचना के नियम sanction letter और RBI निर्देशों में देखें।"
          }
      ],
      "methodology": "EMI = P x r x (1+r)^n / ((1+r)^n - 1), r = सालाना दर/12/100, n = साल x 12। उदाहरण: ₹50,00,000, 8.5% मान्यता, 240 महीने। Fee, stamp duty और insurance शामिल नहीं।",
      "exampleTable": [
          {
              "label": "Loan रकम",
              "value": "₹50,00,000"
          },
          {
              "label": "ब्याज दर (मान्यता)",
              "value": "8.5% सालाना"
          },
          {
              "label": "समय",
              "value": "20 साल (240 किस्तें)"
          },
          {
              "label": "महीने की EMI",
              "value": "₹43,391"
          },
          {
              "label": "कुल ब्याज",
              "value": "₹54,13,879"
          },
          {
              "label": "कुल भुगतान",
              "value": "₹1,04,13,879"
          }
      ],
      "sourceName": "RBI — floating rate loan नियम",
      "sourceUrl": "https://www.rbi.org.in",
      "relatedCalculators": [
          "emi-calculator",
          "loan-prepayment-calculator",
          "personal-loan-calculator",
          "car-loan-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "personal-loan-calculator": {
      "seoTitle": "Personal Loan EMI Calculator 2027 | ₹5 Lakh EMI Hindi",
      "hinglishTitle": "₹5 लाख personal loan ki EMI kitni hogi?",
      "description": "₹5,00,000 personal loan, 12% byaj assumption aur 5 saal par EMI ₹11,122 banti hai. Apni rakam daalkar kul byaj Hindi mein turant jaanein, bina login.",
      "keywords": [
          "personal loan emi calculator",
          "5 lakh personal loan emi",
          "personal loan calculator hindi",
          "personal loan byaj 2027"
      ],
      "primaryKeyword": "personal loan emi calculator",
      "introduction": "Personal loan बिना गिरवी के मिलता है, इसलिए इसकी ब्याज दर home loan से ऊंची होती है और छोटा tenure ज़्यादा मायने रखता है। उदाहरण: loan ₹5,00,000, ब्याज 12% सालाना (मान्यता, असली दर बैंक, आय और credit score पर निर्भर करेगी) और समय 5 साल यानी 60 किस्तें। EMI formula वही reducing balance वाला है: EMI = P x r x (1+r)^n / ((1+r)^n - 1)। इससे EMI करीब ₹11,122 महीना बनती है, कुल भुगतान करीब ₹6,67,333 और कुल ब्याज करीब ₹1,67,333 होगा।\n\nवही loan 3 साल में चुकाएं तो EMI करीब ₹16,607 होगी, लेकिन कुल ब्याज घटकर करीब ₹97,858 रह जाएगा — करीब ₹69,475 की बचत। तुलना के लिए ₹10,00,000 loan 11% मान्यता पर 5 साल में EMI करीब ₹21,742 और कुल ब्याज करीब ₹3,04,545 बनता है। Processing fee, insurance और late fee EMI के बाहर होते हैं, इसलिए bank से कुल खर्च लिखित में लें। EMI सैलरी के हिसाब से इतनी रखें कि बाकी ज़रूरी खर्च और बचत न रुकें, और ऊंची दर वाले कर्ज़ को पहले बंद करने की योजना बनाएं।",
      "howToSteps": [
          {
              "step": "Loan रकम डालें",
              "description": "जितना personal loan चाहिए वह भरें, जैसे ₹5,00,000।"
          },
          {
              "step": "ब्याज दर भरें",
              "description": "Bank की असली दर डालें, उदाहरण में 12% सिर्फ मान्यता है।"
          },
          {
              "step": "समय चुनें",
              "description": "3 और 5 साल दोनों पर EMI व कुल ब्याज तुलना करें।"
          },
          {
              "step": "Fee जोड़ें",
              "description": "Processing fee समेत कुल खर्च देखकर फैसला लें।"
          }
      ],
      "faqs": [
          {
              "question": "₹5 लाख personal loan की 5 साल में EMI कितनी होगी?",
              "answer": "12% ब्याज की मान्यता पर EMI करीब ₹11,122 महीना होगी और कुल ब्याज करीब ₹1,67,333 जाएगा।"
          },
          {
              "question": "Personal loan 3 साल में चुकाना सस्ता क्यों है?",
              "answer": "EMI करीब ₹16,607 होगी, पर कुल ब्याज करीब ₹97,858 रहेगा — 5 साल से करीब ₹69,475 कम।"
          },
          {
              "question": "Personal loan की दर home loan से ज़्यादा क्यों होती है?",
              "answer": "इसमें घर जैसी गिरवी नहीं होती, इसलिए बैंक का जोखिम ज़्यादा होता है और दर ऊंची रखी जाती है।"
          },
          {
              "question": "क्या processing fee EMI में शामिल है?",
              "answer": "नहीं, processing fee और अन्य charges अलग होते हैं। कुल लागत के लिए इन्हें ब्याज के साथ जोड़ें।"
          },
          {
              "question": "EMI कितनी रखनी चाहिए?",
              "answer": "इतनी कि ज़रूरी खर्च और बचत के बाद भी हर महीने आराम से चुक सके। अपनी आय के हिसाब से tenure चुनें।"
          }
      ],
      "methodology": "EMI = P x r x (1+r)^n / ((1+r)^n - 1), r = सालाना दर/12/100। उदाहरण: ₹5,00,000, 12% मान्यता, 60 महीने। Fee शामिल नहीं।",
      "exampleTable": [
          {
              "label": "Loan रकम",
              "value": "₹5,00,000"
          },
          {
              "label": "ब्याज दर (मान्यता)",
              "value": "12% सालाना"
          },
          {
              "label": "समय",
              "value": "5 साल (60 किस्तें)"
          },
          {
              "label": "महीने की EMI",
              "value": "₹11,122"
          },
          {
              "label": "कुल ब्याज",
              "value": "₹1,67,333"
          },
          {
              "label": "कुल भुगतान",
              "value": "₹6,67,333"
          }
      ],
      "sourceName": "RBI — loan नियम और शिकायत",
      "sourceUrl": "https://www.rbi.org.in",
      "relatedCalculators": [
          "emi-calculator",
          "home-loan-calculator",
          "credit-card-emi-calculator",
          "loan-prepayment-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "car-loan-calculator": {
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true,
      "methodology": "Loan रकम = on-road price - down payment। EMI = P x r x (1+r)^n / ((1+r)^n - 1), r = सालाना दर/12/100। उदाहरण: ₹8,00,000 loan, 9% मान्यता, 60 महीने, EMI करीब ₹16,607।",
      "exampleTable": [
          {
              "label": "Car on-road price",
              "value": "₹10,00,000"
          },
          {
              "label": "Down payment",
              "value": "₹2,00,000"
          },
          {
              "label": "Loan रकम",
              "value": "₹8,00,000"
          },
          {
              "label": "ब्याज दर (मान्यता)",
              "value": "9% सालाना"
          },
          {
              "label": "महीने की EMI (5 साल)",
              "value": "₹16,607"
          },
          {
              "label": "कुल ब्याज",
              "value": "करीब ₹1,96,000"
          }
      ],
      "sourceName": "RBI — loan नियम",
      "sourceUrl": "https://www.rbi.org.in"
  },
  "rd-calculator": {
      "seoTitle": "RD Calculator 2027 | ₹10,000 Mahina RD Par Kitna? Hindi",
      "hinglishTitle": "₹10,000 mahina RD se 5 saal mein kitna banega?",
      "description": "₹10,000 mahina RD, 7% byaj assumption aur 5 saal par maturity करीब ₹7,19,328 banti hai. Apni kist daalkar RD byaj Hindi mein jaanein.",
      "keywords": [
          "rd calculator",
          "recurring deposit calculator hindi",
          "10000 mahina rd maturity",
          "rd byaj calculator 2027"
      ],
      "primaryKeyword": "rd calculator",
      "introduction": "RD यानी Recurring Deposit उन लोगों के लिए है जो हर महीने तय रकम बचाकर एक लक्ष्य के लिए पैसा जोड़ना चाहते हैं। उदाहरण: हर महीने ₹10,000, ब्याज 7% सालाना (मान्यता, असली दर बैंक और समय से बदलती है) और समय 5 साल यानी 60 किस्तें। कुल जमा ₹6,00,000 होगा। ज़्यादातर बैंक RD पर तिमाही चक्रवृद्धि ब्याज लगाते हैं — हर किस्त जितने समय खाते में रहती है, उतने समय का ब्याज मिलता है। इस हिसाब से maturity करीब ₹7,19,328 बनती है, यानी ब्याज करीब ₹1,19,328।\n\nतुलना देखें तो ₹5,000 महीना उसी दर और समय पर करीब ₹3,59,664 देगा, और ₹10,000 महीना सिर्फ 3 साल में करीब ₹4,01,373 बनेगा, जिसमें ब्याज करीब ₹41,373 होगा। RD का ब्याज आपकी tax slab के हिसाब से कर योग्य होता है और समय से पहले बंद करने पर बैंक कम दर दे सकता है। किस्त देर से भरने पर penalty भी लग सकती है, इसलिए auto-debit की तारीख सैलरी के बाद रखें। Post Office RD की दर सरकार समय-समय पर तय करती है, खाता खोलने से पहले ताज़ा दर ज़रूर जांचें।",
      "howToSteps": [
          {
              "step": "महीने की किस्त डालें",
              "description": "जैसे ₹10,000 महीना भरें।"
          },
          {
              "step": "ब्याज दर भरें",
              "description": "Bank या Post Office की असली दर डालें, उदाहरण में 7% मान्यता है।"
          },
          {
              "step": "समय चुनें",
              "description": "3 और 5 साल की maturity तुलना करें।"
          },
          {
              "step": "कुल जमा व ब्याज देखें",
              "description": "Maturity में से कुल जमा घटाकर ब्याज समझें।"
          }
      ],
      "faqs": [
          {
              "question": "₹10,000 महीना RD से 5 साल में कितना बनेगा?",
              "answer": "7% ब्याज की मान्यता और तिमाही चक्रवृद्धि पर maturity करीब ₹7,19,328 होगी, जिसमें ब्याज करीब ₹1,19,328 है।"
          },
          {
              "question": "RD में ब्याज कैसे लगता है?",
              "answer": "ज़्यादातर बैंक तिमाही चक्रवृद्धि लगाते हैं। हर किस्त जितने समय रहती है, उतने समय का ब्याज मिलता है।"
          },
          {
              "question": "क्या RD ब्याज पर tax लगता है?",
              "answer": "हां, RD ब्याज आपकी income tax slab के हिसाब से कर योग्य होता है। TDS कटना tax खत्म होना नहीं है।"
          },
          {
              "question": "RD समय से पहले बंद करने पर क्या होगा?",
              "answer": "Bank आमतौर पर बीते समय की लागू कम दर और penalty शर्तें लगाता है। शर्तें खाता खोलते समय पढ़ें।"
          },
          {
              "question": "₹5,000 महीना RD 5 साल में कितना देगी?",
              "answer": "7% मान्यता पर करीब ₹3,59,664 maturity बनेगी, कुल जमा ₹3,00,000 होगा।"
          }
      ],
      "methodology": "Maturity = हर किस्त का तिमाही चक्रवृद्धि मूल्य जोड़कर। Formula: M = R x [(1+i)^n - 1] / [1 - (1+i)^(-1/3)], i = दर/400, n = तिमाही संख्या। उदाहरण 7% मान्यता।",
      "exampleTable": [
          {
              "label": "महीने की किस्त",
              "value": "₹10,000"
          },
          {
              "label": "ब्याज दर (मान्यता)",
              "value": "7% सालाना"
          },
          {
              "label": "समय",
              "value": "5 साल (60 किस्तें)"
          },
          {
              "label": "कुल जमा",
              "value": "₹6,00,000"
          },
          {
              "label": "कुल ब्याज",
              "value": "करीब ₹1,19,328"
          },
          {
              "label": "Maturity रकम",
              "value": "करीब ₹7,19,328"
          }
      ],
      "sourceName": "India Post — Post Office RD",
      "sourceUrl": "https://www.indiapost.gov.in",
      "relatedCalculators": [
          "fd-calculator",
          "sip-calculator",
          "ppf-calculator",
          "compound-interest-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "nps-calculator": {
      "seoTitle": "NPS Calculator 2027 | ₹10,000 Mahina Pension Kitni? Hindi",
      "hinglishTitle": "₹10,000 mahina NPS se pension kitni milegi?",
      "description": "Age 30 se ₹10,000 mahina NPS, 10% return assumption par 60 saal tak corpus करीब ₹2.28 crore. Lump sum aur pension ka hisaab Hindi mein jaanein.",
      "keywords": [
          "nps calculator india",
          "nps pension calculator hindi",
          "10000 mahina nps corpus",
          "nps withdrawal 80 percent 2027"
      ],
      "primaryKeyword": "nps calculator",
      "introduction": "NPS यानी National Pension System में हर महीने जमा रकम market से जुड़े fund में लगती है, इसलिए return तय नहीं होता। उदाहरण: उम्र 30 साल से 60 साल तक हर महीने ₹10,000, return 10% सालाना की मान्यता। कुल जमा ₹36,00,000 होगा और corpus करीब ₹2,27,93,253 बन सकता है। यह अनुमान है, गारंटी नहीं — असली corpus fund के प्रदर्शन पर निर्भर करेगा।\n\nनिकासी के नियम PFRDA तय करता है। गैर-सरकारी subscriber के लिए सामान्य निकासी पर corpus के आकार के हिसाब से lump sum और annuity का हिस्सा तय होता है; बड़े corpus पर 80% तक lump sum और कम से कम 20% annuity का नियम लागू हो सकता है, लेकिन tax-free हिस्सा और शर्तें अलग से जांचनी चाहिए। उदाहरण में 20% annuity यानी करीब ₹45,58,651 पर 6% annuity दर की मान्यता से pension करीब ₹22,793 महीना बनती है। 40% annuity चुनें तो pension करीब ₹45,587 महीना होगी, पर हाथ में lump sum कम मिलेगा। Annuity दर खरीद के समय insurer तय करता है, इसलिए pension का यह अंक सिर्फ योजना के लिए है।",
      "howToSteps": [
          {
              "step": "उम्र और किस्त डालें",
              "description": "वर्तमान उम्र और महीने की जमा रकम भरें, जैसे 30 साल और ₹10,000।"
          },
          {
              "step": "Return मान्यता चुनें",
              "description": "8%, 10% जैसे अलग return पर corpus तुलना करें।"
          },
          {
              "step": "Annuity हिस्सा तय करें",
              "description": "20% और 40% annuity पर pension का अंतर देखें।"
          },
          {
              "step": "Lump sum देखें",
              "description": "Tax नियम जांचकर निकासी की योजना बनाएं।"
          }
      ],
      "faqs": [
          {
              "question": "₹10,000 महीना NPS से 60 साल तक कितना corpus बनेगा?",
              "answer": "उम्र 30 से 10% return की मान्यता पर corpus करीब ₹2,27,93,253 बन सकता है। यह अनुमान है, गारंटी नहीं।"
          },
          {
              "question": "NPS pension कैसे तय होती है?",
              "answer": "Corpus के annuity हिस्से से insurer की annuity खरीदी जाती है। Pension = annuity रकम x annuity दर / 12 के करीब होती है।"
          },
          {
              "question": "क्या NPS से 80% lump sum मिल सकता है?",
              "answer": "गैर-सरकारी subscriber के बड़े corpus पर नियमों के तहत 80% तक lump sum संभव है, शर्तें और tax हिस्सा PFRDA नियमों से जांचें।"
          },
          {
              "question": "Return 9% रह जाए तो corpus कितना होगा?",
              "answer": "उसी उदाहरण में 9% मान्यता पर corpus करीब ₹1,84,44,741 बनेगा, इसलिए return मान्यता बदलकर देखना ज़रूरी है।"
          },
          {
              "question": "NPS return की गारंटी है क्या?",
              "answer": "नहीं। NPS market-linked है, corpus fund प्रदर्शन से घट-बढ़ सकता है।"
          }
      ],
      "methodology": "Corpus = P x [((1+i)^n - 1)/i] x (1+i), i = return/12/100, n = महीने। Pension करीब = corpus x annuity% x annuity दर% / 1200। Return और annuity दर मान्यताएं हैं।",
      "exampleTable": [
          {
              "label": "महीने की जमा",
              "value": "₹10,000"
          },
          {
              "label": "समय",
              "value": "30 साल (उम्र 30 से 60)"
          },
          {
              "label": "Return मान्यता",
              "value": "10% सालाना"
          },
          {
              "label": "कुल जमा",
              "value": "₹36,00,000"
          },
          {
              "label": "अनुमानित corpus",
              "value": "करीब ₹2,27,93,253"
          },
          {
              "label": "20% annuity पर pension",
              "value": "करीब ₹22,793 महीना"
          }
      ],
      "sourceName": "PFRDA — NPS नियम",
      "sourceUrl": "https://www.pfrda.org.in",
      "relatedCalculators": [
          "retirement-calculator",
          "epf-calculator",
          "ppf-calculator",
          "pension-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "gratuity-calculator": {
      "seoTitle": "Gratuity Calculator 2027 | 10 Saal Mein Kitni? Hindi",
      "hinglishTitle": "10 saal ki naukri par gratuity kitni milegi?",
      "description": "Basic+DA ₹60,000 aur 10 saal service par gratuity करीब ₹3,46,154 banti hai. 15/26 formula se apni gratuity Hindi mein jaanein.",
      "keywords": [
          "gratuity calculator india",
          "gratuity formula 15/26 hindi",
          "10 saal gratuity kitni",
          "gratuity eligibility 5 saal"
      ],
      "primaryKeyword": "gratuity calculator",
      "introduction": "Gratuity नौकरी छोड़ने या retire होने पर मिलने वाली एकमुश्त रकम है, जो लंबे समय की सेवा के बदले दी जाती है। आम formula है: Gratuity = आखिरी Basic + DA x 15/26 x सेवा के साल। यहां 15 का मतलब हर साल के लिए 15 दिन का वेतन और 26 महीने के कामकाजी दिन हैं। उदाहरण: आखिरी Basic + DA ₹60,000 महीना और सेवा 10 साल। हिसाब होगा 60,000 x 15/26 x 10 = करीब ₹3,46,154।\n\nतुलना के लिए वही वेतन पर 5 साल सेवा में gratuity करीब ₹1,73,077 और Basic + DA ₹40,000 पर 10 साल में करीब ₹2,30,769 बनेगी। आम तौर पर स्थायी कर्मचारी को 5 साल लगातार सेवा चाहिए, जबकि fixed-term कर्मचारी के लिए नए labour code में 1 साल बाद अनुपातिक gratuity का प्रावधान है। अंतिम साल में 6 महीने से ज़्यादा सेवा हो तो वह साल पूरा गिना जा सकता है। Tax छूट की सीमा और शर्तें आयकर नियमों से तय होती हैं, इसलिए रकम मिलते समय Form 16 और employer का हिसाब ज़रूर मिलाएं। यह calculator अनुमान देता है, अंतिम रकम employer के record और लागू कानून से तय होगी।",
      "howToSteps": [
          {
              "step": "Basic + DA डालें",
              "description": "आखिरी payslip से Basic और DA जोड़कर भरें, जैसे ₹60,000।"
          },
          {
              "step": "सेवा के साल भरें",
              "description": "पूरे साल और अंतिम साल के महीने ध्यान से डालें।"
          },
          {
              "step": "Eligibility जांचें",
              "description": "5 साल सेवा या fixed-term नियम लागू है या नहीं देखें।"
          },
          {
              "step": "Tax हिस्सा समझें",
              "description": "छूट सीमा से ऊपर की रकम पर tax नियम जांचें।"
          }
      ],
      "faqs": [
          {
              "question": "Basic+DA ₹60,000 पर 10 साल की gratuity कितनी होगी?",
              "answer": "Formula 60,000 x 15/26 x 10 से करीब ₹3,46,154 बनेगी।"
          },
          {
              "question": "Gratuity के लिए कितने साल नौकरी ज़रूरी है?",
              "answer": "आम तौर पर स्थायी कर्मचारी को 5 साल लगातार सेवा चाहिए। Fixed-term कर्मचारी के लिए 1 साल बाद अनुपातिक प्रावधान है।"
          },
          {
              "question": "15/26 का मतलब क्या है?",
              "answer": "हर सेवा साल के लिए 15 दिन का वेतन, जहां महीना 26 कामकाजी दिन माना जाता है।"
          },
          {
              "question": "7 साल 8 महीने सेवा कैसे गिनी जाएगी?",
              "answer": "अंतिम भाग 6 महीने से ज़्यादा हो तो आम तौर पर एक पूरा साल जोड़कर 8 साल गिने जा सकते हैं।"
          },
          {
              "question": "क्या gratuity पर tax लगता है?",
              "answer": "निर्धारित सीमा तक छूट मिलती है, उससे ऊपर की रकम कर योग्य हो सकती है। अपने मामले के नियम जांचें।"
          }
      ],
      "methodology": "Gratuity = (Basic + DA) x 15/26 x गिने गए सेवा साल। उदाहरण: ₹60,000 x 15/26 x 10 = ₹3,46,154। Eligibility और tax शर्तें लागू कानून से तय होंगी।",
      "exampleTable": [
          {
              "label": "आखिरी Basic + DA",
              "value": "₹60,000 महीना"
          },
          {
              "label": "सेवा",
              "value": "10 साल"
          },
          {
              "label": "Formula",
              "value": "Basic+DA x 15/26 x साल"
          },
          {
              "label": "Gratuity रकम",
              "value": "करीब ₹3,46,154"
          },
          {
              "label": "5 साल पर वही वेतन",
              "value": "करीब ₹1,73,077"
          }
      ],
      "sourceName": "Ministry of Labour — gratuity नियम",
      "sourceUrl": "https://labour.gov.in",
      "relatedCalculators": [
          "ctc-calculator",
          "salary-calculator",
          "epf-calculator",
          "retirement-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "epf-calculator": {
      "seoTitle": "EPF Calculator 2027 | PF Mein Kitna Jama Hoga? Hindi",
      "hinglishTitle": "Basic ₹30,000 par PF mein har mahina kitna jayega?",
      "description": "Basic+DA ₹30,000 par aapka PF ₹3,600 mahina katta hai. Employer hissa, EPS katauti aur 8.25% byaj par corpus ka hisaab Hindi mein jaanein.",
      "keywords": [
          "epf calculator india",
          "pf calculator hindi",
          "epf interest rate 8.25",
          "employer pf contribution eps"
      ],
      "primaryKeyword": "epf calculator",
      "introduction": "EPF यानी Employees' Provident Fund में कर्मचारी के Basic + DA का 12% हर महीने कटता है और employer भी 12% देता है। लेकिन employer का पूरा 12% आपके PF खाते में नहीं जाता — उसका 8.33% हिस्सा EPS pension योजना में जाता है, जिस पर wage ceiling की सीमा लागू होती है, और बाकी हिस्सा EPF में आता है। उदाहरण: Basic + DA ₹30,000 महीना। आपका हिस्सा ₹3,600 होगा। Employer के ₹3,600 में से EPS हिस्सा सीमा के हिसाब से करीब ₹2,083 तक जा सकता है, तो EPF में employer से करीब ₹1,517 आएगा। यानी हर महीने PF खाते में कुल करीब ₹5,117 जमा होगा।\n\nब्याज दर EPFO हर साल घोषित करता है; हाल की घोषित दर 8.25% सालाना रही है, आगे की दर बदल सकती है। अगर वेतन न बढ़े और यही जमा 20 साल चले, तो 8.25% मान्यता पर corpus करीब ₹31,30,774 बन सकता है, जिसमें जमा करीब ₹12,28,080 होगा। वेतन हर साल 5% बढ़ने की मान्यता पर corpus करीब ₹51,16,355 तक जा सकता है। असली रकम wage ceiling, PF किस वेतन पर कटता है और ब्याज दरों पर निर्भर करेगी, इसलिए UAN passbook से अपना असली balance ज़रूर मिलाएं।",
      "howToSteps": [
          {
              "step": "Basic + DA डालें",
              "description": "Payslip से PF wage भरें, जैसे ₹30,000।"
          },
          {
              "step": "वर्तमान balance डालें",
              "description": "UAN passbook का ताज़ा balance भरें।"
          },
          {
              "step": "वेतन बढ़ोतरी चुनें",
              "description": "सालाना increment की मान्यता बदलकर corpus देखें।"
          },
          {
              "step": "ब्याज दर जांचें",
              "description": "EPFO की घोषित ताज़ा दर डालें, उदाहरण में 8.25% है।"
          }
      ],
      "faqs": [
          {
              "question": "Basic ₹30,000 पर PF कितना कटेगा?",
              "answer": "आपका 12% हिस्सा ₹3,600 महीना कटेगा। Employer हिस्सा EPS सीमा के बाद EPF में करीब ₹1,517 आएगा, कुल जमा करीब ₹5,117 महीना।"
          },
          {
              "question": "Employer का पूरा 12% PF में क्यों नहीं जाता?",
              "answer": "Employer के हिस्से से 8.33% EPS pension में जाता है, जिस पर wage ceiling लागू होती है। बाकी EPF खाते में आता है।"
          },
          {
              "question": "EPF ब्याज दर कितनी है?",
              "answer": "EPFO हर साल दर घोषित करता है। हाल की घोषित दर 8.25% रही है, ताज़ा दर EPFO से जांचें।"
          },
          {
              "question": "20 साल में PF corpus कितना बन सकता है?",
              "answer": "उदाहरण में वेतन न बढ़ने पर करीब ₹31,30,774 और 5% सालाना बढ़ोतरी पर करीब ₹51,16,355 का अनुमान है।"
          },
          {
              "question": "अपना PF balance कहां देखें?",
              "answer": "UAN portal या passbook में employee और employer दोनों हिस्से अलग-अलग दिखते हैं।"
          }
      ],
      "methodology": "कर्मचारी हिस्सा = 12% x (Basic+DA)। Employer EPF = 12% x (Basic+DA) - EPS हिस्सा (8.33%, ceiling सीमा तक)। ब्याज मासिक balance पर लगकर सालाना जमा होता है; उदाहरण दर 8.25% मान्यता।",
      "exampleTable": [
          {
              "label": "Basic + DA",
              "value": "₹30,000 महीना"
          },
          {
              "label": "आपका PF हिस्सा",
              "value": "₹3,600 महीना"
          },
          {
              "label": "Employer से EPF में",
              "value": "करीब ₹1,517 महीना"
          },
          {
              "label": "कुल मासिक जमा",
              "value": "करीब ₹5,117"
          },
          {
              "label": "20 साल corpus (वेतन स्थिर)",
              "value": "करीब ₹31,30,774"
          },
          {
              "label": "20 साल corpus (5% बढ़ोतरी)",
              "value": "करीब ₹51,16,355"
          }
      ],
      "sourceName": "EPFO — PF नियम और ब्याज दर",
      "sourceUrl": "https://www.epfindia.gov.in",
      "relatedCalculators": [
          "nps-calculator",
          "ppf-calculator",
          "gratuity-calculator",
          "retirement-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "ctc-calculator": {
      "seoTitle": "CTC Calculator 2027 | ₹12 Lakh CTC In-Hand Kitna? Hindi",
      "hinglishTitle": "₹12 lakh CTC par mahina in-hand salary kitni hogi?",
      "description": "₹12,00,000 CTC, basic 50% aur PF full basic par in-hand करीब ₹85,396 mahina banta hai. Offer letter ka breakup Hindi mein samjhein.",
      "keywords": [
          "ctc to in hand salary calculator",
          "12 lakh ctc in hand kitna",
          "ctc calculator hindi",
          "take home salary 2027"
      ],
      "primaryKeyword": "ctc calculator",
      "introduction": "CTC वह रकम है जो company आप पर साल भर में खर्च करती है, वह नहीं जो हर महीने bank में आती है। उदाहरण: CTC ₹12,00,000, Basic CTC का 50% यानी ₹6,00,000 सालाना, PF पूरे Basic पर और gratuity CTC के अंदर। Employer PF ₹72,000 और gratuity provision करीब ₹28,846 घटाने पर gross salary करीब ₹10,99,154 बनती है। फिर आपका PF ₹72,000 और professional tax करीब ₹2,400 सालाना घटाएं। नए tax regime में standard deduction के बाद taxable income करीब ₹10,24,154 रहती है और लागू rebate के कारण इस उदाहरण में income tax शून्य माना गया है। तब सालाना in-hand करीब ₹10,24,754 और महीने का in-hand करीब ₹85,396 होगा।\n\nअगर PF wage ceiling पर कटे तो in-hand बढ़ेगा, लेकिन PF खाते में जमा घटेगा — दोनों रास्तों का असर calculator में बदलकर देखें। Variable pay, bonus, insurance premium और अन्य भत्ते हर offer में अलग होते हैं, इसलिए सिर्फ CTC नहीं, पूरा breakup मांगकर तुलना करें। Formula याद रखें: In-hand = CTC - employer PF - gratuity - employee PF - professional tax - income tax।",
      "howToSteps": [
          {
              "step": "CTC डालें",
              "description": "Offer letter की सालाना CTC भरें, जैसे ₹12,00,000।"
          },
          {
              "step": "Basic प्रतिशत चुनें",
              "description": "Breakup में Basic कितने प्रतिशत है वह डालें।"
          },
          {
              "step": "PF नियम चुनें",
              "description": "PF पूरे Basic पर है या ceiling पर, यह तय करें।"
          },
          {
              "step": "Tax regime देखें",
              "description": "नया और पुराना regime दोनों में in-hand तुलना करें।"
          }
      ],
      "faqs": [
          {
              "question": "₹12 लाख CTC पर in-hand कितना होगा?",
              "answer": "Basic 50%, PF पूरे Basic पर और gratuity CTC में होने पर in-hand करीब ₹85,396 महीना बनता है। Breakup बदलते ही रकम बदलेगी।"
          },
          {
              "question": "CTC और in-hand में अंतर क्यों होता है?",
              "answer": "CTC में employer PF, gratuity और अन्य लाभ शामिल होते हैं। In-hand PF, tax और कटौती के बाद bank में आने वाली रकम है।"
          },
          {
              "question": "PF ceiling पर कटने से in-hand क्यों बढ़ता है?",
              "answer": "PF कटौती कम होती है, इसलिए हाथ में रकम बढ़ती है, लेकिन retirement खाते में जमा भी कम होता है।"
          },
          {
              "question": "इस उदाहरण में income tax शून्य क्यों है?",
              "answer": "नए regime में standard deduction के बाद taxable income rebate सीमा के अंदर रहती है, इसलिए tax शून्य माना गया है।"
          },
          {
              "question": "Offer compare करते समय क्या देखें?",
              "answer": "Fixed और variable हिस्सा, PF नियम, gratuity, bonus शर्तें और gross salary का पूरा breakup देखें।"
          }
      ],
      "methodology": "In-hand = CTC - employer PF - gratuity - employee PF - professional tax - income tax। उदाहरण: Basic 50%, PF पूरे Basic का 12% दोनों तरफ, gratuity Basic का 15/26/12 हिस्सा, professional tax ₹2,400 सालाना, नया regime tax शून्य।",
      "exampleTable": [
          {
              "label": "CTC",
              "value": "₹12,00,000 सालाना"
          },
          {
              "label": "Basic (50%)",
              "value": "₹6,00,000"
          },
          {
              "label": "Employer PF + gratuity",
              "value": "₹72,000 + ₹28,846"
          },
          {
              "label": "Gross salary",
              "value": "करीब ₹10,99,154"
          },
          {
              "label": "आपका PF + professional tax",
              "value": "₹72,000 + ₹2,400"
          },
          {
              "label": "महीने का in-hand",
              "value": "करीब ₹85,396"
          }
      ],
      "sourceName": "Income Tax Department — tax नियम",
      "sourceUrl": "https://www.incometax.gov.in",
      "relatedCalculators": [
          "salary-calculator",
          "income-tax-calculator",
          "epf-calculator",
          "gratuity-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "tds-calculator": {
      "seoTitle": "TDS Calculator FY 2026-27 | Kitna TDS katega? Hindi",
      "hinglishTitle": "₹1 lakh professional fees par TDS kitna katega?",
      "description": "FY 2026-27 mein ₹1,00,000 professional fees par 10% TDS ₹10,000 katega. Rent, contractor aur byaj par TDS dar Hindi mein jaanein.",
      "keywords": [
          "tds calculator india",
          "tds rate chart 2026-27 hindi",
          "professional fees tds 10 percent",
          "rent par tds kitna"
      ],
      "primaryKeyword": "tds calculator",
      "introduction": "TDS यानी Tax Deducted at Source वह tax है जो भुगतान करने वाला रकम देने से पहले काटकर सरकार को जमा करता है। FY 2026-27 में दरें भुगतान के प्रकार पर निर्भर करती हैं और नए आयकर अधिनियम में section नंबर बदले हैं, इसलिए चालान या certificate पर नया संदर्भ जांचें। उदाहरण: professional fees ₹1,00,000 सालाना, जो ₹50,000 की सीमा से ऊपर है, इस पर 10% दर से TDS ₹10,000 कटेगा और हाथ में ₹90,000 आएंगे।\n\nतुलना के लिए contractor को ₹1,00,000 भुगतान पर व्यक्ति/HUF payee के लिए 1% यानी ₹1,000 और अन्य payee के लिए 2% यानी ₹2,000 TDS बन सकता है, सीमा शर्तें लागू होंगी। Building rent ₹60,000 महीना पर business payer के लिए 10% यानी ₹6,000 महीना TDS का उदाहरण बनता है, जबकि machinery rent पर दर 2% है। Bank ब्याज पर 10% TDS सीमा से ऊपर लागू होता है, senior citizen के लिए सीमा ऊंची है। TDS कटना अंतिम tax नहीं है — साल के अंत में कुल आय पर tax निकालकर TDS का credit Form 26AS/AIS से मिलाएं, ज़्यादा कटा हो तो refund का दावा return में होता है। PAN न देने पर ऊंची दर लग सकती है।",
      "howToSteps": [
          {
              "step": "भुगतान प्रकार चुनें",
              "description": "Professional fees, rent, contractor या ब्याज चुनें।"
          },
          {
              "step": "रकम डालें",
              "description": "सालाना या मासिक रकम सीमा के हिसाब से भरें।"
          },
          {
              "step": "Payee प्रकार बताएं",
              "description": "व्यक्ति/HUF या company होने से दर बदल सकती है।"
          },
          {
              "step": "कटा TDS मिलाएं",
              "description": "Form 26AS/AIS में credit जांचें।"
          }
      ],
      "faqs": [
          {
              "question": "₹1 लाख professional fees पर TDS कितना कटेगा?",
              "answer": "FY 2026-27 में सीमा से ऊपर professional fees पर 10% दर से ₹10,000 TDS कटेगा।"
          },
          {
              "question": "Contractor भुगतान पर TDS दर क्या है?",
              "answer": "व्यक्ति/HUF payee पर 1% और अन्य payee पर 2% दर है, भुगतान सीमा शर्तें लागू होती हैं।"
          },
          {
              "question": "Rent पर TDS कितना लगता है?",
              "answer": "Building rent पर business payer के लिए 10% और machinery rent पर 2% दर का प्रावधान है, मासिक सीमा जांचें।"
          },
          {
              "question": "TDS कटने के बाद भी return क्यों भरें?",
              "answer": "कुल आय पर असली tax निकालने, TDS credit लेने और ज़्यादा कटौती का refund पाने के लिए return ज़रूरी है।"
          },
          {
              "question": "PAN न देने पर क्या होगा?",
              "answer": "PAN उपलब्ध न हो तो ऊंची दर से TDS कट सकता है, इसलिए भुगतान से पहले PAN दें।"
          }
      ],
      "methodology": "TDS = भुगतान रकम x लागू दर%, जब रकम उस भुगतान प्रकार की सीमा से ऊपर हो। उदाहरण: professional fees ₹1,00,000 x 10% = ₹10,000। दरें FY 2026-27 के प्रावधानों पर आधारित हैं, भुगतान से पहले ताज़ा chart जांचें।",
      "exampleTable": [
          {
              "label": "Professional fees",
              "value": "₹1,00,000"
          },
          {
              "label": "TDS दर",
              "value": "10%"
          },
          {
              "label": "कटा TDS",
              "value": "₹10,000"
          },
          {
              "label": "हाथ में रकम",
              "value": "₹90,000"
          },
          {
              "label": "Contractor (व्यक्ति) तुलना",
              "value": "1% = ₹1,000"
          },
          {
              "label": "Building rent ₹60,000/महीना",
              "value": "10% = ₹6,000 महीना"
          }
      ],
      "sourceName": "Income Tax Department — TDS दरें",
      "sourceUrl": "https://www.incometax.gov.in",
      "relatedCalculators": [
          "income-tax-calculator",
          "advance-tax-calculator",
          "salary-calculator",
          "gst-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  },
  "advance-tax-calculator": {
      "seoTitle": "Advance Tax Calculator 2026-27 | Kist Kitni? Hindi",
      "hinglishTitle": "Advance tax ki har kist mein kitna bharna hoga?",
      "description": "Saal ka tax ₹1,00,000 ho to advance tax kistein ₹15,000, ₹30,000, ₹30,000 aur ₹25,000 hongi. Dates aur byaj niyam Hindi mein jaanein.",
      "keywords": [
          "advance tax calculator india",
          "advance tax due dates 2026-27",
          "advance tax kist hindi",
          "15 march advance tax"
      ],
      "primaryKeyword": "advance tax calculator",
      "introduction": "Advance tax वह tax है जो साल खत्म होने का इंतज़ार किए बिना किस्तों में भरा जाता है, खासकर जब TDS के बाद भी ₹10,000 या उससे ज़्यादा tax बनता हो। FY 2026-27 में किस्तें cumulative हैं: 15 जून 2026 तक कुल tax का 15%, 15 सितंबर तक 45%, 15 दिसंबर तक 75% और 15 मार्च 2027 तक 100% जमा होना चाहिए। उदाहरण: साल का अनुमानित tax TDS घटाकर ₹1,00,000 है। तब पहली किस्त ₹15,000, दूसरी में और ₹30,000 देकर कुल ₹45,000, तीसरी में और ₹30,000 देकर कुल ₹75,000 और आखिरी में ₹25,000 देकर पूरा ₹1,00,000 होगा।\n\nPresumptive scheme वाले taxpayer के लिए एकमुश्त 15 मार्च की व्यवस्था लागू हो सकती है। किस्त कम या देर से भरने पर ब्याज लग सकता है, इसलिए आय बदलते ही अनुमान ताज़ा करें — capital gain, freelance आय या ब्याज बढ़ने पर आखिरी किस्त में अंतर पूरा करना पड़ सकता है। भुगतान e-Pay Tax से सही tax year और PAN के साथ करें और challan संभालकर रखें, ताकि return में credit आसानी से मिले। Senior citizen के लिए शर्तों के साथ छूट का प्रावधान भी जांचें।",
      "howToSteps": [
          {
              "step": "साल का tax अनुमान लगाएं",
              "description": "कुल आय पर tax निकालकर TDS घटाएं, जैसे बचा tax ₹1,00,000।"
          },
          {
              "step": "पहली किस्त देखें",
              "description": "15 जून तक 15% यानी ₹15,000 का लक्ष्य रखें।"
          },
          {
              "step": "Cumulative लक्ष्य जांचें",
              "description": "सितंबर तक 45%, दिसंबर तक 75% कुल जमा होना चाहिए।"
          },
          {
              "step": "15 मार्च तक पूरा करें",
              "description": "आखिरी किस्त में बचा पूरा tax भरें और challan रखें।"
          }
      ],
      "faqs": [
          {
              "question": "₹1 लाख tax पर advance tax किस्तें कितनी होंगी?",
              "answer": "किस्तें ₹15,000, फिर ₹30,000, फिर ₹30,000 और आखिरी ₹25,000 होंगी, कुल ₹1,00,000।"
          },
          {
              "question": "Advance tax की आखिरी तारीख क्या है?",
              "answer": "FY 2026-27 के लिए 100% tax 15 मार्च 2027 तक जमा होना चाहिए।"
          },
          {
              "question": "Cumulative किस्त का मतलब क्या है?",
              "answer": "हर तारीख तक कुल जमा रकम का प्रतिशत तय है, सिर्फ उस तिमाही की रकम नहीं।"
          },
          {
              "question": "किस्त देर से भरने पर क्या होगा?",
              "answer": "कम या देर भुगतान पर नियमों के तहत ब्याज लग सकता है, इसलिए अनुमान समय पर ताज़ा करें।"
          },
          {
              "question": "Advance tax किसे भरना होता है?",
              "answer": "आम तौर पर जिसे TDS के बाद ₹10,000 या उससे ज़्यादा tax देना हो। Senior citizen छूट शर्तें जांचें।"
          }
      ],
      "methodology": "किस्त लक्ष्य: जून 15%, सितंबर 45%, दिसंबर 75%, मार्च 100% (cumulative)। हर किस्त = उस तारीख का लक्ष्य - पहले जमा रकम। उदाहरण कुल tax ₹1,00,000, TDS घटाने के बाद।",
      "exampleTable": [
          {
              "label": "साल का बचा tax",
              "value": "₹1,00,000"
          },
          {
              "label": "15 जून 2026 तक (15%)",
              "value": "₹15,000"
          },
          {
              "label": "15 सितंबर 2026 तक (45%)",
              "value": "कुल ₹45,000"
          },
          {
              "label": "15 दिसंबर 2026 तक (75%)",
              "value": "कुल ₹75,000"
          },
          {
              "label": "15 मार्च 2027 तक (100%)",
              "value": "कुल ₹1,00,000"
          }
      ],
      "sourceName": "Income Tax Department — advance tax",
      "sourceUrl": "https://www.incometax.gov.in",
      "relatedCalculators": [
          "income-tax-calculator",
          "tds-calculator",
          "gst-calculator",
          "salary-calculator"
      ],
      "authorName": "Harsh Raj",
      "lastUpdated": "2027-01-02",
      "seoUpgraded2027": true
  }
};
for (const cat of rawCalculatorCategories) for (const c of cat.calculators) { const o = TOOL_SEO_OVERRIDES_2027[c.id]; if (o) Object.assign(c, o); }

// Dedupe by calculator id (first/best entry wins) so listings and sitemap never repeat a tool.
const seenCalcIds = new Set<string>();
export const calculatorCategories: CalculatorCategory[] = rawCalculatorCategories
  .map((cat) => ({ ...cat, calculators: cat.calculators.filter((c) => !seenCalcIds.has(c.id) && seenCalcIds.add(c.id)) }))
  .filter((cat) => cat.calculators.length > 0);
