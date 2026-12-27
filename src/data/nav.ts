export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };

// Groups show as dropdowns on laptops and as headed lists in the phone menu.
export const navGroups: NavGroup[] = [
  { label: 'Background', links: [
    { label: 'Education', href: '/education/' },
    { label: 'Certifications and Training', href: '/certifications/' },
  ] },
  { label: 'Work', links: [
    { label: 'Projects and Labs', href: '/projects/' },
    { label: 'Knowledge Base', href: '/knowledge/' },
  ] },
];
export const aboutLink: NavLink = { label: 'About', href: '/about/' };
export const topLinks: NavLink[] = [
  { label: 'CV', href: '/cv/' },
  { label: 'Contact', href: '/contact/' },
];
