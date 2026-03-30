import { Head } from '@inertiajs/react';
import { Plane, DollarSign, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from "@/layouts/app-layout";
import type  { BreadcrumbItem,Flight } from "@/types";


const breadcrumbs: BreadcrumbItem[] = [{title:'dashboard',href: route('dashboard')}];

interface DashboardProps{
    
    stats: {
        total_flights: number;
        active_flights:number;
        total_revenue: number;
        cancelled_flights:number;
    };
    recent_flights:Flight[];
}

export default function Dashboard({stats,recent_flights}:DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
                <Head title='Dashboard' />
                <div className='p-6 space-y-6'>
                    <h1 className='text-3xl font-bold tracking-tight'></h1>
                    {/* ===== start CARDS ======= */}
                    <div className='grid gap-4 md:grid-cols-1 lg:grid-cols-4'>
                         {/* Total flights */}
                         <Card>
                             <CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
                                 <CardTitle className='text-sm font-medium'>Total Flight</CardTitle>
                                 <Plane className='w-4 text-muted-foreground' />
                             </CardHeader>
                             <CardContent>
                                 <div className='text-2xl font-bold'>{stats.total_flights}</div>
                                  <p className="text-xs text-muted-foreground">In your inventory</p>   
    
                             </CardContent>
                         </Card>
                         {/* Total Revenue   */}
                         <Card>
                            <CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
                                <CardTitle className='text-sm font-medium'>Est. Revenue</CardTitle>
                                <DollarSign className="w-4 h-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                 <div className='text-2xl font-bold'>${stats.total_revenue.toLocaleString()}</div>
                                 <p className='text-xs text-muted-foreground'>Potential ticket value</p>
                            </CardContent>
                         </Card>
                         {/* Active Now | Scheduled or In-air */}
                         <Card>
                            <CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
                                <CardTitle className='text-sm font-medium'>Active Now</CardTitle>
                                <CheckCircle2 className='w-4 h-4 text-muted-foreground' />
                            </CardHeader>
                            <CardContent>
                                <div className='text-2xl font-bold'>{stats.active_flights}</div>
                                <p className='text-xs text-muted-foreground'>Flights currently in air</p>
                            </CardContent>
                         </Card>
                         {/* Pending Cancellations */}
                         <Card>
                            <CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
                                <CardTitle className='text-sm font-medium'>Pending Cancellations</CardTitle>
                                <AlertCircle className='w-4 h-4 text-muted-foreground' />
                            </CardHeader>
                            <CardContent>
                                <div className='text-2xl font-bold'>{stats.cancelled_flights}</div>
                                <p className='text-xs text-muted-foreground'>Awaiting approval</p>
                            </CardContent>
                         </Card>
                    </div>
                </div>
                {/* ---END  STATS CARDS --- */} 

                {/* --- RECENT ACTIVITY TABLE --- */}
                <div className='px-6'>
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Flights</CardTitle>
                        </CardHeader>
                        
                        <CardContent>
                            <div className="space-y-4">
                                {recent_flights.map((flight) => (
                                    <div key={flight.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                                        <div>
                                            <Plane className='w-5 h-5 text-muted-foreground' />
                                            <p className="font-medium">{flight.flight_number}</p>
                                            <p className="text-sm text-muted-foreground">{flight.origin} ➔ {flight.destination}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold">${flight.price}</p>
                                            <p className="text-xs uppercase">{flight.status}</p>
                                        </div>
                                        <div className='text-right'>
                                                <p className='text-sm font-medium'>{flight.status}</p>
                                                <p className='text-xs text-muted-foreground'>{flight.departure_time}</p>
                                            </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                    {/* ---END RECENT ACTIVITY TABLE --- */}
                </div>
        </AppLayout>
    )
}