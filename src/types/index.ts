export interface Portal {
  id: string;
  name: string;
  abbreviation: string;
  description: string;
  icon: string;
  iconColor: string;
  gradientColor: string;
  status: {
    label: string;
    value: string | number;
  };
  isOnline?: boolean;
  headerMenus: string[];
  detailPage: {
    title: string;
    subtitle: string;
    quote: string;
    heroImage: string;
    about: string;
    sidebarMenu: SidebarMenuItem[];
    updates: Update[];
    stats: Stat[];
  };
}

export interface SidebarMenuItem {
  id: string;
  label: string;
  icon: string;
  hasSubmenu?: boolean;
}

export interface Update {
  id: string;
  title: string;
  size: string;
}

export interface Stat {
  icon: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export type ViewMode = 'grid' | 'list';