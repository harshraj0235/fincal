// Aaj ke viral/trending picks — roz 3 PM viral task is list ko update karta hai.
// Sabse upar wala item aaj ka viral pick hai. Sirf live canonical URLs rakhein.
export interface TrendingPick {
  title: string;
  hindi: string;
  href: string;
  tag: string;
  date: string;
}

export const TRENDING_UPDATED = '3 जनवरी 2027';

export const TRENDING_PICKS: TrendingPick[] = [
  {
    title: 'Kitna Milega? DA Arrears + 8th Pay Salary Checker',
    hindi: 'अपना Level और Basic डालो — महीने कितना बढ़ेगा, arrears कितना बनेगा, share card के साथ',
    href: '/kitna-milega/',
    tag: 'Viral Tool',
    date: '2027-01-03',
  },
  {
    title: 'Aaj Sona-Chandi Bhav — Mere Shahar Ka Rate',
    hindi: '50 शहरों का आज का सोना भाव, रोज़ सुबह update',
    href: '/rates/sona-bhav/',
    tag: 'Roz Ka Bhav',
    date: '2027-01-03',
  },
  {
    title: 'DA Tracker — Mahangai Bhatta Kitna Badha',
    hindi: 'DA प्रतिशत, arrears हिसाब और अगली घोषणा की जानकारी एक जगह',
    href: '/da-tracker/',
    tag: 'Salary-DA',
    date: '2027-01-03',
  },
  {
    title: 'PM Kisan Status — Kist Ruki To Kya Karein',
    hindi: 'किस्त की स्थिति, eKYC और NPCI mapping की समस्या का हल',
    href: '/pm-kisan-status/',
    tag: 'Scheme Status',
    date: '2027-01-03',
  },
];
