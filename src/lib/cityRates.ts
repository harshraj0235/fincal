// City-wise sona/chandi bhav — single source for /rates/sona-bhav/ pages.
// DAILY UPDATE: the 07:00 rates cron updates the IBJA base constants below
// (and RATE_DATE_LABEL) from the latest IBJA AM/PM benchmark; all 50 city
// pages recompute from these. Method is labelled on-page: IBJA benchmark is
// the all-India base; a city's dukaan bhav = base + 3% GST (+ making charges
// on jewellery), and the local sarafa association/jeweller may differ slightly.
export const RATE_DATE_LABEL = '31 दिसंबर 2026 (IBJA PM बंद भाव)';
export const RATE_UPDATED_ISO = '2026-12-31';
export const IBJA_GOLD_24K_10G = 123272; // ₹ per 10g, IBJA 31 Dec 2026 PM
export const IBJA_GOLD_22K_10G = 112917; // ₹ per 10g, IBJA 31 Dec 2026 PM
export const IBJA_SILVER_999_KG = 146462; // ₹ per kg, IBJA 31 Dec 2026 PM
export const GST_PERCENT = 3;

export interface CityRate {
  slug: string;
  name: string; // English
  hindi: string;
  state: string; // Hindi
  market: string; // local sarafa note (Hindi)
}

