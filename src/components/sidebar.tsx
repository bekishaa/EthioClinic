
"use client";

import * as React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import {
  LayoutDashboard,
  Users,
  Calendar,
  DollarSign,
  ScrollText,
  FlaskConical,
  BrainCircuit,
  UserCog,
  Settings,
  Shield,
  Database,
  BarChart3,
  Building,
  KeyRound,
  CloudCog,
  UserCheck,
  FileText,
  ToggleLeft,
  Boxes,
  ShoppingCart,
  FileBarChart,
  ClipboardPlus,
  Send,
  FileHeart,
  Banknote,
  FileWarning
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import type { UserRole } from '@/lib/types';
import { usePathname } from 'next/navigation';

type NavLink = {
  href: string;
  icon: React.ReactNode;
  label: string;
  group: 'Dashboard' | "Doctor's Workbench" | 'Front Desk' | 'Laboratory' | 'Management' | 'Core Responsibilities' | 'Advanced Access';
  roles: UserRole[];
};

const navLinks: NavLink[] = [
  // General Links
  {
    href: '/',
    icon: <LayoutDashboard />,
    label: 'Dashboard',
    group: 'Dashboard',
    roles: ['Super Admin', 'Doctor', 'Receptionist', 'Lab Tech', 'Stock Manager'],
  },
  // Doctor's Workbench
  {
    href: '/appointments',
    icon: <Calendar />,
    label: 'Appointments',
    group: "Doctor's Workbench",
    roles: ['Doctor', 'Super Admin'],
  },
  {
    href: '/clinical-documentation',
    icon: <ClipboardPlus />,
    label: 'Clinical Documentation',
    group: "Doctor's Workbench",
    roles: ['Doctor', 'Super Admin'],
  },
  {
    href: '/prescriptions',
    icon: <ScrollText />,
    label: 'Prescriptions',
    group: "Doctor's Workbench",
    roles: ['Doctor', 'Super Admin'],
  },
  {
    href: '/lab-tests',
    icon: <FlaskConical />,
    label: 'Lab Orders',
    group: "Doctor's Workbench",
    roles: ['Doctor', 'Super Admin'],
  },
  {
    href: '/referrals',
    icon: <Send />,
    label: 'Referrals',
    group: "Doctor's Workbench",
    roles: ['Doctor', 'Super Admin'],
  },
  {
    href: '/doctor-reports',
    icon: <FileHeart />,
    label: 'Reports',
    group: "Doctor's Workbench",
    roles: ['Doctor', 'Super Admin'],
  },

  // Front Desk - For Receptionist
  {
    href: '/patients',
    icon: <Users />,
    label: 'Patient Registration',
    group: 'Front Desk',
    roles: ['Super Admin', 'Receptionist'],
  },
  {
    href: '/appointments',
    icon: <Calendar />,
    label: 'Appointment Management',
    group: 'Front Desk',
    roles: ['Super Admin', 'Receptionist'],
  },
  {
    href: '/billing',
    icon: <DollarSign />,
    label: 'Billing & Payment Processing',
    group: 'Front Desk',
    roles: ['Super Admin', 'Receptionist'],
  },
  {
    href: '/queue-management',
    icon: <Users />,
    label: 'Patient Queue Handling',
    group: 'Front Desk',
    roles: ['Super Admin', 'Receptionist'],
  },
  {
    href: '/receptionist-reports',
    icon: <FileBarChart />,
    label: 'Daily Reports',
    group: 'Front Desk',
    roles: ['Super Admin', 'Receptionist'],
  },

  // Laboratory
  {
    href: '/lab-tests',
    icon: <FlaskConical />,
    label: 'Lab Tests',
    group: 'Laboratory',
    roles: ['Super Admin', 'Lab Tech'],
  },
  {
    href: '/lab-management',
    icon: <Database />,
    label: 'Lab Data Management',
    group: 'Laboratory',
    roles: ['Super Admin', 'Lab Tech'],
  },
  {
    href: '/lab-reports',
    icon: <BarChart3 />,
    label: 'Lab Reports',
    group: 'Laboratory',
    roles: ['Super Admin', 'Lab Tech'],
  },

  // Management
  {
    href: '/stock',
    icon: <Boxes />,
    label: 'Stock Control',
    group: 'Management',
    roles: ['Super Admin', 'Stock Manager'],
  },
  {
    href: '/stock/purchases',
    icon: <ShoppingCart />,
    label: 'Purchase Orders',
    group: 'Management',
    roles: ['Super Admin', 'Stock Manager'],
  },
  {
    href: '/stock-prediction',
    icon: <BrainCircuit />,
    label: 'Stock Prediction',
    group: 'Management',
    roles: ['Super Admin', 'Stock Manager'],
  },
   {
    href: '/stock/reports',
    icon: <FileBarChart />,
    label: 'Stock Reports',
    group: 'Management',
    roles: ['Super Admin', 'Stock Manager'],
  },
  
  // Super Admin: Core Responsibilities
  {
    href: '/users',
    icon: <UserCog />,
    label: 'Manage Users & Roles',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '/system-settings',
    icon: <Settings />,
    label: 'Configure System',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <Building />,
    label: 'Manage Branches',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <KeyRound />,
    label: 'Set Permissions',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <Shield />,
    label: 'Monitor Activity Logs',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <CloudCog />,
    label: 'Data & Backup',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <BarChart3 />,
    label: 'View All Reports',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  // Super Admin: Advanced Access
  {
    href: '#',
    icon: <UserCheck />,
    label: 'Impersonate Roles',
    group: 'Advanced Access',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <FileText />,
    label: 'Data Export',
    group: 'Advanced Access',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <ToggleLeft />,
    label: 'Offline Mode Control',
    group: 'Advanced Access',
    roles: ['Super Admin'],
  },
];

type NavGroup = {
  label: NavLink['group'];
  links: NavLink[];
}

export function AppSidebar() {
  const { currentUser } = useAuth();
  const pathname = usePathname();

  if (!currentUser) return null;

  const hasAccess = (roles: UserRole[]) => roles.includes(currentUser.role);

  const availableNavGroups: NavGroup[] = [
    'Dashboard',
    "Doctor's Workbench",
    'Front Desk',
    'Laboratory',
    'Management',
    'Core Responsibilities',
    'Advanced Access'
  ]
  .reduce<NavGroup[]>((acc, groupName) => {
    const groupLinks = navLinks
      .filter(link => link.group === groupName && hasAccess(link.roles))
      .filter((link, index, self) => 
        index === self.findIndex((l) => (
          l.label === link.label && l.href === link.href
      )));
    
    if (groupLinks.length > 0) {
      // For Super Admin, we want to show everything, but prevent duplicates for other roles.
      if (currentUser.role === 'Super Admin' && groupName !== 'Dashboard') {
         if (acc.find(g => g.label === groupName)) return acc;
      }
      acc.push({ label: groupName as NavLink['group'], links: groupLinks });
    }
    return acc;
  }, []);

  const renderGroup = (group: NavGroup) => {
    // Hide groups for super admin if they are meant for other roles primarily
    if (currentUser.role === 'Super Admin' && 
        (group.label === "Doctor's Workbench" || group.label === 'Front Desk' || group.label === 'Laboratory' || group.label === 'Management')) {
      return null;
    }

    // Hide groups if the user role does not match
    const roleGroupMap: Record<UserRole, NavLink['group'][]> = {
      'Doctor': ["Doctor's Workbench"],
      'Receptionist': ['Front Desk'],
      'Lab Tech': ['Laboratory'],
      'Stock Manager': ['Management'],
      'Super Admin': [], // Super admin sees filtered list
    };

    if (currentUser.role !== 'Super Admin' && roleGroupMap[currentUser.role] && !roleGroupMap[currentUser.role].includes(group.label) && group.label !== 'Dashboard') {
        return null;
    }

    // Don't render group if no links are accessible
    if (group.links.length === 0) return null;

     if (group.label === 'Dashboard') {
      return (
        <SidebarMenu>
          {group.links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton asChild isActive={pathname === link.href}>
                <Link href={link.href} prefetch={false}>
                  {link.icon}
                  {link.label}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      );
    }

    return (
      <SidebarGroup>
        <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
        <SidebarMenu>
          {group.links.map((link) => (
            <SidebarMenuItem key={link.label}>
              <SidebarMenuButton asChild isActive={pathname.startsWith(link.href)}>
                <Link href={link.href} prefetch={false}>
                  {link.icon}
                  {link.label}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    );
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Icons.logo className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-headline font-bold text-foreground">
            EthioClinic
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {availableNavGroups.map(group => (
            <React.Fragment key={group.label}>
              {renderGroup(group)}
            </React.Fragment>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
