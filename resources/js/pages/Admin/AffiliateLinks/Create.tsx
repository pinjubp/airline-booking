import { Head, useForm, } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';





import AppLayout from '@/layouts/app-layout';

export default function Create(){
    const {data,setData,post,processing,reset,errors, } = useForm({   
        partner_name: '',
        route: '',
        url: '',
        clicks: 0,
    });
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.affiliate-links.store'),
        {
            onSuccess: () =>{
                console.log("affiliate-links saved!");
            }, onError:() =>{
                console.log("Validation Errors:", errors);
            },
        });
    };

    

    return (
        <AppLayout breadcrumbs={[{ title: 'Add Affiliate Link', href: route('admin.affiliate-links.create') }]}>
            <Head title="Add Affiliate Link" />
            <div className="p-6 flex justify-center">
                <Card className="w-full max-w-2xl">
                    <CardHeader>
                        <CardTitle>Register New Affiliate Link</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className='space-y-6'>
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <Label htmlFor="partner_name" className="mb-2 block text-sm font-medium">Partner Name</Label>
                                    <Input 
                                        name='partner_name'
                                        value={data.partner_name}
                                        onChange={(e) => setData ('partner_name',e.target.value)}
                                        placeholder='e.g Skyscanner'
                                    />
                                    {errors.partner_name && <span className='text-red-500 text-sm'>{errors.partner_name}</span>}
                                </div>
                                 <div>
                                    <Label htmlFor="route" className="mb-2 block text-sm font-medium">Route</Label>
                                    <Input 
                                        name='route'
                                        value={data.route}
                                        onChange={(e) => setData ('route',e.target.value)}
                                        placeholder='DAC ➔ LHR'
                                    />
                                    {errors.route && <span className='text-red-500 text-sm'>{errors.route}</span>}
                                </div>

                            </div>
                            {/*end of first row */}
                            <div>
                                <Label className="mb-2 block text-sm font-medium">Affiliate URL</Label>
                                <Input
                                value={data.url}
                                onChange={(e) => setData('url', e.target.value)}
                                placeholder="https://example.com/book?partner=test"
                                />
                                {errors.url && 
                                    <span className="text-red-500 text-sm">{errors.url}
                                    </span>
                                }
                            </div>
                             <Button type="submit" disabled={processing} className="w-full">
                                {processing ? 'Saving...' : 'Add Affiliate Link'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>    
    );
}