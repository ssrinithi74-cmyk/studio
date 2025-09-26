'use client';

import { Camera, Dumbbell, LayoutDashboard, LineChart, Target, Users, Bot } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';

const links = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/workout',
    label: 'Workout Generator',
    icon: Dumbbell,
  },
  {
    href: '/form-feedback',
    label: 'Form Feedback',
    icon: Camera,
  },
  {
    href: '/progress',
    label: 'Progress',
    icon: LineChart,
  },
  {
    href: '/goals',
    label: 'Goals',
    icon: Target,
  },
  {
    href: '/community',
    label: 'Community',
    icon: Users,
  },
];

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Bot className="size-8 text-primary" />
          <span className="text-lg font-semibold">FitJourney</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === link.href}
                tooltip={link.label}
              >
                <Link href={link.href}>
                  <link.icon />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className='my-2' />
        <p className="px-4 text-xs text-muted-foreground">&copy; 2024 FitJourney</p>
      </SidebarFooter>
    </>
  );
}
