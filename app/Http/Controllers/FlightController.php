<?php

namespace App\Http\Controllers;

use App\Models\Flight;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FlightController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
       // Get all flights from DB
        // $flights = Flight::latest()->get();
        // // Send them to the React Page
        // return Inertia::render('Admin/Flights/Index', [
        //     'flights' => $flights
        // ]);

         return Inertia::render('Admin/Flights/Index', [
        // We use 'when' to only filter if the user actually typed something
        'flights' => Flight::query()
            ->when($request->input('search'), function ($query, $search) {
                $query->where('flight_number', 'like', "%{$search}%")
                      ->orWhere('origin', 'like', "%{$search}%")
                      ->orWhere('airline_name','like', "%{$search}%")
                      ->orWhere('destination', 'like', "%{$search}%");
            })
            ->when($request->input('status'), function ($query, $status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(4) // Shows 10 flights per page
            ->withQueryString(), // Keeps your search/filters active when you click "Next"
            // Pass the current filters back to React so the input stays filled
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Flights/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
       //dd($request->toArray());
        $validated = $request->validate([
            'flight_number' => 'required|unique:flights',
            'airline_name' => 'required',
            'origin' => 'required|max:3',
            'destination' => 'required|max:3',
            'departure_time' => 'required|date',
            'arrival_time' => 'required|date',
            'price' => 'required|numeric',
            'total_seats' => 'required|integer',
        ]);

        // Available seats start as total seats
        $validated['available_seats'] = $request->total_seats;

        \App\Models\Flight::create($validated);

        return redirect()->route('admin.flights.index')->with('success', 'Flight added to admin inventory!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Flight $flight)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Flight $flight)
    {
          // Show the edit form

        return Inertia::render('Admin/Flights/Edit', [
            'flight' => $flight
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Flight $flight)
    {
          $validated = $request->validate([
        'flight_number' => 'required|unique:flights,flight_number,'.$flight->id,
        'airline_name' => 'required',
        'origin' => 'required|max:3',
        'destination' => 'required|max:3',
        'departure_time' => 'required|date',
        'arrival_time' => 'required|date',
        'price' => 'required|numeric',
        ]);

         $flight->update($validated);

         return redirect()->route('admin.flights.index')->with('success', 'Flight updated successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Flight $flight)
    {
        $flight->delete();
        return redirect()->route('admin.flights.index')->with('success', 'Flight deleted.');
    }
}
