import { Head, useForm, } from '@inertiajs/react';
import { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import AppLayout from '@/layouts/app-layout';

declare const route: any;
export default function Edit({flight}: {flight:any}) {
    const {data,setData,put,processing,errors  } = useForm({
        flight_number: flight.flight_number,
        airline_name: flight.airline_name,
        origin: flight.origin,
        destination: flight.destination,
        departure_time: flight.departure_time.replace(':00.000000Z',''),// Format for datetime-local
        arrival_time: flight.arrival_time.replace(':00.000000Z', ''),
        price: flight.price,
        total_seats: flight.total_seats, 
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        put(route('admin.flights.update',flight.id));
    };

    return (
        <AppLayout  breadcrumbs={[{ title: 'Update Flight', href: route('admin.flights.create') }]}>
            <Head title='Add New Flight' />
            <div className='p-6 flex justify-center'>
                <Card className="w-3/5">
                    <CardHeader>
                        <CardTitle>Update Flight: {flight.flight_number}</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <form onSubmit={handleSubmit} className='space-y-6'>
                            
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <Label className='mb-2 block text-sm font-medium'>Flight Number</Label>
                                    <Input value={data.flight_number} onChange={e => setData('flight_number',e.target.value)}  />
                                    {errors.flight_number && <span className='text-red-500 text-sm'>{errors.flight_number}</span>}
                                </div>  
                                <div>
                                    <Label htmlFor="">Airline Name</Label>
                                    <Input  value={data.airline_name} onChange={e => setData('airline_name',e.target.value)} placeholder='e.g. Biman Bangladesh'  />
                                    {errors.flight_number && <span className='text-red-500 text-sm'>{errors.flight_number}</span>}
                                </div>  
                            </div>
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <Label className='mb-2 block text-sm font-medium'>Origin (Code)</Label>
                                    <Input value={data.origin} onChange={e => setData('origin',e.target.value)} placeholder='DAC'  />
                                    {errors.origin && <span className='text-red-500 text-sm'>{errors.origin}</span>}
                                </div>  
                                <div>
                                    <Label className='mb-2 block text-sm font-medium'>Destination (Code)</Label>
                                    <Input  value={data.destination} onChange={e => setData('destination',e.target.value)} placeholder='DAC'  />
                                    {errors.destination && <span className='text-red-500 text-sm'>{errors.destination}</span>}
                                </div>  
                            </div>
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <Label className='mb-2 block text-sm font-medium'>Departure Time</Label>
                                    <Input type="datetime-local" value={data.departure_time} onChange={e => setData('departure_time',e.target.value)}  />
                                    {errors.departure_time && <span className='text-red-500 text-sm'>{errors.departure_time}</span>}
                                </div>  
                                <div>
                                    <Label className='mb-2 block text-sm font-medium'>Arrival Time</Label>
                                    <Input type="datetime-local"  value={data.arrival_time} onChange={e => setData('arrival_time',e.target.value)}   />
                                    {errors.arrival_time && <span className='text-red-500 text-sm'>{errors.arrival_time}</span>}
                                </div>  
                            </div>
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <Label className='mb-2 block text-sm font-medium'>Price ($)</Label>
                                    <Input type="number" value={data.price} onChange={e => setData('price',e.target.value)}  />
                                    {errors.price && <span className='text-red-500 text-sm'>{errors.price}</span>}
                                </div>  
                                <div>
                                    <Label className='mb-2 block text-sm font-medium'>Total Seats</Label>
                                    <Input type="number"  value={data.total_seats} onChange={e => setData('total_seats',e.target.value)}  />
                                    {errors.total_seats && <span className='text-red-500 text-sm'>{errors.total_seats}</span>}
                                </div>  
                            </div>
                            <Button type='submit' disabled={processing} className='w-full'>
                                {processing? 'Updating...':'Updating Flight to Inventory'}
                            </Button>
                        </form> 
                    </CardContent>  
                </Card>
                
            </div>
            
        </AppLayout>
    )
}