import { IconName } from './icons.data';

export type NavLabelKey = 'profile' | 'process' | 'projects' | 'contact' | 'blog';

export interface NavItem {
  labelKey: NavLabelKey;
  href: string;
  fragment?: string;
  type: 'anchor' | 'route';
  icon?: IconName;
}

export const NAVIGATION: NavItem[] = [
  { labelKey: 'profile', href: '/', fragment: 'about', type: 'anchor', icon: 'person' },
  { labelKey: 'process', href: '/', fragment: 'process', type: 'anchor', icon: 'account_tree' },
  { labelKey: 'projects', href: '/', fragment: 'projects', type: 'anchor', icon: 'rocket_launch' },
  { labelKey: 'contact', href: '/', fragment: 'contact-form', type: 'anchor', icon: 'mail' },
  { labelKey: 'blog', href: '/blog', type: 'route', icon: 'article' },
];
