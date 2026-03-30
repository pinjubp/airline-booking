<?php

namespace App\Http\Controllers;

use App\Models\Flight;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $flights = Flight::all();

        return Inertia::render('dashboard', [
            'stats' => [
                'total_flights' => $flights->count(),
                'active_flights'   => Flight::whereIn('status', ['scheduled', 'delayed', 'departed'])->count(),
                'total_revenue' => (float) $flights->sum('price'),
                'cancelled_flights' => Flight::where('status', 'cancelled')->count(),
            ],
            'recent_flights' => Flight::latest()->take(5)->get(),
        ]);
    }
}
