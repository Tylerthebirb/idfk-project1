export type CategoryId = 'oral' | 'lang' | 'ritual' | 'everyday' | 'photo';

export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  {
    id: 'oral',
    label: 'Oral history',
    blurb: 'Life accounts, work memory and migration, told in the first person.',
  },
  {
    id: 'lang',
    label: 'Language',
    blurb: 'Words, turns of phrase and small lexicons recorded where they are used.',
  },
  {
    id: 'ritual',
    label: 'Ritual',
    blurb: 'Songs, observances and pattern-making around the calendar year.',
  },
  {
    id: 'everyday',
    label: 'Everyday',
    blurb: 'Tea shops, ration queues, tools — ordinary places and objects.',
  },
  {
    id: 'photo',
    label: 'Photograph',
    blurb: 'Prints, plates and family albums lent for digitisation.',
  },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label])
) as Record<CategoryId, string>;
