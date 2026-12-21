import type { DictKey } from '@/lib/i18n';

export interface NavItem {
  labelKey: DictKey;
  href: string;
}

export const navItems: NavItem[] = [
  { labelKey: 'nav.home', href: '/' },
  { labelKey: 'nav.curriculum', href: '/curriculum' },
  { labelKey: 'nav.research', href: '/research' },
  { labelKey: 'nav.facilities', href: '/facilities' },
  { labelKey: 'nav.faculty', href: '/faculty' },
  { labelKey: 'nav.services', href: '/services' },
  { labelKey: 'nav.contact', href: '/contact' },
];

/**
 * Menu desktop GỌN 1 DÒNG (12/2026): bỏ "Trang chủ" (logo đã về trang chủ) và gom
 * Giảng viên + Cơ sở vật chất vào nhóm "Giới thiệu". Mobile + footer vẫn dùng navItems đầy đủ.
 */
export type DesktopNavEntry =
  | { kind: 'link'; labelKey: DictKey; href: string }
  | { kind: 'group'; label: { vi: string; en: string; ja: string }; items: NavItem[] };

export const desktopNav: DesktopNavEntry[] = [
  { kind: 'link', labelKey: 'nav.curriculum', href: '/curriculum' },
  { kind: 'link', labelKey: 'nav.research', href: '/research' },
  {
    kind: 'group',
    label: { vi: 'Giới thiệu', en: 'About', ja: '紹介' },
    items: [
      { labelKey: 'nav.faculty', href: '/faculty' },
      { labelKey: 'nav.facilities', href: '/facilities' },
    ],
  },
  { kind: 'link', labelKey: 'nav.services', href: '/services' },
  { kind: 'link', labelKey: 'nav.contact', href: '/contact' },
];

export const ctaButton = {
  labelKey: 'nav.cta' as DictKey,
  href: 'https://vju.ac.vn/ttts2026/',
  external: true,
};
