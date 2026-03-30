import { Link, } from '@inertiajs/react';
import { Head ,router ,usePage} from '@inertiajs/react';

import { Pencil, Trash2 ,CheckCircle2 ,X,Search, RotateCcw} from 'lucide-react';
import { useEffect, useState } from 'react';
import FlashMessage from "@/components/FlashMessage";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"; // Import shadcn components
// 1. Import the new components
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import AppLayout from '@/layouts/app-layout'; // Use the layout we fixed!
import type {  PaginationLink ,AffiliateLink } from '@/types/models'; // Clean import from the barrel


interface AffiliateLinksIndexProps {
  links: {
    data: AffiliateLink[];       // The actual affiliate link records
    links: PaginationLink[];     // Pagination links (next, prev, etc.)
  };
    filters: {
        search?: string;
        
    };
}



const Index = ({ links,filters }: AffiliateLinksIndexProps) => {
  // 1. Local state for the inputs
    const [search, setSearch] = useState(filters.search || '');

  // 3. Debounced Search Logic
   useEffect(() => {
  const delayDebounceFn = setTimeout(() => {
    if (search !== (filters.search || '')) {
      router.get(
        route('admin.affiliate-links.index'),
        { search },
        { preserveState: true, replace: true }
      );
    }
  }, 500);

  return () => clearTimeout(delayDebounceFn);
}, [search]);

   const handleDelete = (id: number) => {
      router.delete(route('admin.affiliate-links.destroy', id) , {
        onSuccess: () => {
          console.log('Link deleted successfully!');
        }
      });
  };

    return (
      <AppLayout breadcrumbs={[{ title: 'AffiliateLinks', href: route('admin.affiliate-links.index') }]}>
        <Head title="Flight Management" />
        <div className="p-6 space-y-6">
          <div className="flex gap-4 mb-6 items-end">
            {/* Search by Partner or Route */}
            <div className="flex-1 space-y-2">
              <Label>Search Links</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Partner name or route..."
                  className="pl-8"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

              {/* Reset Button */}
              <Button
                variant="ghost"
                onClick={() => {
                  setSearch('');
                  router.get(route('admin.affiliate-links.index'));
                }}
              >
                <RotateCcw className="h-4 w-4 mr-2" /> Reset
              </Button>
            </div>
          <FlashMessage type="success" />
          <h1 className="text-2xl font-bold">Affiliate Links</h1>
          
          <Button variant="outline" size="sm" asChild title="Edit Flight">
            <Link href={route('admin.affiliate-links.create')}>
                Add New Link
            </Link>
        </Button>
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th>Partner</th>
                <th>Route</th>
                <th>URL</th>
                <th>Clicks</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {links.data.map(link => (
                <tr key={link.id}>
                  <td>{link.partner_name}</td>
                  <td>{link.route}</td>
                  <td>{link.url}</td>
                  <td>{link.clicks}</td>
                  <td className="py-2 flex gap-2">
                    
                    <Button variant="outline" size="sm" asChild title="Edit affiliate-links">
                        <Link href={route('admin.affiliate-links.edit', link.id)}>
                            <Pencil className="h-4 w-4" />
                        </Link>
                    </Button>
                    {/* <Link href={route('admin.affiliate-links.destroy', link.id)} method="delete">Delete</Link> */}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm" title="Delete Flight">
                              <Trash2 className="h-4 w-4" />
                          </Button>
                      </AlertDialogTrigger>
                      
                      <AlertDialogContent>
                          <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                  This action cannot be undone. This will permanently delete the flight
                                  from your inventory and cancel any associated schedules.
                              </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              {/* 4. The Action button calls our delete function */}
                              <AlertDialogAction 
                                  onClick={() => handleDelete(link.id)}
                                  className="bg-red-600 hover:bg-red-700"
                              >
                                  Delete Flight
                              </AlertDialogAction>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                  </AlertDialog>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
            {/* 3. ADD THE PAGINATION LINKS BELOW THE TABLE */}
            <div className="mt-6 flex flex-wrap gap-1 justify-center">
                {links.links.map((link, index) => (
                    <Button
                        key={index}
                        variant={link.active ? "default" : "outline"}
                        size="sm"
                        asChild
                        disabled={!link.url}
                        className={!link.url ? "opacity-50 pointer-events-none" : ""}
                    >
                        <Link 
                            href={link.url || ""} 
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            preserveState // Keeps your search text while changing pages
                        />
                    </Button>
                ))}
            </div>
            {/* 3. End of Pagination */}
        </div>
    </AppLayout>

    )
}
export default Index;