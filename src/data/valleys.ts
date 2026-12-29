export type ValleyId = 'alaknanda' | 'bhagirathi' | 'mandakini' | 'pindar';

export const VALLEYS: { id: ValleyId; label: String }[] = [
  { id: 'alaknanda', label: 'Alaknanda' },
  { id: 'bhagirathi', label: 'Bhagirathi' },
  { id: 'mandakini', label: 'Mandakini' },
  { id: 'pindar', label: 'Pindar' },
];

export const VALLEY_LABEL: Record<ValleyId, string> = {
  alaknanda: 'Alaknanda',
  bhagirathi: 'Bhagirathi',
  mandakini: 'Mandakini',
  pindar: 'Pindar',
};
