import { Link } from '@inertiajs/react';

// 2. Component Libraries Second (Values first, then Types)
import { ChevronRight } from 'lucide-react';
//import type { LucideIcon } from 'lucide-react';

// 3. Your UI Components (shadcn) Third
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
   // SidebarMenuSubItem,
} from '@/components/ui/sidebar';

import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Airline Management</SidebarGroupLabel>
            <SidebarMenu>
                
                {items.map((item)=>{
                    const hasSubItems = item.items && item.items.length > 0;
                    return(
                        <SidebarMenuItem key={item.title}>
                              <Collapsible
                                
                                defaultOpen={item.isActive}
                                className='group/collapsible'
                                disabled={!hasSubItems}// Disable collapsible if no sub-items
                              >
                                {/* No DIV wrapper here! It breaks the sidebar styling  */}
                                
                                    <CollapsibleTrigger  asChild>
                                        <SidebarMenuButton 
                                            tooltip={item.title}
                                            isActive={isCurrentUrl(item.href)}
                                            asChild // Always asChild to support the conditional below
                                        >
                                               {hasSubItems ? (
                                                    /* IF SUB-ITEMS: Simple button for toggling */
                                                    <button type="button">
                                                        {item.icon && < item.icon />}
                                                        <span>{item.title}</span>
                                                        <ChevronRight className='ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' /> 
                                                    </button>
                                                    ) : (
                                                    /* IF NO SUB-ITEMS: Inertia Link for navigation */   
                                                    <Link href={item.href}>
                                                            {item.icon && < item.icon />}
                                                            <span>{item.title}</span>
                                                    </Link>     
                                                )} 

                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    {hasSubItems && (
                                        <CollapsibleContent>
                                            <SidebarMenuSub>
                                                {item.items?.map((subItem) =>(
                                                    <SidebarMenuSubButton key={subItem.href} asChild isActive={isCurrentUrl(subItem.href)}>
                                                        <Link href={subItem.href}>
                                                            <span>{subItem.title}</span>
                                                        </Link>
                                                    </SidebarMenuSubButton>
                                                ))}
                                            </SidebarMenuSub>
                                        </CollapsibleContent>
                                    
                                    )}
                                
                                
                              </Collapsible>  
                        </SidebarMenuItem>
                    );
                })}

            </SidebarMenu>
        </SidebarGroup>
    );
}
