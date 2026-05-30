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
        $tables = ['destination_gallery', 'media_photos', 'media_videos'];
        
        foreach ($tables as $t) {
            Schema::table($t, function (Blueprint $table) use ($t) {
                if (!Schema::hasColumn($t, 'status')) {
                    $table->string('status')->default('published');
                }
                if (!Schema::hasColumn($t, 'created_by')) {
                    $table->unsignedBigInteger('created_by')->nullable();
                    // Foreign key naming to avoid conflicts
                    $table->foreign('created_by', $t.'_created_by_foreign')->references('id')->on('users')->onDelete('set null');
                }
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $tables = ['destination_gallery', 'media_photos', 'media_videos'];
        
        foreach ($tables as $t) {
            Schema::table($t, function (Blueprint $table) {
                $table->dropColumn(['status', 'created_by']);
            });
        }
    }
};
