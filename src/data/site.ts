// Single source of truth for site-level strings.
// Replace contactEmail with the real address before launch (see README).
export const SITE = {
  title: 'The Garhwal Archive',
  tagline: 'An archive of oral histories, language and daily memory from Garhwal, Uttarakhand.',
  contactEmail: 'archive@example.org',
  host: 'Netlify',
} as const;

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/archive', label: 'Archive' },
  { href: '/map', label: 'Map' },
  { href: '/youth', label: 'Youth Archive' },
  { href: '/contribute', label: 'Contribute' },
  { href: '/about', label: 'About' },
] as const;
