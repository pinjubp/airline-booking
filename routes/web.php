<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\FlightController;
use App\Http\Controllers\DashboardController; 
use App\Http\Controllers\Admin\AffiliateLinkController;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    //Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::get('dashboard',[DashboardController::class, 'index'])->name('dashboard');

    // 2. Add your Flight Management routes here
    Route::prefix('admin')->group(function () {
        Route::get('/flights', [FlightController::class, 'index'])->name('admin.flights.index');
        Route::get('/flights/create', [FlightController::class, 'create'])->name('admin.flights.create');
        Route::post('/flights', [FlightController::class, 'store'])->name('admin.flights.store');
            // ADD THESE THREE:
        Route::get('/flights/{flight}/edit', [FlightController::class, 'edit'])->name('admin.flights.edit');
        Route::put('/flights/{flight}', [FlightController::class, 'update'])->name('admin.flights.update');
        Route::delete('/flights/{flight}', [FlightController::class, 'destroy'])->name('admin.flights.destroy');
        
        // Future routes can go here too:
        // Route::get('/bookings', [BookingController::class, 'index'])->name('admin.bookings.index');

        

        Route::get('/affiliate-links', [AffiliateLinkController::class,'index'])->name('admin.affiliate-links.index');
        Route::get('/affiliate-links/create', [AffiliateLinkController::class,'create'])->name('admin.affiliate-links.create');
        Route::post('/affiliate-links', [AffiliateLinkController::class,'store'])->name('admin.affiliate-links.store');
        Route::get('/affiliate-links/{affiliateLink}/edit', [AffiliateLinkController::class,'edit'])->name('admin.affiliate-links.edit');
        Route::put('/affiliate-links/{affiliateLink}', [AffiliateLinkController::class,'update'])->name('admin.affiliate-links.update');
        Route::delete('/affiliate-links/{affiliateLink}', [AffiliateLinkController::class,'destroy'])->name('admin.affiliate-links.destroy');

        Route::get('/affiliate-links/{affiliateLink}/click', [AffiliateLinkController::class, 'trackClick'])->name('admin.affiliate-links.click');
    
        
   

    });
});


require __DIR__.'/settings.php';
