import {
  Banknote,
  BookOpen,
  Boxes,
  ClipboardList,
  FileBarChart,
  GraduationCap,
  LayoutDashboard,
  School,
  Settings,
  Users,
  UsersRound,
  UserSquare2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type NavKey =
  | 'dashboard'
  | 'students'
  | 'teachers'
  | 'parents'
  | 'classes'
  | 'subjects'
  | 'attendance'
  | 'examinations'
  | 'results'
  | 'finance'
  | 'library'
  | 'inventory'
  | 'reports'
  | 'settings';

export type NavGroup = {
  key: string;
  items: { key: NavKey; href: string; icon: LucideIcon }[];
};

export const navGroups: NavGroup[] = [
  {
    key: 'groupOverview',
    items: [{ key: 'dashboard', href: '/', icon: LayoutDashboard }],
  },
  {
    key: 'groupPeople',
    items: [
      { key: 'students', href: '/students', icon: Users },
      { key: 'teachers', href: '/teachers', icon: UserSquare2 },
      { key: 'parents', href: '/parents', icon: UsersRound },
    ],
  },
  {
    key: 'groupAcademics',
    items: [
      { key: 'classes', href: '/classes', icon: School },
      { key: 'subjects', href: '/subjects', icon: BookOpen },
      { key: 'attendance', href: '/attendance', icon: ClipboardList },
      { key: 'examinations', href: '/examinations', icon: GraduationCap },
      { key: 'results', href: '/results', icon: FileBarChart },
    ],
  },
  {
    key: 'groupOperations',
    items: [
      { key: 'finance', href: '/finance', icon: Banknote },
      { key: 'library', href: '/library', icon: BookOpen },
      { key: 'inventory', href: '/inventory', icon: Boxes },
      { key: 'reports', href: '/reports', icon: FileBarChart },
    ],
  },
  {
    key: 'groupAdmin',
    items: [{ key: 'settings', href: '/settings', icon: Settings }],
  },
];

export const navItems: Record<
  NavKey,
  { href: string; icon: LucideIcon }
> = Object.fromEntries(
  navGroups.flatMap((g) => g.items.map((i) => [i.key, { href: i.href, icon: i.icon }]))
) as Record<NavKey, { href: string; icon: LucideIcon }>;

export const navKeys = Object.keys(navItems) as NavKey[];
