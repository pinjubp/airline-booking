import { Link } from '@inertiajs/react';

import { Head ,router ,usePage} from '@inertiajs/react';

import {  Pencil, Trash2,CheckCircle2 ,Search,X,RotateCcw} from 'lucide-react';
import {  useEffect, useState } from 'react';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AppLayout from '@/layouts/app-layout'; // Use the layout we fixed!


//1. TypeScript Interface for Props
interface IndexProps{
    flights:{
        data: any[]; // The actual flights are now inside .data
        links: any[]; // The pagination buttons
    };
    filters: {
        search?: string;
        status?: string;
    };
}


export default function Index({flights, filters }: IndexProps) {
    // 1. Local state for the inputs
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'all');
    // 1. Extract the flash data from the page props
    const { flash } = usePage().props as any; 
    // 1. Initialize state directly from the flash value.
    // !!flash.success turns the string into a true/false boolean.
    const [isVisible, setIsVisible] = useState(!!flash.success);

    // 2. Use the effect ONLY to handle the "Hide" timer.
    useEffect(() => {
        // If there is no message, do nothing.
        if (!flash.success) return;

        // If there IS a message, we ensure it's visible 
        // but we use a small check to avoid the render error.
        if (!isVisible) {
            setIsVisible(true);
        }

    // Set the timer to hide it
    const timer = setTimeout(() => setIsVisible(false), 5000);

    // Cleanup the timer if the user leaves the page or a new message arrives
    return () => clearTimeout(timer);
    
}, [flash.success]); // This only triggers when a NEW message arrives



   // 3. Debounced Search Logic
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (search !== (filters.search || '')) {
                router.get(route('admin.flights.index'), { search, status }, 
                { preserveState: true, replace: true });
            }
        }, 500);
        return () => clearTimeout(delayDebounceFn);
    }, [search]);
   

    // 3. The function to handle the actual deletion
    const handleDelete = (id: number) => {
        router.delete(route('admin.flights.destroy', id), {
            // onSuccess: () => {
            //     // Optional: success message is handled by our Flash Alert!
            // }

        //Run this before the request starts
        onBefore: () => {
            console.log('Preparing to delete flight...');
        },
        // Run this when the server responds successfully
        onSuccess: () => {
            // Laravel sends the 'success' flash message automatically.
            // We just log it here for debugging.
            console.log('Flight deleted from database successfully.');
        },
        // Run this if something goes wrong (e.g. Database error)
        onError: (errors) => {
            console.error('Delete failed:', errors);
        },
        // Run this no matter what happens
        onFinish: () => {
            console.log('Delete request finished.');
        },
     });
    };




    return (
        <AppLayout breadcrumbs={[{ title: 'Flights', href: '/admin/flights' }]}>
            <Head title="Flight Management" />
            
            <div className="p-6">
                <div className="flex flex-col md:flex-row gap-4 mb-6 items-end">
                    {/* Filter Toolbar */}
                    <div className="flex gap-4 mb-6 items-end">
                        <div className="flex-1 space-y-2">
                            <Label>Search Flights</Label>
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Flight # or Origin..." 
                                className="pl-8" 
                                value={search} 
                                onChange={(e) => setSearch(e.target.value)}  />
                            </div>
                        </div>
                        <div className="w-48 space-y-2">
                            <Label>Status</Label>
                            <Select value={status}
                            onValueChange={(val) => {
                                setStatus(val); // Add this line!
                                router.get(
                                    route('admin.flights.index'),
                                    { search, status: val },
                                    { preserveState: true }
                                );
                            }}

                            >
                                <SelectTrigger><SelectValue placeholder="Select Status" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="scheduled">Scheduled</SelectItem>
                                    <SelectItem value="delayed">Delayed</SelectItem>
                                    <SelectItem value="departed">Departed</SelectItem>
                                    <SelectItem value="landed">Landed</SelectItem>
                                    <SelectItem value="cancelled">Cancelled</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        {/* Reset Button */}
                        <Button variant="ghost" onClick={() => {
                            setSearch('');
                            setStatus('all');
                            router.get(route('admin.flights.index'));
                        }}>
                            <RotateCcw className="h-4 w-4 mr-2" /> Reset
                        </Button>
                    </div>
                   
                 </div>
               
                {isVisible && flash.success  && (
                    <Alert 
                        key={flash.success}// 3. The "Magic Key" to reset the alert
                        className="mb-6 border-green-500 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 relative"
                    >
                        <CheckCircle2 className="h-4 w-4 stroke-green-600" />
                        <AlertTitle>Success</AlertTitle>
                        <AlertDescription>{flash.success}</AlertDescription>
                        
                        {/* 4. A Manual Close Button (Optional but professional) */}
                        <button 
                            onClick={() => setIsVisible(false)} 
                            className="absolute right-4 top-4 opacity-70 hover:opacity-100"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </Alert>
                )}

                <h1 className="text-2xl font-bold mb-4">All Flights</h1>
                
                {/* A simple table to see if data arrived */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th>Flight #</th>
                                <th>Airline</th>
                                <th>Route</th>
                                <th>Price</th>
                                <th>Seats Available</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* {flights.map((flight) => ( */}
                             {flights.data.map((flight) => (
                                <tr key={flight.id}>
                                    <td>{flight.flight_number}</td>
                                    <td>{flight.airline_name}</td>
                                    <td>{flight.origin} ➔ {flight.destination}</td>
                                    <td>${flight.price}</td>
                                    <td>{flight.total_seats}</td>
                                    <td>{flight.status}</td>
                                    <td className='py-2 flex gap-2'>
                                        <Button variant="outline" size="sm" asChild title="Edit Flight">
                                            <Link href={route('admin.flights.edit', flight.id)}>
                                                <Pencil className="h-4 w-4" />
                                            </Link>
                                        </Button>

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
                                                        This will permanently delete flight {flight.flight_number}.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDelete(flight.id)} className="bg-red-600">
                                                        Delete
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
                    {flights.links.map((link, index) => (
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
    );
}
