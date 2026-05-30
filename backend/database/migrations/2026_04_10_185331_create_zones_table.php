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
        Schema::create('zones', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('full_location')->nullable();
            $table->text('description')->nullable();
            $table->text('history')->nullable();
            $table->string('color')->nullable();
            $table->string('gradient')->nullable();
            $table->json('stats')->nullable();
            
            // Commander details
            $table->string('commander_name')->nullable();
            $table->string('commander_rank')->nullable();
            $table->text('commander_bio')->nullable();
            $table->string('commander_office')->nullable();
            $table->string('commander_contact')->nullable();
            $table->string('commander_image')->nullable();
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('zones');
    }
};
