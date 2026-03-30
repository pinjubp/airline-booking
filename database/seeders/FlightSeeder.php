<?php
namespace Database\Seeders; // <--- MAKE SURE THIS IS HERE

use App\Models\Flight;
use Illuminate\Database\Seeder;

class FlightSeeder extends Seeder
{
    public function run(): void
    {
        Flight::create([
            'flight_number' => 'EK-202',
            'airline_name' => 'Emirates',
            'origin' => 'DAC',
            'destination' => 'DXB',
            'departure_time' => now()->addDays(1),
            'arrival_time' => now()->addDays(1)->addHours(6),
            'price' => 550.00,
            'total_seats' => 200,
            'available_seats' => 150,
            'status' => 'scheduled',
        ]);

        Flight::create([
            'flight_number' => 'QR-304',
            'airline_name' => 'Qatar Airways',
            'origin' => 'DAC',
            'destination' => 'DOH',
            'departure_time' => now()->addDays(2),
            'arrival_time' => now()->addDays(2)->addHours(5),
            'price' => 480.00,
            'total_seats' => 180,
            'available_seats' => 20,
            'status' => 'delayed',
        ]);
    }
}

