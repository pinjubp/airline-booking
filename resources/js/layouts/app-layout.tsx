// 1. UI Components First
import { TooltipProvider } from "@/components/ui/tooltip";
// 2. High-level Layouts Second
import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
// 3. Types Last
import type { AppLayoutProps } from '@/types';

export default ({ children, breadcrumbs, ...props }: AppLayoutProps) => (
    <TooltipProvider>
        <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
            {children}
        </AppLayoutTemplate>
    </TooltipProvider>
);

