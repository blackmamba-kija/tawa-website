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
        $tables = ['news_events', 'announcements', 'publications', 'destinations'];
        
        foreach ($tables as $t) {
            Schema::table($t, function (Blueprint $table) use ($t) {
                // status: published, pending, rejected
                $table->string('status')->default('published')->after('is_active');
                
                if ($t !== 'destinations') {
                    $table->unsignedBigInteger('created_by')->nullable()->after('status');
                    $table->foreign('created_by')->references('id')->on('users')->onDelete('set null');
                }
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $tables = ['news_events', 'announcements', 'publications', 'destinations'];
        
        foreach ($tables as $t) {
            Schema::table($t, function (Blueprint $table) {
                $table->dropForeign(['created_by']);
                $table->dropColumn(['status', 'created_by']);
            });
        }
    }
};
