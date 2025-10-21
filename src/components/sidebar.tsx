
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
    roles: ['Receptionist', 'Super Admin'],
  },
  {
    href: '/appointments',
    icon: <Calendar />,
    label: 'Appointment Management',
    group: 'Front Desk',
    roles: ['Receptionist', 'Super Admin'],
  },
  {
    href: '/billing',
    icon: <DollarSign />,
    label: 'Billing & Payment Processing',
    group: 'Front Desk',
    roles: ['Receptionist', 'Super Admin'],
  },
  {
    href: '/queue-management',
    icon: <Users />,
    label: 'Patient Queue Handling',
    group: 'Front Desk',
    roles: ['Receptionist', 'Super Admin'],
  },
  {
    href: '/receptionist-reports',
    icon: <FileBarChart />,
    label: 'Daily Reports',
    group: 'Front Desk',
    roles: ['Receptionist', 'Super Admin'],
  },

  // Laboratory
  {
    href: '/lab-tests',
    icon: <FlaskConical />,
    label: 'Lab Tests',
    group: 'Laboratory',
    roles: ['Lab Tech', 'Super Admin'],
  },
  {
    href: '/lab-management',
    icon: <Database />,
    label: 'Lab Data Management',
    group: 'Laboratory',
    roles: ['Lab Tech', 'Super Admin'],
  },
  {
    href: '/lab-reports',
    icon: <BarChart3 />,
    label: 'Lab Reports',
    group: 'Laboratory',
    roles: ['Lab Tech', 'Super Admin'],
  },

  // Management
  {
    href: '/stock',
    icon: <Boxes />,
    label: 'Stock Control',
    group: 'Management',
    roles: ['Stock Manager', 'Super Admin'],
  },
  {
    href: '/stock/purchases',
    icon: <ShoppingCart />,
    label: 'Purchase Orders',
    group: 'Management',
    roles: ['Stock Manager', 'Super Admin'],
  },
  {
    href: '/stock-prediction',
    icon: <BrainCircuit />,
    label: 'Stock Prediction',
    group: 'Management',
    roles: ['Stock Manager', 'Super Admin'],
  },
   {
    href: '/stock/reports',
    icon: <FileBarChart />,
    label: 'Stock Reports',
    group: 'Management',
    roles: ['Stock Manager', 'Super Admin'],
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
    href: '/branches',
    icon: <Building />,
    label: 'Manage Branches',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '/permissions',
    icon: <KeyRound />,
    label: 'Set Permissions',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '/activity-logs',
    icon: <Shield />,
    label: 'Monitor Activity Logs',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '/data-backup',
    icon: <CloudCog />,
    label: 'Data & Backup',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  {
    href: '/reports',
    icon: <BarChart3 />,
    label: 'View All Reports',
    group: 'Core Responsibilities',
    roles: ['Super Admin'],
  },
  // Super Admin: Advanced Access
  {
    href: '/impersonate',
    icon: <UserCheck />,
    label: 'Impersonate Roles',
    group: 'Advanced Access',
    roles: ['Super Admin'],
  },
  {
    href: '/data-export',
    icon: <FileText />,
    label: 'Data Export',
    group: 'Advanced Access',
    roles: ['Super Admin'],
  },
  {
    href: '/offline-control',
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

  const roleSpecificGroups: Record<UserRole, NavLink['group'][]> = {
    'Doctor': ["Dashboard", "Doctor's Workbench"],
    'Receptionist': ["Dashboard", 'Front Desk'],
    'Lab Tech': ["Dashboard", 'Laboratory'],
    'Stock Manager': ["Dashboard", 'Management'],
    'Super Admin': ["Dashboard", "Doctor's Workbench", "Front Desk", "Laboratory", "Management", 'Core Responsibilities', 'Advanced Access'],
  };

  const availableNavGroups: NavGroup[] = [
    'Dashboard',
    "Doctor's Workbench",
    'Front Desk',
    'Laboratory',
    'Management',
    'Core Responsibilities',
    'Advanced Access'
  ]
  .filter(groupName => {
    if (currentUser.role === 'Super Admin') return true;
    return roleSpecificGroups[currentUser.role]?.includes(groupName as NavLink['group']);
  })
  .reduce<NavGroup[]>((acc, groupName) => {
    const groupLinks = navLinks
      .filter(link => {
        if (currentUser.role === 'Super Admin') {
            return link.group === groupName;
        }
        return link.group === groupName && hasAccess(link.roles);
      })
      .filter((link, index, self) => 
        index === self.findIndex((l) => (
          l.label === link.label && l.href === link.href
      )));
    
    if (groupLinks.length > 0) {
      if (acc.find(g => g.label === groupName)) return acc;
      acc.push({ label: groupName as NavLink['group'], links: groupLinks });
    }
    return acc;
  }, []);
  
  const renderGroup = (group: NavGroup) => {
    if (group.links.length === 0) return null;

    if (currentUser.role !== 'Super Admin' && group.label === 'Dashboard') {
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
    
    if (currentUser.role === 'Super Admin' && group.label === 'Dashboard') {
        return null;
    }


    return (
      <SidebarGroup>
        <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
        <SidebarMenu>
          {group.links.map((link) => (
            <SidebarMenuItem key={`${link.href}-${link.label}`}>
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

  const dashboardLink = navLinks.find(link => link.label === 'Dashboard');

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
        {dashboardLink && hasAccess(dashboardLink.roles) && (
             <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === dashboardLink.href}>
                        <Link href={dashboardLink.href} prefetch={false}>
                        {dashboardLink.icon}
                        {dashboardLink.label}
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        )}
        {availableNavGroups.map(group => (
            <React.Fragment key={group.label}>
              {renderGroup(group)}
            </React.Fragment>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
