import type { InertiaLinkProps } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';

export type BreadcrumbItem = {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
};

export type NavItem = {
    title: string;
     //href: string; // Ensure this matches what your routes return (usually a string)
    href: NonNullable<InertiaLinkProps['href']>;

    icon?: LucideIcon | null;
    isActive?: boolean;
    // Add this line below to allow sub-menus
    items?: { // Enables sub-menus 
        title: string; 
        href: NonNullable<InertiaLinkProps['href']>; 
    }[]; 
};
