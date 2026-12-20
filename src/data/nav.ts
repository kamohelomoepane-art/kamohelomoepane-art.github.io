export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };

export const navGroups: NavGroup[] = [
  { label: 'About', links: [
    { label: 'About and My Journey', href: '/about/' },
    { label: "Where I'm Heading", href: '/where-im-heading/' },
  ] },
  { label: 'Background', links: [
    { label: 'Education', href: '/education/' },
    { label: 'Certifications and Training', href: '/certifications/' },
    { label: 'Skills', href: '/skills/' },
  ] },
  { label: 'Work', links: [
    { label: 'Projects and Labs', href: '/projects/' },
    { label: 'Knowledge Base', href: '/knowledge/' },
    { label: 'Currently Learning', href: '/learning/' },
  ] },
];
export const topLinks: NavLink[] = [
  { label: 'CV', href: '/cv/' },
  { label: 'Contact', href: '/contact/' },
];
