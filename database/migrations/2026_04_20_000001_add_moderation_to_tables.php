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
                // Determine placement
                $after = Schema::hasColumn($t, 'is_active') ? 'is_active' : (Schema::hasColumn($t, 'is_published') ? 'is_published' : null);
                
                // status: published, pending, rejected
                if ($after) {
                    $table->string('status')->default('published')->after($after);
                } else {
                    $table->string('status')->default('published');
                }
                
                if ($t !== 'destinations') {
                    $table->unsignedBigInteger('created_by')->nullable()->after('status');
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
        $tables = ['news_events', 'announcements', 'publications', 'destinations'];
        
        foreach ($tables as $t) {
            Schema::table($t, function (Blueprint $table) {
                $table->dropForeign(['created_by']);
                $table->dropColumn(['status', 'created_by']);
            });
        }
    }
};
