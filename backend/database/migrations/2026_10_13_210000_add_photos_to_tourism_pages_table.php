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
        if (Schema::hasTable('tourism_pages') && !Schema::hasColumn('tourism_pages', 'photos')) {
            Schema::table('tourism_pages', function (Blueprint $table) {
                $table->json('photos')->nullable()->after('rates');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('tourism_pages') && Schema::hasColumn('tourism_pages', 'photos')) {
            Schema::table('tourism_pages', function (Blueprint $table) {
                $table->dropColumn('photos');
            });
        }
    }
};
