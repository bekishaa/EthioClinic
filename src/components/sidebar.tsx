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
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import type { UserRole } from '@/lib/types';
import { usePathname } from 'next/navigation';

const navLinks: {
  href: string;
  icon: React.ReactNode;
  label: string;
  group: 'Clinic' | 'Management' | 'Dashboard' | 'System';
  roles: UserRole[];
}[] = [
  {
    href: '/',
    icon: <LayoutDashboard />,
    label: 'Dashboard',
    group: 'Dashboard',
    roles: ['Super Admin', 'Doctor', 'Receptionist', 'Lab Tech', 'Stock Manager'],
  },
  {
    href: '/patients',
    icon: <Users />,
    label: 'Patients',
    group: 'Clinic',
    roles: ['Receptionist', 'Doctor'],
  },
  {
    href: '/appointments',
    icon: <Calendar />,
    label: 'Appointments',
    group: 'Clinic',
    roles: ['Super Admin', 'Receptionist', 'Doctor'],
  },
  {
    href: '/prescriptions',
    icon: <ScrollText />,
    label: 'Prescriptions',
    group: 'Clinic',
    roles: ['Super Admin', 'Doctor', 'Stock Manager'],
  },
  {
    href: '/billing',
    icon: <DollarSign />,
    label: 'Billing',
    group: 'Clinic',
    roles: ['Super Admin', 'Receptionist'],
  },
  {
    href: '#',
    icon: <FlaskConical />,
    label: 'Lab Tests',
    group: 'Clinic',
    roles: ['Super Admin', 'Doctor', 'Lab Tech'],
  },
  {
    href: '/stock-prediction',
    icon: <BrainCircuit />,
    label: 'Stock Prediction',
    group: 'Management',
    roles: ['Super Admin', 'Stock Manager'],
  },
  {
    href: '/users',
    icon: <UserCog />,
    label: 'Users',
    group: 'Management',
    roles: ['Super Admin'],
  },
  {
    href: '/system-settings',
    icon: <Settings />,
    label: 'System Settings',
    group: 'System',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <Shield />,
    label: 'Activity Logs',
    group: 'System',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <Database />,
    label: 'Data Management',
    group: 'System',
    roles: ['Super Admin'],
  },
  {
    href: '#',
    icon: <BarChart3 />,
    label: 'Operational Reports',
    group: 'System',
    roles: ['Super Admin'],
  },
];

export function AppSidebar() {
  const { currentUser } = useAuth();
  const pathname = usePathname();

  if (!currentUser) return null;

  const hasAccess = (roles: UserRole[]) => roles.includes(currentUser.role);

  const dashboardLinks = navLinks.filter(
    (link) => link.group === 'Dashboard' && hasAccess(link.roles)
  );
  const clinicLinks = navLinks.filter(
    (link) => link.group === 'Clinic' && hasAccess(link.roles)
  );
  const managementLinks = navLinks.filter(
    (link) => link.group === 'Management' && hasAccess(link.roles)
  );
  const systemLinks = navLinks.filter(
    (link) => link.group === 'System' && hasAccess(link.roles)
  );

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
                  <Link href={link.href}>
                    {link.icon}
                    {link.label}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        )}
        {clinicLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Clinic</SidebarGroupLabel>
            <SidebarMenu>
              {clinicLinks.map((link) => (
                <SidebarMenuItem key={link.label}>
                  <SidebarMenuButton asChild isActive={pathname === link.href}>
                    <Link href={link.href}>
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
                  <SidebarMenuButton asChild isActive={pathname === link.href}>
                    <Link href={link.href}>
                      {link.icon}
                      {link.label}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
        {systemLinks.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>System</SidebarGroupLabel>
            <SidebarMenu>
              {systemLinks.map((link) => (
                <SidebarMenuItem key={link.label}>
                  <SidebarMenuButton asChild isActive={pathname === link.href}>
                    <Link href={link.href}>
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