export const CITY_RATES: CityRate[] = [
  { slug: 'delhi', name: 'Delhi', hindi: 'दिल्ली', state: 'दिल्ली', market: 'करोल बाग़ और चांदनी चौक के सराफ़ा बाज़ार में भाव रोज़ सुबह तय होता है' },
  { slug: 'mumbai', name: 'Mumbai', hindi: 'मुंबई', state: 'महाराष्ट्र', market: 'झवेरी बाज़ार देश के सबसे बड़े सोना बाज़ारों में है, यहाँ का भाव पूरे महाराष्ट्र को दिशा देता है' },
  { slug: 'chennai', name: 'Chennai', hindi: 'चेन्नई', state: 'तमिलनाडु', market: 'टी. नगर की बड़ी ज्वेलरी दुकानों पर 22 कैरेट का भाव सबसे ज़्यादा पूछा जाता है' },
  { slug: 'kolkata', name: 'Kolkata', hindi: 'कोलकाता', state: 'पश्चिम बंगाल', market: 'बड़ाबाज़ार और बौबाज़ार के सराफ़ा में भाव IBJA के करीब रहता है' },
  { slug: 'bengaluru', name: 'Bengaluru', hindi: 'बेंगलुरु', state: 'कर्नाटक', market: 'चिकपेट और कमर्शियल स्ट्रीट पर ज्वेलरी की सबसे ज़्यादा दुकानें हैं' },
  { slug: 'hyderabad', name: 'Hyderabad', hindi: 'हैदराबाद', state: 'तेलंगाना', market: 'आबिड्स और बंजारा हिल्स में शादी-ब्याह के सीज़न में भाव पर प्रीमियम बढ़ जाता है' },
  { slug: 'ahmedabad', name: 'Ahmedabad', hindi: 'अहमदाबाद', state: 'गुजरात', market: 'माणेक चौक का सराफ़ा बाज़ार गुजरात भर के भाव तय करता है' },
  { slug: 'pune', name: 'Pune', hindi: 'पुणे', state: 'महाराष्ट्र', market: 'लक्ष्मी रोड पर सोने की दुकानों की लंबी कतार है, भाव मुंबई के करीब रहता है' },
  { slug: 'jaipur', name: 'Jaipur', hindi: 'जयपुर', state: 'राजस्थान', market: 'जौहरी बाज़ार कुंदन-मीना ज्वेलरी के लिए मशहूर है' },
  { slug: 'lucknow', name: 'Lucknow', hindi: 'लखनऊ', state: 'उत्तर प्रदेश', market: 'अमीनाबाद और हज़रतगंज में सराफ़ा की बड़ी दुकानें हैं' },
  { slug: 'kanpur', name: 'Kanpur', hindi: 'कानपुर', state: 'उत्तर प्रदेश', market: 'बिरहाना रोड सराफ़ा बाज़ार का केंद्र है' },
  { slug: 'nagpur', name: 'Nagpur', hindi: 'नागपुर', state: 'महाराष्ट्र', market: 'इतवारी सराफ़ा बाज़ार विदर्भ भर को भाव देता है' },
  { slug: 'indore', name: 'Indore', hindi: 'इंदौर', state: 'मध्य प्रदेश', market: 'सराफ़ा बाज़ार दिन में सोने-चांदी और रात में खाने के लिए मशहूर है' },
  { slug: 'bhopal', name: 'Bhopal', hindi: 'भोपाल', state: 'मध्य प्रदेश', market: 'न्यू मार्केट और चौक बाज़ार में ज्वेलरी की दुकानें ज़्यादा हैं' },
  { slug: 'patna', name: 'Patna', hindi: 'पटना', state: 'बिहार', market: 'बाकरगंज और अशोक राजपथ पर सराफ़ा की दुकानें हैं' },
  { slug: 'surat', name: 'Surat', hindi: 'सूरत', state: 'गुजरात', market: 'हीरा नगरी सूरत में सोने का कारोबार भी बड़ा है, भाव अहमदाबाद के करीब रहता है' },
  { slug: 'vadodara', name: 'Vadodara', hindi: 'वडोदरा', state: 'गुजरात', market: 'मांडवी और अलकापुरी में ज्वेलरी शोरूम ज़्यादा हैं' },
  { slug: 'rajkot', name: 'Rajkot', hindi: 'राजकोट', state: 'गुजरात', market: 'सोनी बाज़ार सौराष्ट्र का सराफ़ा केंद्र है' },
  { slug: 'coimbatore', name: 'Coimbatore', hindi: 'कोयंबटूर', state: 'तमिलनाडु', market: 'ओप्पनाकारा स्ट्रीट पर सोने की दुकानों की भरमार है' },
  { slug: 'madurai', name: 'Madurai', hindi: 'मदुरै', state: 'तमिलनाडु', market: 'दक्षिण मासी स्ट्रीट ज्वेलरी के लिए जानी जाती है' },
  { slug: 'kochi', name: 'Kochi', hindi: 'कोच्चि', state: 'केरल', market: 'केरल में सोना खरीदना निवेश माना जाता है, भाव चेन्नई के करीब रहता है' },
  { slug: 'thiruvananthapuram', name: 'Thiruvananthapuram', hindi: 'तिरुवनंतपुरम', state: 'केरल', market: 'चालाई बाज़ार सराफ़ा का पुराना केंद्र है' },
  { slug: 'visakhapatnam', name: 'Visakhapatnam', hindi: 'विशाखापत्तनम', state: 'आंध्र प्रदेश', market: 'द्वारका नगर में बड़े ज्वेलरी शोरूम हैं' },
  { slug: 'vijayawada', name: 'Vijayawada', hindi: 'विजयवाड़ा', state: 'आंध्र प्रदेश', market: 'बेसेंट रोड पर सोने की दुकानें ज़्यादा हैं' },
  { slug: 'mysuru', name: 'Mysuru', hindi: 'मैसुरु', state: 'कर्नाटक', market: 'देवराज मार्केट के आसपास सराफ़ा दुकानें हैं' },
  { slug: 'mangaluru', name: 'Mangaluru', hindi: 'मंगलुरु', state: 'कर्नाटक', market: 'हंपनकट्टा में ज्वेलरी शोरूम केंद्रित हैं' },
  { slug: 'hubballi', name: 'Hubballi', hindi: 'हुबली', state: 'कर्नाटक', market: 'दुर्गद बैल सराफ़ा बाज़ार उत्तर कर्नाटक को भाव देता है' },
  { slug: 'bhubaneswar', name: 'Bhubaneswar', hindi: 'भुवनेश्वर', state: 'ओडिशा', market: 'शहीद नगर और जनपथ पर ज्वेलरी शोरूम हैं' },
  { slug: 'cuttack', name: 'Cuttack', hindi: 'कटक', state: 'ओडिशा', market: 'चांदी की तारकशी के लिए कटक मशहूर है, चांदी का भाव यहाँ खास पूछा जाता है' },
  { slug: 'guwahati', name: 'Guwahati', hindi: 'गुवाहाटी', state: 'असम', market: 'फैंसी बाज़ार पूर्वोत्तर का सराफ़ा केंद्र है' },
  { slug: 'ranchi', name: 'Ranchi', hindi: 'रांची', state: 'झारखंड', market: 'मेन रोड पर ज्वेलरी की बड़ी दुकानें हैं' },
  { slug: 'raipur', name: 'Raipur', hindi: 'रायपुर', state: 'छत्तीसगढ़', market: 'सदर बाज़ार सराफ़ा का केंद्र है' },
  { slug: 'jabalpur', name: 'Jabalpur', hindi: 'जबलपुर', state: 'मध्य प्रदेश', market: 'कमानिया गेट के आसपास सराफ़ा दुकानें हैं' },
  { slug: 'gwalior', name: 'Gwalior', hindi: 'ग्वालियर', state: 'मध्य प्रदेश', market: 'सराफ़ा बाज़ार महाराज बाड़ा के पास है' },
  { slug: 'agra', name: 'Agra', hindi: 'आगरा', state: 'उत्तर प्रदेश', market: 'किनारी बाज़ार सराफ़ा के लिए जाना जाता है' },
  { slug: 'varanasi', name: 'Varanasi', hindi: 'वाराणसी', state: 'उत्तर प्रदेश', market: 'ठठेरी बाज़ार पीतल के साथ सोने-चांदी का भी केंद्र है' },
  { slug: 'meerut', name: 'Meerut', hindi: 'मेरठ', state: 'उत्तर प्रदेश', market: 'आबू लेन और सदर में ज्वेलरी दुकानें ज़्यादा हैं' },
  { slug: 'noida', name: 'Noida', hindi: 'नोएडा', state: 'उत्तर प्रदेश', market: 'सेक्टर 18 और अट्टा मार्केट में ब्रांडेड ज्वेलरी शोरूम हैं, भाव दिल्ली के बराबर रहता है' },
  { slug: 'ghaziabad', name: 'Ghaziabad', hindi: 'गाज़ियाबाद', state: 'उत्तर प्रदेश', market: 'तुराब नगर सराफ़ा बाज़ार का केंद्र है' },
  { slug: 'dehradun', name: 'Dehradun', hindi: 'देहरादून', state: 'उत्तराखंड', market: 'पलटन बाज़ार में सराफ़ा दुकानें हैं' },
  { slug: 'haridwar', name: 'Haridwar', hindi: 'हरिद्वार', state: 'उत्तराखंड', market: 'मोती बाज़ार में धार्मिक खरीदारी के साथ सोना भी बिकता है' },
  { slug: 'amritsar', name: 'Amritsar', hindi: 'अमृतसर', state: 'पंजाब', market: 'गुरु बाज़ार सराफ़ा का पुराना केंद्र है' },
  { slug: 'ludhiana', name: 'Ludhiana', hindi: 'लुधियाना', state: 'पंजाब', market: 'चौड़ा बाज़ार में ज्वेलरी दुकानें केंद्रित हैं' },
  { slug: 'jalandhar', name: 'Jalandhar', hindi: 'जालंधर', state: 'पंजाब', market: 'रेनक बाज़ार सराफ़ा के लिए जाना जाता है' },
  { slug: 'chandigarh', name: 'Chandigarh', hindi: 'चंडीगढ़', state: 'चंडीगढ़', market: 'सेक्टर 22 और 17 में ब्रांडेड शोरूम ज़्यादा हैं' },
  { slug: 'shimla', name: 'Shimla', hindi: 'शिमला', state: 'हिमाचल प्रदेश', market: 'लोअर बाज़ार में सराफ़ा दुकानें हैं, भाव चंडीगढ़ के करीब रहता है' },
  { slug: 'jammu', name: 'Jammu', hindi: 'जम्मू', state: 'जम्मू-कश्मीर', market: 'लखदाता बाज़ार सराफ़ा का केंद्र है' },
  { slug: 'srinagar', name: 'Srinagar', hindi: 'श्रीनगर', state: 'जम्मू-कश्मीर', market: 'हरि सिंह हाई स्ट्रीट पर ज्वेलरी दुकानें हैं' },
  { slug: 'udaipur', name: 'Udaipur', hindi: 'उदयपुर', state: 'राजस्थान', market: 'बापू बाज़ार में सराफ़ा दुकानें हैं' },
  { slug: 'jodhpur', name: 'Jodhpur', hindi: 'जोधपुर', state: 'राजस्थान', market: 'त्रिपोलिया बाज़ार सराफ़ा के लिए मशहूर है' },
];

export const getCityRate = (slug: string) => CITY_RATES.find((c) => c.slug === slug);
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const withGst = (n: number) => n * (1 + GST_PERCENT / 100);
