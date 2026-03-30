<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Flight extends Model
{
    protected $fillable = [
        'flight_number', 'airline_name', 'origin', 'destination', 
        'departure_time', 'arrival_time', 'price', 
        'total_seats', 'available_seats', 'status'
    ];

    // Helper to format dates automatically for React
    protected $casts = [
        'departure_time' => 'datetime',
        'arrival_time' => 'datetime',
    ];
}

