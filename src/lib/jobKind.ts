// Sarkari-style update classification from the post title.
// One canonical post per intent; the kind only decides which hub box it shows in.
export type JobKind = 'result' | 'admit' | 'answer' | 'latest';

export const JOB_KINDS: { key: JobKind; label: string; hindi: string; head: string }[] = [
  { key: 'result', label: 'Result', hindi: 'परिणाम', head: 'bg-emerald-700' },
  { key: 'admit', label: 'Admit Card', hindi: 'प्रवेश पत्र', head: 'bg-orange-600' },
  { key: 'latest', label: 'Latest Jobs', hindi: 'नई भर्ती', head: 'bg-blue-800' },
  { key: 'answer', label: 'Answer Key', hindi: 'उत्तर कुंजी', head: 'bg-purple-800' },
];

export function jobKind(title: string): JobKind {
  const t = title.toLowerCase();
  if (/answer key|उत्तर कुंजी|response sheet|objection/.test(t)) return 'answer';
  if (/admit card|hall ticket|प्रवेश पत्र|call letter|exam city|document verification|interview schedule|dv notice/.test(t)) return 'admit';
  if (/\bresult\b|score ?card|परिणाम|merit list|cut ?off/.test(t)) return 'result';
  return 'latest';
}

export function lastDateOf(dates: { label: string; date: string }[] = []): string {
  const hit = dates.find((d) => /last|antim|अंतिम/i.test(d.label));
  return hit ? hit.date : '';
}
