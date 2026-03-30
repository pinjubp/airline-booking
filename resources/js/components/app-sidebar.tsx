// 2. Internal Laravel Utilities second
//import { route } from 'ziggy-js';
declare const route: any;
import { Link } from '@inertiajs/react';
import { BookOpen, FolderGit2, LayoutGrid, Plane, Ticket, Users,DollarSign } from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';

import { dashboard } from '@/routes';

import type { NavItem } from '@/types';


const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'), 
        icon: LayoutGrid,
    },

    {
        title:  'Flight Management',
        href: '#',// Parent links usually use '#' if they just toggle a menu
        icon: Plane,
            items: [
                        { 
                title: 'All Flights', 
                href: route('admin.flights.index') 
            },
            { 
                title: 'Add New Flight',
                href: route('admin.flights.create')  
            },
            { title: 'Schedules', href: '/admin/schedules' },
        ],
    },
    {
        title: 'Bookings',
        href: '#',
        icon: Ticket,
        items: [
            { title: 'Active Tickets', href: '/admin/bookings' },
            { title: 'Cancellations', href: '/admin/bookings/cancelled' },
        ],
    },
    {
        title: 'Passengers',
        href: '/admin/passengers',
        icon: Users,
    },
    {
    title: 'Affiliate Links',
    href: route('admin.affiliate-links.index'),
    icon: FolderGit2, // you can pick a better icon
  },
  {
    title: 'Search Logs',
    href: '/admin/search-logs',
    icon: BookOpen,
  },
  {
    title: 'Commission Tracker',
    href: '/admin/commissions',
    icon: DollarSign,
  },

];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
