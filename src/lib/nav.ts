/** The page's sections, in order — the header, the phone menu and the footer all list these. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#start', label: 'What brings you in' },
  { href: '#appointments', label: 'Appointments & prices' },
  { href: '#first-visit', label: 'First visit' },
  { href: '#clinic', label: 'The clinic' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
