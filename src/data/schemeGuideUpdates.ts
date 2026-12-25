// Batch-1 (25 Dec 2026) researched content refresh for top trending schemes.
// Applied over governmentSchemesData in the scheme post route. Sources: PIB /
// official portals as reported Dec 2026; verify on official site before applying.
export const schemeGuideUpdates: Record<string, any> = {
  'pm-kisan-samman-nidhi-yojana-2025': {
    lastUpdated: '2026-12-25',
    titleHindi: 'PM Kisan Samman Nidhi Yojana: 25वीं किस्त कब आएगी, status और eKYC कैसे check करें',
    excerptHindi: 'PM Kisan की 24वीं किस्त 30 अक्टूबर 2026 को जारी हुई, 25वीं किस्त (दिसंबर 2026–मार्च 2027) की तारीख अभी घोषित नहीं है। ₹6,000 सालाना, eKYC, land seeding और Aadhaar-bank linking की पूरी जानकारी।',
    benefits: ['₹6,000 प्रति वर्ष, 3 किस्तों में ₹2,000-₹2,000 सीधे बैंक खाते में','24वीं किस्त 30 अक्टूबर 2026 को 9.34 करोड़ से ज़्यादा किसानों को जारी','योजना 2030-31 तक जारी रखने की Cabinet मंज़ूरी (जुलाई 2026)','कोई बिचौलिया नहीं — DBT से सीधा भुगतान'],
    faqSchema: [
      {question:'PM Kisan की 25वीं किस्त कब आएगी?',answer:'25वीं किस्त दिसंबर 2026–मार्च 2027 अवधि की है, लेकिन 25 दिसंबर 2026 तक सरकार ने तारीख घोषित नहीं की है। PIB या कृषि मंत्रालय की घोषणा ही सही तारीख होगी, बाकी तारीखें अनुमान हैं।'},
      {question:'PM Kisan status कैसे check करें?',answer:'pmkisan.gov.in पर Farmers Corner में Know Your Status खोलें, registration number या mobile number डालें। किस्त रुकी हो तो eKYC, land seeding और Aadhaar-bank linking — ये तीनों check करें।'},
      {question:'PM Kisan eKYC कैसे करें?',answer:'तीन तरीके हैं: website पर Aadhaar OTP, PM Kisan mobile app पर face authentication, या CSC पर fingerprint। eKYC अनिवार्य है, बिना इसके किस्त रुक सकती है।'},
      {question:'क्या PM Kisan योजना बंद हो रही है?',answer:'नहीं। जुलाई 2026 में Cabinet ने योजना को 2026-27 से 2030-31 तक जारी रखने की मंज़ूरी दी है। राशि अभी भी ₹6,000 सालाना है।'},
    ],
  },
  'ayushman-bharat-health-insurance-2025': {
    lastUpdated: '2026-12-25',
    titleHindi: 'Ayushman Card कैसे बनाएं: ₹5 लाख मुफ्त इलाज, 70+ बुजुर्गों के लिए Vay Vandana card',
    excerptHindi: 'Ayushman Bharat PM-JAY में ₹5 लाख सालाना मुफ्त अस्पताल इलाज। 70 साल से ऊपर हर नागरिक को बिना income limit Vay Vandana card। Dec 2026 तक 50 करोड़ card जारी।',
    benefits: ['₹5 लाख प्रति परिवार प्रति वर्ष cashless अस्पताल इलाज','70+ हर नागरिक को Ayushman Vay Vandana card, income limit नहीं','परिवार पहले से PM-JAY में है तो बुजुर्गों को अलग से extra ₹5 लाख top-up','करीब 40,000 empanelled अस्पताल, सभी 36 राज्य/UT में लागू','Helpline 14555, card बनाना पूरी तरह मुफ्त'],
    faqSchema: [
      {question:'70 साल से ऊपर Ayushman card कैसे बनेगा?',answer:'beneficiary.nha.gov.in या Ayushman App पर mobile OTP से login करें, 70+ option चुनकर Aadhaar eKYC करें। Income की कोई शर्त नहीं है। CSC या empanelled अस्पताल के Ayushman Mitra से भी मुफ्त बनता है।'},
      {question:'Ayushman card में कितना इलाज मुफ्त है?',answer:'₹5 लाख प्रति वर्ष तक का cashless अस्पताल इलाज empanelled अस्पतालों में। यह भर्ती (admission) वाले इलाज के लिए है, OPD या दवाई की दुकान के खर्च के लिए नहीं।'},
      {question:'मेरा नाम Ayushman list में है या नहीं, कैसे पता करें?',answer:'beneficiary.nha.gov.in पर state और Aadhaar/ration card से search करें, या helpline 14555 पर call करें। 70 से कम उम्र में eligibility सरकारी list से तय होती है।'},
      {question:'CGHS/ECHS वाले बुजुर्ग Ayushman ले सकते हैं?',answer:'CGHS, ECHS या CAPF लाभार्थियों को अपनी मौजूदा योजना या PM-JAY — दोनों में से एक चुनना होता है।'},
    ],
  },
};
