
"use client";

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

const navLinks: {
  href: string;
  icon: React.ReactNode;
  label: string;
  group: 'Dashboard' | "Doctor's Workbench" | 'Front Desk' | 'Laboratory' | 'Management' | 'Core Responsibilities' | 'Advanced Access';
  roles: UserRole[];
}[] = [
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

export function AppSidebar() {
  const { currentUser } = useAuth();
  const pathname = usePathname();

  if (!currentUser) return null;

  const hasAccess = (roles: UserRole[]) => roles.includes(currentUser.role);

  const getLinks = (group: typeof navLinks[0]['group']) => navLinks.filter(
    (link) => link.group === group && hasAccess(link.roles)
  );

  const dashboardLinks = getLinks('Dashboard');
  const doctorsWorkbenchLinks = getLinks("Doctor's Workbench");
  const frontDeskLinks = getLinks('Front Desk');
  const laboratoryLinks = getLinks('Laboratory');
  const managementLinks = getLinks('Management');
  const coreResponsibilitiesLinks = getLinks('Core Responsibilities');
  const advancedAccessLinks = getLinks('Advanced Access');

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
        {dashboardLinks.length > 0 && (
          <SidebarMenu>
            {dashboardLinks.map((link) => (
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
        )}
        {doctorsWorkbenchLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Doctor's Workbench</SidebarGroupLabel>
            <SidebarMenu>
              {doctorsWorkbenchLinks.map((link) => (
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
        )}
        {frontDeskLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Front Desk</SidebarGroupLabel>
            <SidebarMenu>
              {frontDeskLinks.map((link) => (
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
        )}
         {laboratoryLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Laboratory</SidebarGroupLabel>
            <SidebarMenu>
              {laboratoryLinks.map((link) => (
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
        )}
        {managementLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Management</SidebarGroupLabel>
            <SidebarMenu>
              {managementLinks.map((link) => (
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
        )}
        {coreResponsibilitiesLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Core Responsibilities</SidebarGroupLabel>
            <SidebarMenu>
              {coreResponsibilitiesLinks.map((link) => (
                <SidebarMenuItem key={link.label}>
                  <SidebarMenuButton asChild isActive={pathname === link.href}>
                    <Link href={link.href} prefetch={false}>
                      {link.icon}
                      {link.label}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
        {advancedAccessLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Advanced Access</SidebarGroupLabel>
            <SidebarMenu>
              {advancedAccessLinks.map((link) => (
                <SidebarMenuItem key={link.label}>
                  <SidebarMenuButton asChild isActive={pathname === link.href}>
                    <Link href={link.href} prefetch={false}>
                      {link.icon}
                      {link.label}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
