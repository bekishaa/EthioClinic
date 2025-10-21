
"use client";

import React from 'react';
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
  Tag,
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
    href: '/lab-pricing',
    icon: <Tag />,
    label: 'Manage Lab Pricing',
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

  const availableNavGroups: NavGroup[] = (roleSpecificGroups[currentUser.role] || [])
    .map(groupName => ({
      label: groupName,
      links: navLinks
        .filter(link => link.group === groupName && hasAccess(link.roles))
        // Deduplicate links
        .filter((link, index, self) => index === self.findIndex(l => l.href === link.href && l.label === link.label))
    }))
    .filter(group => group.links.length > 0);

  const renderGroup = (group: NavGroup, isSuperAdmin: boolean) => {
    // For non-admins, if the group is Dashboard, render it without group labels for a cleaner look.
    if (!isSuperAdmin && group.label === 'Dashboard') {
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
    
    // For Super Admin, we handle the Dashboard link separately.
    if (group.label === 'Dashboard') {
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
  const isSuperAdmin = currentUser.role === 'Super Admin';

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
        {/* Always show the dashboard link at the top for all roles */}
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
        
        {/* Render all other relevant groups */}
        {isSuperAdmin ? (
          // Super Admin sees all groups
          navLinks.reduce((acc, link) => {
            if (!acc.find(g => g.label === link.group)) {
              acc.push({
                label: link.group,
                links: navLinks.filter(l => l.group === link.group)
                  .filter((l, i, self) => i === self.findIndex(s => s.href === l.href && s.label === l.label)) // deduplicate
              });
            }
            return acc;
          }, [] as NavGroup[])
          .filter(g => g.label !== 'Dashboard') // Already rendered
          .map(group => (
            <React.Fragment key={group.label}>
              {renderGroup(group, isSuperAdmin)}
            </React.Fragment>
          ))
        ) : (
          // Other roles see their specific groups
          availableNavGroups.map(group => (
            <React.Fragment key={group.label}>
              {renderGroup(group, isSuperAdmin)}
            </React.Fragment>
          ))
        )}

      </SidebarContent>
    </Sidebar>
  );
}
