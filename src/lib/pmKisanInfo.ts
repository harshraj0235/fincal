// PM Kisan Samman Nidhi facts — single source for /pm-kisan-status/ and
// /mera-moneycal/ so the two pages can never disagree (same pattern as
// daInfo.ts). Update ONLY here when a new instalment is announced/released,
// and bump PM_KISAN_CHECKED_AS_OF to the date you verified it on
// pmkisan.gov.in / PIB. Never put a guessed release date in this file.

/** Date these facts were last checked against official/PIB reporting. */
export const PM_KISAN_CHECKED_AS_OF = '1 January 2027';
export const PM_KISAN_CHECKED_AS_OF_HI = '1 January 2027';

export const PM_KISAN_OFFICIAL_URL = 'https://pmkisan.gov.in/';

/** Total benefit per eligible farmer family, per year (₹). */
export const PM_KISAN_ANNUAL_AMOUNT = 6000;
/** Amount of each instalment (₹), paid by DBT into the bank account. */
export const PM_KISAN_INSTALMENT_AMOUNT = 2000;
/** Instalments per year. */
export const PM_KISAN_INSTALMENTS_PER_YEAR = 3;

/** The three payment cycles in a year (period covered, not a release date). */
export const PM_KISAN_CYCLES = [
  'April – July',
  'August – November',
  'December – March',
] as const;

/** Most recent instalment actually released. */
export const PM_KISAN_LAST_INSTALMENT = {
  number: 24,
  /** Hindi ordinal used in copy, e.g. "24vi kist". */
  labelHi: '24vi kist',
  releasedOn: '30 October 2026',
  period: 'August – November 2026',
  /** Reported scale of the release (PIB / pmkisan.gov.in reporting). */
  farmers: '9.34 crore se zyada kisan',
  totalAmount: '₹18,690 crore se zyada',
  source:
    'pmkisan.gov.in par 24vi kist release ki jaankari (30 October 2026, Banaskantha, Gujarat se release) aur PIB reporting',
} as const;

/**
 * Next instalment. `dateAnnounced: false` is the honest state as of
 * PM_KISAN_CHECKED_AS_OF — the cycle is known, the release date is not.
 * When the government announces a date, set dateAnnounced: true and fill
 * announcedDate + source; every page reading this file updates together.
 */
export const PM_KISAN_NEXT_INSTALMENT = {
  number: 25,
  labelHi: '25vi kist',
  period: 'December 2026 – March 2027',
  dateAnnounced: false,
  announcedDate: null as string | null,
  source: null as string | null,
} as const;

/** eKYC is mandatory; without it the instalment is held. */
export const PM_KISAN_EKYC = {
  mandatory: true,
  methods: [
    {
      name: 'Aadhaar OTP (online)',
      detail:
        'pmkisan.gov.in par eKYC option me Aadhaar number aur mobile par aaya OTP dal kar ghar baithe ho jata hai.',
    },
    {
      name: 'CSC par biometric',
      detail:
        'OTP wala tareeka fail ho to najdeeki CSC (Common Service Centre) par angutha (biometric) laga kar eKYC karwayein — ye sabse pakka tareeka hai.',
    },
  ],
  /** Other records that must be in order for the money to land. */
  alsoRequired: [
    'Bank khata Aadhaar se link (DBT ke liye)',
    'Land seeding "Yes" — zameen ka record PM Kisan se juda ho',
    'Naam Aadhaar ke hisaab se sahi ho',
  ],
} as const;

/** One honest line about the next instalment, safe to show anywhere. */
export function pmKisanNextInstalmentLine(): string {
  const next = PM_KISAN_NEXT_INSTALMENT;
  if (next.dateAnnounced && next.announcedDate) {
    return `${next.labelHi} ki aadhikarik tarikh ${next.announcedDate} ghoshit ho gayi hai (${next.period} cycle).`;
  }
  return `${PM_KISAN_CHECKED_AS_OF_HI} tak ${next.labelHi} ki aadhikarik tarikh ghoshit nahi hui hai. Ye kist ${next.period} cycle ki hai — tarikh aate hi yahi update hoga, afwah wali tarikh par bharosa na karein.`;
}

/** One line about the last released instalment. */
export function pmKisanLastInstalmentLine(): string {
  const last = PM_KISAN_LAST_INSTALMENT;
  return `${last.labelHi} (${last.period}) ${last.releasedOn} ko jaari ho chuki hai — ${last.totalAmount}, ${last.farmers} ke khate me DBT se gaya.`;
}

export function pmKisanInr(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}
