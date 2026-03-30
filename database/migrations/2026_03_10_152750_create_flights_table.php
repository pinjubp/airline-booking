<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('flights', function (Blueprint $table) {
            $table->id();
            $table->string('flight_number')->unique(); // e.g., EK-202
            $table->string('airline_name');            // e.g., Emirates
            $table->string('origin');                  // e.g., DAC
            $table->string('destination');             // e.g., DXB
            $table->dateTime('departure_time');
            $table->dateTime('arrival_time');
            $table->decimal('price', 10, 2);           // e.g., 500.00
            $table->integer('total_seats');
            $table->integer('available_seats');
            $table->enum('status', ['scheduled', 'delayed', 'departed', 'landed', 'cancelled'])->default('scheduled');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('flights');
    }
};
